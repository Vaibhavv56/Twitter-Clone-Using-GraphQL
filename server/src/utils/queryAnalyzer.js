import { parse } from 'graphql';

class QueryAnalyzer {
  constructor() {
    this.maxDepth = parseInt(process.env.MAX_QUERY_DEPTH) || 5;
    this.maxComplexity = parseInt(process.env.MAX_QUERY_COMPLEXITY) || 1000;
    this.suspiciousPatterns = [
      /(__schema|__type)/i, // Introspection abuse
      /\{\s*(password|secret|apiKey|privateKey)\s*\}/i, // Sensitive field selections in queries
    ];
  }

  analyzeQuery(queryString) {
    const analysis = {
      depth: 0,
      complexity: 0,
      fieldCount: 0,
      suspiciousPatterns: [],
      safe: true,
      issues: [],
      operationType: null
    };

    try {
      const ast = parse(queryString);
      
      // Determine if this is a query or mutation
      if (ast.definitions && ast.definitions[0]) {
        analysis.operationType = ast.definitions[0].operation; // 'query' or 'mutation'
      }
      
      analysis.depth = this.calculateDepth(ast);
      analysis.complexity = this.calculateComplexity(ast);
      analysis.fieldCount = this.countFields(ast);
      
      // Only check suspicious patterns for queries, not mutations
      if (analysis.operationType === 'query') {
        analysis.suspiciousPatterns = this.detectSuspiciousPatterns(queryString);
      }

      // Check for violations
      if (analysis.depth > this.maxDepth) {
        analysis.safe = false;
        analysis.issues.push(`Query depth ${analysis.depth} exceeds maximum ${this.maxDepth}`);
      }

      if (analysis.complexity > this.maxComplexity) {
        analysis.safe = false;
        analysis.issues.push(`Query complexity ${analysis.complexity} exceeds maximum ${this.maxComplexity}`);
      }

      if (analysis.fieldCount > 50) {
        analysis.safe = false;
        analysis.issues.push(`Too many fields requested: ${analysis.fieldCount}`);
      }

      if (analysis.suspiciousPatterns.length > 0) {
        analysis.safe = false;
        analysis.issues.push(`Suspicious patterns detected: ${analysis.suspiciousPatterns.join(', ')}`);
      }

    } catch (error) {
      analysis.safe = false;
      analysis.issues.push(`Parse error: ${error.message}`);
    }

    return analysis;
  }

  calculateDepth(node, depth = 0) {
    if (!node || typeof node !== 'object') {
      return depth;
    }

    if (node.kind === 'Field') {
      depth++;
    }

    let maxDepth = depth;

    if (node.selectionSet && node.selectionSet.selections) {
      for (const selection of node.selectionSet.selections) {
        const selectionDepth = this.calculateDepth(selection, depth);
        maxDepth = Math.max(maxDepth, selectionDepth);
      }
    }

    if (node.definitions) {
      for (const definition of node.definitions) {
        const definitionDepth = this.calculateDepth(definition, 0);
        maxDepth = Math.max(maxDepth, definitionDepth);
      }
    }

    return maxDepth;
  }

  calculateComplexity(node, multiplier = 1) {
    if (!node || typeof node !== 'object') {
      return 0;
    }

    let complexity = 0;

    if (node.kind === 'Field') {
      complexity = multiplier;
      
      // Arrays and connections increase complexity
      if (node.name && node.name.value) {
        const fieldName = node.name.value.toLowerCase();
        if (fieldName.endsWith('s') || fieldName.includes('list') || fieldName.includes('connection')) {
          multiplier *= 10; // List fields are more expensive
        }
      }
    }

    if (node.selectionSet && node.selectionSet.selections) {
      for (const selection of node.selectionSet.selections) {
        complexity += this.calculateComplexity(selection, multiplier);
      }
    }

    if (node.definitions) {
      for (const definition of node.definitions) {
        complexity += this.calculateComplexity(definition, 1);
      }
    }

    return complexity;
  }

  countFields(node) {
    if (!node || typeof node !== 'object') {
      return 0;
    }

    let count = 0;

    if (node.kind === 'Field') {
      count = 1;
    }

    if (node.selectionSet && node.selectionSet.selections) {
      for (const selection of node.selectionSet.selections) {
        count += this.countFields(selection);
      }
    }

    if (node.definitions) {
      for (const definition of node.definitions) {
        count += this.countFields(definition);
      }
    }

    return count;
  }

  detectSuspiciousPatterns(queryString) {
    const detected = [];
    
    for (const pattern of this.suspiciousPatterns) {
      if (pattern.test(queryString)) {
        detected.push(pattern.toString());
      }
    }
    
    return detected;
  }

  // Rate limiting check based on IP and query signature
  checkRateLimit(ip, querySignature) {
    // In production, use Redis or similar
    // For prototype, simplified in-memory check
    const key = `${ip}:${querySignature}`;
    const now = Date.now();
    
    if (!this.rateLimitStore) {
      this.rateLimitStore = new Map();
    }
    
    const record = this.rateLimitStore.get(key);
    
    if (record) {
      const timeDiff = now - record.timestamp;
      
      if (timeDiff < 1000) { // Less than 1 second
        record.count++;
        
        if (record.count > 10) { // More than 10 requests per second
          return {
            allowed: false,
            reason: 'Rate limit exceeded',
            retryAfter: 1000 - timeDiff
          };
        }
      } else {
        record.count = 1;
        record.timestamp = now;
      }
    } else {
      this.rateLimitStore.set(key, { count: 1, timestamp: now });
    }
    
    // Clean up old entries
    if (this.rateLimitStore.size > 10000) {
      const cutoff = now - 60000; // 1 minute
      for (const [k, v] of this.rateLimitStore.entries()) {
        if (v.timestamp < cutoff) {
          this.rateLimitStore.delete(k);
        }
      }
    }
    
    return { allowed: true };
  }
}

export default new QueryAnalyzer();