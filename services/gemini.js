const { GoogleGenerativeAI } = require('@google/generative-ai');

class GeminiService {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
    if (!this.apiKey) {
      console.warn('⚠️ GEMINI_API_KEY not found in environment variables');
    }
    this.genAI = new GoogleGenerativeAI(this.apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  }

  async analyzeCompliance(policyText, regulationText) {
    const prompt = `
You are an expert regulatory compliance analyst for fintech startups in India.

**Task:** Analyze the company policy against RBI/SEBI regulations and provide a detailed compliance report.

**Latest Regulation:**
${regulationText}

**Company Policy:**
${policyText}

**Instructions:**
Analyze and provide output in this EXACT JSON format (no markdown, no extra text):

{
  "overallScore": <number 0-100>,
  "riskLevel": "<Low|Medium|High>",
  "categories": [
    {
      "name": "KYC Compliance",
      "score": <number 0-100>,
      "status": "<Compliant|Partial|Non-Compliant>",
      "gaps": ["specific gap 1", "specific gap 2"],
      "suggestions": ["Add clause: exact wording here", "Update section X with: exact text"]
    },
    {
      "name": "AML Policy",
      "score": <number 0-100>,
      "status": "<Compliant|Partial|Non-Compliant>",
      "gaps": [],
      "suggestions": []
    },
    {
      "name": "Data Protection",
      "score": <number 0-100>,
      "status": "<Compliant|Partial|Non-Compliant>",
      "gaps": [],
      "suggestions": []
    }
  ],
  "criticalIssues": ["issue 1", "issue 2"],
  "recommendations": ["recommendation 1", "recommendation 2"],
  "lastUpdated": "${new Date().toISOString()}"
}

Be specific and actionable. Focus on RBI/SEBI compliance requirements.
`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Clean the response - remove markdown code blocks if present
      let cleanText = text.trim();
      if (cleanText.startsWith('```json')) {
        cleanText = cleanText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      } else if (cleanText.startsWith('```')) {
        cleanText = cleanText.replace(/```\n?/g, '');
      }
      
      const parsedResult = JSON.parse(cleanText);
      return parsedResult;
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw new Error('Failed to analyze compliance: ' + error.message);
    }
  }

  async summarizeRegulation(regulationText) {
    const prompt = `
Summarize this regulatory document in exactly 5 bullet points.
Focus on: What changed, Who is affected, Key requirements, Deadlines, Action required.

**Regulation:**
${regulationText}

Provide output in this JSON format:
{
  "summary": ["point 1", "point 2", "point 3", "point 4", "point 5"],
  "keyChanges": "brief description",
  "affectedEntities": ["entity type 1", "entity type 2"],
  "deadline": "date or 'No specific deadline'",
  "urgency": "<High|Medium|Low>"
}
`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      let cleanText = text.trim().replace(/```json\n?/g, '').replace(/```\n?/g, '');
      return JSON.parse(cleanText);
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw new Error('Failed to summarize regulation: ' + error.message);
    }
  }

  async generateFixSuggestions(gaps, category) {
    const prompt = `
You are a compliance policy writer. Generate exact policy clauses to fix these compliance gaps.

**Category:** ${category}
**Gaps Found:**
${gaps.join('\n')}

Provide 3-5 ready-to-use policy clauses that can be directly added to the company policy.

Output format (JSON only):
{
  "suggestions": [
    {
      "clause": "Exact policy text here",
      "section": "Where to add (e.g., KYC Section 3.2)",
      "priority": "<High|Medium|Low>"
    }
  ]
}
`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      let cleanText = text.trim().replace(/```json\n?/g, '').replace(/```\n?/g, '');
      return JSON.parse(cleanText);
    } catch (error) {
      console.error('Gemini API Error:', error);
      return { suggestions: [] };
    }
  }
}

module.exports = new GeminiService();
