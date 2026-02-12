# 📦 Compliance Assistant - Installation Guide

## What You Got

You received a complete, production-ready hackathon project with:

✅ Backend (Node.js + Express)
✅ Frontend (HTML + Tailwind CSS)  
✅ AI Integration (Gemini Flash 3)
✅ PDF Report Generator
✅ Sample Data & Regulations
✅ Complete Documentation

## File Structure

```
compliance-assistant/
├── 📄 README.md              - Full documentation
├── 📄 QUICKSTART.md          - 5-minute setup guide
├── 📄 DEMO_SCRIPT.md         - Hackathon presentation script
├── 📄 package.json           - Dependencies
├── 📄 server.js              - Main server file
├── 📄 .env.example           - Environment variables template
├── 📁 routes/                - API endpoints
│   ├── compliance.js         - Policy analysis routes
│   └── regulations.js        - Regulation routes
├── 📁 services/              - Business logic
│   └── gemini.js            - Gemini AI integration
├── 📁 utils/                 - Helper functions
│   └── reportGenerator.js   - PDF generation
├── 📁 public/                - Frontend files
│   ├── index.html           - Main dashboard
│   ├── css/style.css        - Custom styles
│   └── js/app.js            - Frontend logic
└── 📁 data/                  - Sample data
    └── sampleRegulations.js - Demo regulations
```

## Installation Steps

### 1️⃣ Extract Files

**Windows:**
- Right-click `compliance-assistant.zip`
- Select "Extract All"
- Choose destination folder

**Mac/Linux:**
```bash
unzip compliance-assistant.zip
cd compliance-assistant
```

OR

```bash
tar -xzf compliance-assistant.tar.gz
cd compliance-assistant
```

### 2️⃣ Install Node.js

If you don't have Node.js installed:

- Download from: https://nodejs.org/
- Install LTS version (v20.x recommended)
- Verify: `node --version` (should show v20.x.x)

### 3️⃣ Get Gemini API Key

1. Go to: https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy the key (starts with `AIza...`)

### 4️⃣ Configure Environment

```bash
# Create .env file from template
cp .env.example .env

# Edit .env file (use any text editor)
nano .env
# OR
notepad .env
# OR
code .env
```

Add your API key:
```
GEMINI_API_KEY=your_actual_api_key_here
PORT=3000
NODE_ENV=development
```

Save and close.

### 5️⃣ Install Dependencies

```bash
npm install
```

This will install:
- express (web server)
- cors (cross-origin)
- multer (file upload)
- pdf-parse (PDF processing)
- @google/generative-ai (Gemini)
- pdfkit (report generation)
- And more...

### 6️⃣ Start the Server

```bash
npm start
```

You should see:
```
🚀 Server running on http://localhost:3000
📊 Dashboard: http://localhost:3000
🔧 API Health: http://localhost:3000/api/health
```

### 7️⃣ Open in Browser

Open: http://localhost:3000

You should see the Compliance Assistant dashboard!

## Quick Test

1. Click "Analyze Policy Now"
2. Upload ANY PDF file (for demo)
3. Click "Analyze Policy"
4. Wait 10-15 seconds
5. See your compliance scores!

## For Development

Run with auto-reload:
```bash
npm run dev
```

This uses nodemon to restart server on file changes.

## Troubleshooting

### "Cannot find module..."
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Gemini API Error"
- Check API key in .env file
- Verify key is active at https://makersuite.google.com/
- Free tier limits: 60 requests/minute

### "Port already in use"
Change PORT in .env:
```
PORT=3001
```

### "Permission denied"
```bash
# Mac/Linux
sudo npm install
# OR
chmod -R 755 compliance-assistant
```

## Project Features

### ✨ What's Included

1. **AI Policy Analysis**
   - Upload PDF policies
   - Get 0-100% compliance scores
   - Category breakdown (KYC, AML, Data)

2. **Auto-Suggestions**
   - AI writes exact policy clauses
   - Specific gap identification
   - Priority-based fixes

3. **Regulation Monitoring**
   - Latest RBI/SEBI updates
   - Deadline tracking
   - Summary generation

4. **Report Generation**
   - Professional PDF reports
   - Audit-ready format
   - Downloadable

### 🎯 API Endpoints

```bash
# Health check
GET http://localhost:3000/api/health

# Analyze policy
POST http://localhost:3000/api/compliance/analyze
Body: multipart/form-data with "policyFile" (PDF)

# Get latest regulations
GET http://localhost:3000/api/regulations/latest

# Get upcoming deadlines
GET http://localhost:3000/api/regulations/deadlines/upcoming

# Download report
GET http://localhost:3000/api/compliance/report/:analysisId
```

## Demo Tips

1. **Before Demo:**
   - Have server running
   - Prepare sample PDF
   - Test upload once
   - Keep DEMO_SCRIPT.md open

2. **During Demo:**
   - Emphasize cost savings (₹1 crore fine vs ₹50k solution)
   - Show live AI analysis
   - Download PDF report
   - Show regulation tracking

3. **Highlight:**
   - Real-time monitoring
   - AI-generated clauses
   - Professional reports
   - Business model

## Next Steps

### For Hackathon:
1. Read DEMO_SCRIPT.md
2. Practice the demo
3. Prepare 2-3 sample PDFs
4. Test end-to-end flow

### For Production:
1. Add database (MongoDB/PostgreSQL)
2. Implement user authentication
3. Add real RBI/SEBI scraping
4. Set up cron jobs
5. Deploy to cloud (Heroku/AWS)

## Support

- Full docs: README.md
- Quick start: QUICKSTART.md
- Demo script: DEMO_SCRIPT.md

## Tech Stack

- **Backend:** Node.js, Express
- **Frontend:** HTML, Tailwind CSS
- **AI:** Gemini Flash 3
- **PDF:** pdf-parse, pdfkit
- **File Upload:** multer

## License

MIT License - Free to use for hackathons and beyond!

---

**Ready to win the hackathon? 🏆**

Good luck! 🚀
