import queryAnalyzer from '../utils/queryAnalyzer.js';
import ollamaService from '../services/ollamaService.js';

class SafetyEngine {
  constructor() {
    this.analysisCache = new Map();
    this.blockList = new Set();
  }

  async validateQuery(req) {
    const query = req.body.query || "";
    const operationName = req.body.operationName;
    const variables = req.body.variables;
    const ip = req.ip || req.connection.remoteAddress;

    const isDev = process.env.NODE_ENV !== "production";

    console.log('\n🔍 Safety Engine Analysis Started');
    console.log('IP:', ip);
    console.log('Operation:', operationName);

    // ============================
    // 🚨 SPECIAL CASE: INTROSPECTION
    // Allow __schema and __type ONLY in development
    // ============================
    if (isDev && /(__schema|__type)/i.test(query)) {
      console.log("⚠️ Introspection query detected → allowed in development mode");
      return { allowed: true };
    }

    // ============================
    // Step 1: Static Analysis
    // ============================
    const staticAnalysis = queryAnalyzer.analyzeQuery(query);
    console.log('\n📊 Static Analysis:', {
      depth: staticAnalysis.depth,
      complexity: staticAnalysis.complexity,
      fieldCount: staticAnalysis.fieldCount,
      safe: staticAnalysis.safe
    });

    if (!staticAnalysis.safe) {
      console.log('❌ BLOCKED by static analysis');
      return {
        allowed: false,
        reason: 'Query failed static analysis',
        details: staticAnalysis.issues,
        analysis: staticAnalysis
      };
    }

    // ============================
    // Step 2: Rate Limiting
    // ============================
    const querySignature = this.generateQuerySignature(query);
    const rateLimitCheck = queryAnalyzer.checkRateLimit(ip, querySignature);

    if (!rateLimitCheck.allowed) {
      console.log('❌ BLOCKED by rate limiter');
      return {
        allowed: false,
        reason: rateLimitCheck.reason,
        retryAfter: rateLimitCheck.retryAfter
      };
    }

    // ============================
    // Step 3: Block List Check
    // ============================
    if (this.blockList.has(ip)) {
      console.log('❌ BLOCKED - IP in block list');
      return {
        allowed: false,
        reason: 'IP address blocked',
        permanent: true
      };
    }

    // ============================
    // Step 4: LLM Analysis (only for complex queries)
    // ============================
    let llmAnalysis = null;

    if (staticAnalysis.complexity > 100 || staticAnalysis.depth > 3) {
      console.log('\n🤖 Running Ollama LLM analysis...');

      const cacheKey = querySignature;
      const cached = this.analysisCache.get(cacheKey);

      if (cached && Date.now() - cached.timestamp < 300000) {
        llmAnalysis = cached.analysis;
        console.log('✓ Using cached LLM analysis');
      } else {
        llmAnalysis = await ollamaService.analyzeQuery(
          query,
          operationName,
          variables
        );

        this.analysisCache.set(cacheKey, {
          analysis: llmAnalysis,
          timestamp: Date.now()
        });

        console.log('✓ LLM Analysis completed:', {
          safe: llmAnalysis.safe,
          riskScore: llmAnalysis.riskScore,
          recommendation: llmAnalysis.recommendation
        });
      }

      // Process LLM Recommendation
      if (llmAnalysis.recommendation === 'block') {
        console.log('❌ BLOCKED by LLM recommendation');

        if (llmAnalysis.riskScore > 80) {
          this.blockList.add(ip);
          console.log('⚠️ IP added to block list due to high risk score');
        }

        return {
          allowed: false,
          reason: 'Query identified as potentially malicious',
          details: llmAnalysis.reasons,
          riskScore: llmAnalysis.riskScore
        };
      }

      if (llmAnalysis.recommendation === 'throttle') {
        console.log('⚠️ Throttling query due to LLM recommendation');
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    console.log('✅ Query ALLOWED\n');

    return {
      allowed: true,
      analysis: {
        static: staticAnalysis,
        llm: llmAnalysis,
        timestamp: new Date().toISOString()
      }
    };
  }

  generateQuerySignature(query) {
    const normalized = query
      .replace(/\s+/g, ' ')
      .replace(/[{},]/g, '')
      .trim();

    let hash = 0;
    for (let i = 0; i < normalized.length; i++) {
      const char = normalized.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash.toString(36);
  }

  clearCache() {
    this.analysisCache.clear();
    console.log('Analysis cache cleared');
  }

  unblockIP(ip) {
    this.blockList.delete(ip);
    console.log(`IP ${ip} removed from block list`);
  }

  getStats() {
    return {
      cacheSize: this.analysisCache.size,
      blockedIPs: this.blockList.size,
      blockList: Array.from(this.blockList)
    };
  }
}

export default new SafetyEngine();
