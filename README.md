# Compliance Assistant - Automated Regulatory Compliance for Fintech Startups

An AI-powered web application that helps fintech startups monitor and maintain compliance with RBI and SEBI regulations.

## 🚀 Features

- **Compliance Risk Scoring**: Get 0-100% scores for different compliance categories
- **AI-Powered Analysis**: Uses Gemini Flash 3 to analyze policies against regulations
- **Auto-Suggestions**: AI generates exact policy clauses to fix compliance gaps
- **Regulation Summarizer**: Converts 50-page circulars into 5-point summaries
- **Real-time Monitoring**: Track latest RBI/SEBI updates
- **Deadline Tracker**: Never miss compliance deadlines
- **PDF Report Generation**: Generate professional audit-ready reports

## 📋 Prerequisites

- Node.js 16+ installed
- Gemini API key (Get it from: https://makersuite.google.com/app/apikey)

## 🛠️ Installation

1. **Extract the project files**
   ```bash
   cd compliance-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Then edit `.env` and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   PORT=3000
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   
   For development with auto-reload:
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
compliance-assistant/
├── server.js                 # Main Express server
├── package.json              # Dependencies
├── .env.example              # Environment variables template
├── routes/
│   ├── compliance.js         # Compliance analysis endpoints
│   └── regulations.js        # Regulations endpoints
├── services/
│   └── gemini.js            # Gemini AI integration
├── utils/
│   └── reportGenerator.js   # PDF report generation
├── public/
│   ├── index.html           # Main dashboard
│   ├── css/
│   │   └── style.css        # Custom styles
│   └── js/
│       └── app.js           # Frontend logic
└── data/                    # Regulations data (future)
```

## 🎯 Usage

### 1. Upload Policy Document
- Click "Analyze Policy Now"
- Upload your company's compliance policy (PDF)
- Click "Analyze Policy"

### 2. View Results
- Overall compliance score (0-100%)
- Risk level (Low/Medium/High)
- Category-wise breakdown (KYC, AML, Data Protection)
- Specific gaps found
- AI-generated suggestions

### 3. Download Report
- Click "Download PDF Report"
- Share with investors, auditors, or regulators

## 🔧 API Endpoints

### Compliance Analysis
```bash
POST /api/compliance/analyze
Content-Type: multipart/form-data
Body: policyFile (PDF)

Response:
{
  "success": true,
  "analysisId": "1234567890",
  "data": {
    "overallScore": 85,
    "riskLevel": "Low",
    "categories": [...]
  }
}
```

### Get Latest Regulations
```bash
GET /api/regulations/latest?limit=10

Response:
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "RBI KYC Update",
      "source": "RBI",
      "date": "2025-01-15",
      "priority": "High"
    }
  ]
}
```

### Summarize Regulation
```bash
POST /api/regulations/summarize
Content-Type: application/json
Body: {
  "regulationText": "Full regulation text..."
}

Response:
{
  "success": true,
  "data": {
    "summary": ["point 1", "point 2", ...],
    "keyChanges": "Description",
    "deadline": "2025-03-31"
  }
}
```

## 🎨 Demo Tips for Hackathon

1. **Pre-load Sample Data**: Have a sample PDF ready for quick demo
2. **Show Real Value**: Emphasize ₹1 crore fine vs ₹50k/year cost
3. **Live Analysis**: Upload a policy and show real-time Gemini analysis
4. **Highlight AI**: Show how AI writes exact policy clauses
5. **Compare**: Show lawyer cost (₹5L) vs your solution (₹50k)

## 🚨 Important Notes

- **Gemini API Key**: Required for AI features to work
- **Rate Limits**: Free tier has limits; consider caching for demo
- **Production**: This is a hackathon MVP; add database for production
- **Security**: Add authentication and authorization in production

## 🔮 Future Enhancements

- [ ] Web scraping for real-time RBI/SEBI updates
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] User authentication
- [ ] Industry-specific templates (payments, lending, crypto)
- [ ] Predictive compliance alerts
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Mobile app

## 📝 Sample Policy Document

For testing, create a simple text file with:
```
Company Compliance Policy

KYC Requirements:
- Customer verification within 10 days
- PAN card mandatory for transactions above ₹1 lakh

AML Policy:
- Manual transaction monitoring
- Monthly suspicious activity reports

Data Protection:
- Customer data stored on AWS servers
- Consent taken for data sharing
```

Save as PDF and upload.

## 🐛 Troubleshooting

**Error: "Gemini API key not found"**
- Check .env file exists
- Verify GEMINI_API_KEY is set correctly
- Restart the server

**Error: "Failed to parse PDF"**
- Ensure file is a valid PDF
- Check file size (max 10MB)
- Try a different PDF

**Error: "Port 3000 already in use"**
- Change PORT in .env file
- Or kill process: `killall node`

## 👥 Team

Built for [Your Hackathon Name]

## 📄 License

MIT License - Feel free to use for your hackathon!

## 🙏 Acknowledgments

- Gemini Flash 3 for AI capabilities
- Tailwind CSS for styling
- Express.js for backend
- PDFKit for report generation

---

**Good luck with your hackathon! 🚀**
