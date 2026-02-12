const express = require('express');
const router = express.Router();
const geminiService = require('../services/gemini');

// In-memory storage for regulations (use database in production)
let regulations = [
  {
    id: '1',
    title: 'RBI KYC Master Direction Update - January 2025',
    source: 'RBI',
    date: '2025-01-15',
    category: 'KYC',
    summary: 'Updated KYC timeline and verification requirements',
    url: 'https://www.rbi.org.in/Scripts/BS_ViewMasterCirculars.aspx',
    priority: 'High'
  },
  {
    id: '2',
    title: 'SEBI AML Guidelines - December 2024',
    source: 'SEBI',
    date: '2024-12-20',
    category: 'AML',
    summary: 'New transaction monitoring and reporting requirements',
    url: 'https://www.sebi.gov.in/legal/circulars.html',
    priority: 'High'
  },
  {
    id: '3',
    title: 'RBI Data Localization Norms - November 2024',
    source: 'RBI',
    date: '2024-11-10',
    category: 'Data Protection',
    summary: 'Mandatory data storage requirements in India',
    url: 'https://www.rbi.org.in/Scripts/BS_ViewMasterCirculars.aspx',
    priority: 'Medium'
  }
];

// Get latest regulations
router.get('/latest', (req, res) => {
  const { source, category, limit = 10 } = req.query;
  
  let filtered = regulations;
  
  if (source) {
    filtered = filtered.filter(r => r.source === source);
  }
  
  if (category) {
    filtered = filtered.filter(r => r.category === category);
  }
  
  // Sort by date (newest first)
  filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  
  res.json({
    success: true,
    count: filtered.length,
    data: filtered.slice(0, parseInt(limit))
  });
});

// Get regulation by ID
router.get('/:id', (req, res) => {
  const regulation = regulations.find(r => r.id === req.params.id);
  
  if (!regulation) {
    return res.status(404).json({ error: 'Regulation not found' });
  }
  
  res.json({
    success: true,
    data: regulation
  });
});

// Summarize regulation
router.post('/summarize', async (req, res) => {
  try {
    const { regulationText } = req.body;
    
    if (!regulationText) {
      return res.status(400).json({ error: 'regulationText is required' });
    }
    
    const summary = await geminiService.summarizeRegulation(regulationText);
    
    res.json({
      success: true,
      data: summary
    });
    
  } catch (error) {
    console.error('Summarization error:', error);
    res.status(500).json({ 
      error: 'Failed to summarize regulation',
      message: error.message 
    });
  }
});

// Get compliance deadlines
router.get('/deadlines/upcoming', (req, res) => {
  // Sample deadlines (in production, extract from regulations)
  const deadlines = [
    {
      title: 'KYC Update Compliance',
      deadline: '2025-03-31',
      description: 'Complete KYC updates for existing high-risk customers',
      priority: 'High',
      daysRemaining: 47
    },
    {
      title: 'Annual AML Audit',
      deadline: '2025-06-30',
      description: 'Submit annual AML audit report to SEBI',
      priority: 'Medium',
      daysRemaining: 138
    },
    {
      title: 'Data Localization Migration',
      deadline: '2025-09-30',
      description: 'Complete migration of customer data to India servers',
      priority: 'High',
      daysRemaining: 230
    }
  ];
  
  res.json({
    success: true,
    data: deadlines
  });
});

module.exports = router;
