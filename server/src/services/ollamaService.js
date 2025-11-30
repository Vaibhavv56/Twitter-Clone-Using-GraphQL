import axios from 'axios';

class OllamaService {
  constructor() {
    this.baseURL = process.env.OLLAMA_URL || 'http://localhost:11434';
    this.model = 'llama2'; // You can change this to any model you have installed
  }

  async analyzeQuery(queryString, operationName, variables) {
    try {
      const prompt = `You are a GraphQL security analyzer. Analyze the following GraphQL query and determine if it's safe or potentially malicious.

Query:
${queryString}

Operation Name: ${operationName || 'N/A'}
Variables: ${JSON.stringify(variables) || 'N/A'}

Look for:
1. Excessively nested queries
2. Large batch requests
3. Potentially abusive patterns
4. Unusual field selections that might indicate data scraping
5. Circular or recursive query patterns

Respond with ONLY a JSON object in this exact format:
{
  "safe": true or false,
  "riskScore": 0-100,
  "reasons": ["reason1", "reason2"],
  "recommendation": "allow" or "block" or "throttle"
}`;

      const response = await axios.post(`${this.baseURL}/api/generate`, {
        model: this.model,
        prompt: prompt,
        stream: false,
        options: {
          temperature: 0.3,
          num_predict: 300
        }
      }, {
        timeout: 10000 // 10 second timeout
      });

      const analysis = this.parseAnalysisResponse(response.data.response);
      
      return {
        ...analysis,
        timestamp: new Date().toISOString(),
        model: this.model
      };

    } catch (error) {
      console.error('Ollama analysis error:', error.message);
      
      // Fallback to safe if Ollama is unavailable
      return {
        safe: true,
        riskScore: 0,
        reasons: ['Ollama service unavailable - defaulting to safe'],
        recommendation: 'allow',
        timestamp: new Date().toISOString(),
        error: error.message
      };
    }
  }

  parseAnalysisResponse(response) {
    try {
      // Extract JSON from response (sometimes wrapped in markdown or text)
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        
        return {
          safe: parsed.safe !== false,
          riskScore: parsed.riskScore || 0,
          reasons: Array.isArray(parsed.reasons) ? parsed.reasons : [],
          recommendation: parsed.recommendation || 'allow'
        };
      }
      
      // Fallback parsing
      const lowerResponse = response.toLowerCase();
      
      return {
        safe: !lowerResponse.includes('malicious') && !lowerResponse.includes('dangerous'),
        riskScore: lowerResponse.includes('risk') ? 50 : 10,
        reasons: ['Parsed from text response'],
        recommendation: lowerResponse.includes('block') ? 'block' : 'allow'
      };
      
    } catch (error) {
      console.error('Error parsing Ollama response:', error);
      
      return {
        safe: true,
        riskScore: 0,
        reasons: ['Parse error - defaulting to safe'],
        recommendation: 'allow'
      };
    }
  }

  async checkHealth() {
    try {
      await axios.get(`${this.baseURL}/api/tags`, { timeout: 5000 });
      return { healthy: true };
    } catch (error) {
      return { healthy: false, error: error.message };
    }
  }
}

export default new OllamaService();