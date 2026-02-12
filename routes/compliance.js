const express = require('express');
const router = express.Router();
const multer = require('multer');
const pdfParse = require('pdf-parse');
const fs = require('fs');
const geminiService = require('../services/gemini');
const { generateComplianceReport } = require('../utils/reportGenerator');

// Configure multer for file uploads
const upload = multer({ dest: 'uploads/' });

// Store analysis results in memory (use database in production)
let analysisCache = {};

// Analyze policy endpoint
router.post('/analyze', upload.single('policyFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No policy file uploaded' });
    }

    // Read and parse PDF
    const dataBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(dataBuffer);
    const policyText = pdfData.text;

    // Get latest regulation (in production, fetch from database)
    const regulationText = getSampleRegulation();

    // Analyze with Gemini
    const analysis = await geminiService.analyzeCompliance(policyText, regulationText);

    // Cache the result
    const analysisId = Date.now().toString();
    analysisCache[analysisId] = {
      ...analysis,
      policyName: req.file.originalname,
      analyzedAt: new Date().toISOString()
    };

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      analysisId,
      data: analysis
    });

  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze policy',
      message: error.message 
    });
  }
});

// Get compliance score
router.get('/score/:analysisId', (req, res) => {
  const analysis = analysisCache[req.params.analysisId];
  
  if (!analysis) {
    return res.status(404).json({ error: 'Analysis not found' });
  }

  res.json({
    success: true,
    data: {
      overallScore: analysis.overallScore,
      riskLevel: analysis.riskLevel,
      categories: analysis.categories.map(cat => ({
        name: cat.name,
        score: cat.score,
        status: cat.status
      }))
    }
  });
});

// Get suggestions for fixing gaps
router.post('/suggestions', async (req, res) => {
  try {
    const { gaps, category } = req.body;

    if (!gaps || !category) {
      return res.status(400).json({ error: 'Missing required fields: gaps, category' });
    }

    const suggestions = await geminiService.generateFixSuggestions(gaps, category);

    res.json({
      success: true,
      data: suggestions
    });

  } catch (error) {
    console.error('Suggestions error:', error);
    res.status(500).json({ 
      error: 'Failed to generate suggestions',
      message: error.message 
    });
  }
});

// Generate compliance report PDF
router.get('/report/:analysisId', async (req, res) => {
  try {
    const analysis = analysisCache[req.params.analysisId];
    
    if (!analysis) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    const pdfBuffer = await generateComplianceReport(analysis);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=compliance-report.pdf');
    res.send(pdfBuffer);

  } catch (error) {
    console.error('Report generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate report',
      message: error.message 
    });
  }
});

// Sample regulation data (replace with real data in production)
function getSampleRegulation() {
  return `
RBI Master Direction - Know Your Customer (KYC) - Updated January 2025

Key Requirements:
1. Customer identification must be completed within 7 days of account opening (reduced from 10 days)
2. Aadhaar-based OTP verification is mandatory for all new customers
3. Video KYC must record minimum 5 seconds of customer holding identity document
4. Periodic KYC update required every 2 years for high-risk customers
5. PAN card is mandatory for all transactions above ₹50,000
6. Beneficial ownership disclosure required for all corporate accounts
7. Risk categorization must be reviewed quarterly

SEBI Guidelines - Anti-Money Laundering (AML) - December 2024

Key Requirements:
1. Transaction monitoring system must flag suspicious patterns in real-time
2. Suspicious Transaction Report (STR) must be filed within 24 hours
3. Customer Due Diligence (CDD) required for transactions above ₹10 lakhs
4. Enhanced Due Diligence (EDD) mandatory for Politically Exposed Persons (PEPs)
5. Record retention period: 10 years from transaction date
6. Annual AML audit by certified auditor is mandatory
7. Employee training on AML must be conducted quarterly

Data Protection Requirements:
1. Customer consent required before data sharing with third parties
2. Data encryption mandatory for all sensitive information
3. Data breach notification to customers within 72 hours
4. Right to data deletion upon customer request
5. Data localization: customer data must be stored in India
`;
}

module.exports = router;
