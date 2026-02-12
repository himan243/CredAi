# 🚀 Quick Start Guide

Get your Compliance Assistant running in 5 minutes!

## Step 1: Get Gemini API Key (2 minutes)

1. Go to https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key (looks like: `AIzaSyD...`)

## Step 2: Setup Project (2 minutes)

Open terminal in the project folder:

```bash
# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env file and paste your API key
# On Mac/Linux:
nano .env

# On Windows:
notepad .env
```

Paste this in .env:
```
GEMINI_API_KEY=paste_your_key_here
PORT=3000
```

Save and close.

## Step 3: Run the Application (1 minute)

```bash
# Start server
npm start

# You should see:
# 🚀 Server running on http://localhost:3000
# 📊 Dashboard: http://localhost:3000
```

Open browser: http://localhost:3000

## Step 4: Test It!

### Option A: Upload a PDF
1. Click "Analyze Policy Now"
2. Upload ANY PDF file (for demo)
3. Click "Analyze Policy"
4. Wait 10-15 seconds for AI analysis
5. See results!

### Option B: Create a Sample Policy
Create a text file with this content:

```
FINTECH COMPLIANCE POLICY

KYC Requirements:
- Customer verification completed within 15 days
- Manual identity verification process
- PAN card required for transactions above ₹2 lakhs

AML Policy:
- Weekly transaction monitoring
- Manual suspicious activity reporting
- No automated systems in place

Data Protection:
- Customer data stored on cloud servers
- Basic encryption enabled
- Data shared with partners without explicit consent
```

Save as Word doc, then export to PDF, and upload!

## What to Expect

After analysis, you'll see:
- ✅ Overall score (e.g., 65%)
- 🔴 Risk level (High/Medium/Low)
- 📊 Category scores (KYC, AML, Data)
- ⚠️ Gaps found (specific issues)
- 💡 AI suggestions (exact fixes)

## Demo Tips

For your hackathon demo:

1. **Prepare Sample PDF**: Have it ready before demo
2. **Show Before/After**: Show low score, then "fixed" policy with high score
3. **Emphasize Speed**: "This would take lawyers 2 weeks, AI did it in 15 seconds"
4. **Show Cost Savings**: "₹5 lakh/year for lawyer vs ₹50k for our solution"
5. **Download Report**: Show the professional PDF report

## Troubleshooting

**"Cannot find module..."**
→ Run `npm install` again

**"Gemini API error"**
→ Check your API key in .env file
→ Make sure you have API credits (free tier available)

**"Port 3000 already in use"**
→ Change PORT to 3001 in .env
→ Or kill the process: `killall node`

**Analysis taking too long**
→ Normal for first time (15-30 seconds)
→ Check internet connection
→ Gemini API might be rate-limited

## Need Help?

Check the full README.md for detailed documentation.

Good luck! 🎉
