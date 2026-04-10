import express from 'express';
import cors from 'cors';
import { analyzePolicy } from './analysis/nlpEngine.js';

// Ignore local issuer certificate errors for demo fetching
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

/**
 * POST /analyze
 * Analyze a privacy policy from URL or text
 * Body: { url?: string, text?: string }
 */
app.post('/analyze', async (req, res) => {
  try {
    const { url, text } = req.body;

    if (!url && !text) {
      return res.status(400).json({
        error: 'Please provide either a URL or text to analyze'
      });
    }

    // In a real implementation, we would fetch the URL and extract text
    // For this demo, we simulate the analysis
    let policyText = text;

    if (url) {
      // Check for demo mock data first
      let urlPolicyText = getMockPolicyForURL(url);
      if (urlPolicyText) {
        policyText = urlPolicyText;
      } else {
        try {
          // Normalize URL
          let targetUrl = url.trim();
          if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
            targetUrl = 'https://' + targetUrl;
          }
          // Fetch the actual URL
          const fetchResponse = await fetch(targetUrl);
          const html = await fetchResponse.text();
          // Extract text by removing script and style tags, then all other html tags
          policyText = html
            .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ')
            .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ')
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ');
        } catch (fetchErr) {
          console.error(`Failed to fetch url ${url}:`, fetchErr);
        }
      }
    }

    if (!policyText) {
      // Return sample analysis if no input and fetch failed
      return res.json(getSampleAnalysis());
    }

    // Perform analysis using our NLP engine
    const analysis = analyzePolicy(policyText);

    res.json(analysis);
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Analysis failed' });
  }
});

/**
 * GET /health
 * Health check endpoint
 */
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * Generate mock policy text based on URL patterns
 */
function getMockPolicyForURL(url) {
  const lowerUrl = url.toLowerCase();

  if (lowerUrl.includes('paytm')) {
    return generatePaytmPolicy();
  } else if (lowerUrl.includes('phonepe')) {
    return generatePhonePePolicy();
  } else if (lowerUrl.includes('groww')) {
    return generateGrowwPolicy();
  }

  return null;
}

/**
 * Mock policy generators for demo apps
 */
function generatePaytmPolicy() {
  return `
    Paytm Privacy Policy

    We collect your personal information including name, email, phone number, and address.
    We also collect financial information such as bank account details, UPI credentials, and transaction history.
    Your location data is collected using GPS when you use our services.
    We may share your data with advertising partners and analytics providers.
    We use cookies and device identifiers for targeted advertising.
    Your data may be retained indefinitely as per legal requirements.
    By using our app, you consent to our data collection practices.
    Contact information may be shared with third-party service providers.
    We reserve the right to update this policy without explicit notice.
    Data may be shared with credit bureaus for verification purposes.
  `;
}

function generatePhonePePolicy() {
  return `
    PhonePe Privacy Notice

    We collect your name, phone number, and email address.
    We collect financial transaction data for processing payments.
    Your precise location is collected with your explicit opt-in consent.
    We do not sell your personal data to third parties.
    You can opt-out of data collection at any time.
    You can withdraw consent and request data deletion.
    We retain your data for a minimum period of 3 years.
    Your data may be shared with our business partners for service delivery.
    We use analytics tools to improve our services.
    We provide clear information about all data collection practices.
    You have the right to export your data.
    Contact: support@phonepe.com for privacy inquiries.
  `;
}

function generateGrowwPolicy() {
  return `
    Groww Privacy Policy

    We automatically collect browsing data and device identifiers.
    Your personal information may be shared with undisclosed third parties.
    Location tracking occurs even when the app is closed.
    We use implied consent through continued use of the app.
    Financial data including investment details is collected.
    Your data may be sold to advertising partners.
    We retain all data indefinitely without clear retention policies.
    There are limited options to opt-out of data collection.
    Some features may not work if you decline data sharing.
    We may update privacy terms without prior notification.
    Contact information is shared with various partners.
    Biometric authentication data is stored.
  `;
}

/**
 * Sample analysis for empty input demo
 */
function getSampleAnalysis() {
  return {
    dataCollected: ['personal', 'financial', 'location', 'browsing'],
    thirdParties: ['advertisers', 'analytics', 'partners'],
    consentScore: 12,
    dataMinimizationScore: 8,
    thirdPartyScore: 8,
    userRightsScore: 10,
    transparencyScore: 12,
    dpdpaScore: 50,
    grade: 'D',
    riskLevel: 'High',
    retentionPeriod: 'Indefinite',
    locationTracking: 'Yes',
    dataSold: 'Yes',
    consentClarity: 'Poor',
    alerts: [
      '🔴 Your data is shared with 3 third parties',
      '🔴 Your data may be sold to third parties',
      '🟠 Location is tracked even when app is closed'
    ],
    pillars: {
      consentClarity: { score: 12, label: 'Consent Clarity' },
      dataMinimization: { score: 8, label: 'Data Minimization' },
      thirdPartyDisclosure: { score: 8, label: 'Third-Party Disclosure' },
      userRights: { score: 10, label: 'User Rights' },
      transparency: { score: 12, label: 'Transparency' }
    },
    thirdPartyCount: 3,
    dataTypeCount: 4
  };
}

app.listen(PORT, () => {
  console.log(`Privacy Nutrition Label API running on http://localhost:${PORT}`);
});
