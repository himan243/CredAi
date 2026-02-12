// Sample regulation data for demo purposes
// In production, this would be fetched from a database

const sampleRegulations = [
  {
    id: '1',
    title: 'RBI Master Direction - Know Your Customer (KYC) - January 2025',
    source: 'RBI',
    date: '2025-01-15',
    category: 'KYC',
    summary: 'Updated KYC timeline from 10 days to 7 days. Aadhaar-based OTP verification now mandatory.',
    fullText: `
RBI/2025-26/01
Master Direction - Know Your Customer (KYC) Direction, 2025

Key Updates:
1. Timeline Reduction: Customer identification must be completed within 7 days of account opening (previously 10 days)
2. Mandatory Aadhaar: All new customer onboarding must use Aadhaar-based OTP verification
3. Video KYC: Recording duration increased to minimum 5 seconds showing customer with ID
4. Periodic Updates: High-risk customers require KYC update every 2 years (previously 3 years)
5. PAN Requirement: Mandatory for all transactions above ₹50,000 (previously ₹1 lakh)
6. Beneficial Ownership: Corporate accounts must disclose ultimate beneficial owners
7. Risk Review: Customer risk categorization must be reviewed quarterly

Effective Date: February 1, 2025
Compliance Deadline: March 31, 2025

Penalty for non-compliance: ₹1 crore or 1% of turnover, whichever is higher
    `,
    url: 'https://www.rbi.org.in/Scripts/BS_ViewMasterCirculars.aspx',
    priority: 'High',
    affectedEntities: ['Payment Aggregators', 'NBFCs', 'Fintech Startups'],
    deadline: '2025-03-31'
  },
  {
    id: '2',
    title: 'SEBI Circular on Anti-Money Laundering - December 2024',
    source: 'SEBI',
    date: '2024-12-20',
    category: 'AML',
    summary: 'New real-time transaction monitoring requirements and faster STR filing timeline.',
    fullText: `
SEBI/HO/MIRSD/2024/P/CIR/0123
Anti-Money Laundering Guidelines for Market Intermediaries

New Requirements:
1. Real-time Monitoring: Transaction monitoring systems must flag suspicious patterns in real-time (not batch)
2. STR Filing: Suspicious Transaction Reports must be filed within 24 hours (previously 48 hours)
3. Enhanced CDD: Customer Due Diligence mandatory for all transactions above ₹10 lakhs
4. PEP Screening: Enhanced Due Diligence for Politically Exposed Persons is mandatory
5. Record Retention: All transaction records must be kept for 10 years (previously 5 years)
6. Annual Audit: Certified AML audit required annually from registered auditors
7. Training: Quarterly employee training on AML procedures is mandatory

Technology Requirements:
- AI/ML based pattern detection encouraged
- Automated alert generation required
- Integration with law enforcement databases

Effective Date: January 1, 2025
Penalty: ₹1 lakh per day of delay in STR filing
    `,
    url: 'https://www.sebi.gov.in/legal/circulars.html',
    priority: 'High',
    affectedEntities: ['Stock Brokers', 'Portfolio Managers', 'Investment Advisors'],
    deadline: '2025-01-01'
  },
  {
    id: '3',
    title: 'RBI Guidelines on Data Localization - November 2024',
    source: 'RBI',
    date: '2024-11-10',
    category: 'Data Protection',
    summary: 'Mandatory storage of all payment data within India with enhanced security requirements.',
    fullText: `
RBI/2024-25/89
Guidelines on Storage of Payment System Data

Data Localization Requirements:
1. Storage Location: All payment data must be stored only in India
2. End-to-End Data: Complete transaction details including customer info must be local
3. No Mirroring: Data mirroring or storage in foreign servers not permitted
4. Existing Data: Foreign-stored data must be migrated to India within 6 months
5. Encryption: AES-256 encryption mandatory for all stored data
6. Access Controls: Multi-factor authentication required for data access
7. Breach Notification: Data breaches must be reported within 72 hours

Data Sharing:
- Explicit customer consent required before sharing with third parties
- Right to data deletion upon customer request
- Data portability to be provided in 7 days
- Annual data audit mandatory

Effective Date: December 1, 2024
Migration Deadline: June 1, 2025
Penalty: ₹25 lakh plus ₹5,000 per day of delay
    `,
    url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx',
    priority: 'Medium',
    affectedEntities: ['Payment Gateways', 'Payment Aggregators', 'Wallet Providers'],
    deadline: '2025-06-01'
  }
];

module.exports = sampleRegulations;
