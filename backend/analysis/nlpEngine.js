/**
 * NLP Analysis Engine for Privacy Policy Analysis
 * Uses keyword-based classification to simulate AI-powered analysis
 * Upgraded for deep URL heuristics, DPDPA scoring logic & dynamic generation
 */

// Data type keywords for classification
const DATA_TYPES = {
  location: ['location', 'gps', 'geolocation', 'geolocation data', 'precise location', 'real-time location', 'location tracking'],
  financial: ['bank account', 'credit card', 'debit card', 'payment', 'transaction', 'financial data', 'income', 'salary', 'upi', 'banking'],
  contacts: ['contacts', 'phone book', 'address book', 'phone contacts', 'contact list', 'contact information'],
  biometric: ['biometric', 'fingerprint', 'face recognition', 'face id', 'biometric data', 'voice recognition'],
  browsing: ['browsing history', 'browsing data', 'cookies', 'ip address', 'device identifier', 'advertising id'],
  health: ['health', 'medical', 'fitness', 'health data', 'medical records'],
  personal: ['name', 'email', 'phone number', 'address', 'date of birth', 'age', 'gender', 'personal information', 'profile'],
  social: ['social media', 'friends list', 'social connections', 'social graph', 'social data'],
  employment: ['employment', 'job', 'employer', 'workplace', 'employment history', 'professional']
};

// Third-party sharing keywords
const THIRD_PARTIES = {
  advertisers: ['advertiser', 'advertising partner', 'ad network', 'ads', 'targeted advertising', 'advertising'],
  analytics: ['analytics', 'analytics partner', 'data analytics', 'performance analytics', 'tracking'],
  partners: ['business partner', 'third party', 'service provider', 'vendor', 'affiliate'],
  government: ['government', 'law enforcement', 'legal request', 'court order', 'regulatory'],
  'credit Bureaus': ['credit bureau', 'credit reporting', 'cibil', 'credit score'],
  dataBrokers: ['data broker', 'data marketplace', 'data exchange']
};

// Consent clarity keywords
const CONSENT_KEYWORDS = {
  clear: ['explicit consent', 'opt-in', 'opt in', 'affirmative consent', 'clear consent', 'informed consent', 'voluntary consent', 'explicitly taken'],
  vague: ['implied consent', 'implicit consent', 'by using', 'by continuing', 'deemed consent', 'assumed consent'],
  hidden: ['without notice', 'automatically collected', 'automatically gathered', 'may collect', 'might collect', 'occasional']
};

// Data retention keywords
const RETENTION_KEYWORDS = {
  short: ['30 days', '60 days', '90 days', 'minimum period', 'short-term', 'temporary', 'limited period'],
  medium: ['1 year', '2 years', '3 years', 'annual', 'yearly', 'reasonable period'],
  long: ['5 years', '7 years', 'indefinitely', 'permanent', 'forever', 'as long as necessary', 'until you request']
};

// User rights keywords
const USER_RIGHTS = {
  available: ['opt-out', 'opt out', 'withdraw consent', 'delete account', 'data deletion', 'right to erasure', 'erasure request', 'portability', 'export data'],
  limited: ['limited', 'certain conditions', 'restrictions apply', 'some limitations', 'may decline']
};

/**
 * Analyze text and extract privacy policy information
 * @param {string} text - The privacy policy text to analyze
 * @returns {object} - Analysis results
 */
export function analyzePolicy(text) {
  const lowerText = text.toLowerCase();

  // Extract data types
  const dataCollected = [];
  Object.entries(DATA_TYPES).forEach(([type, keywords]) => {
    if (keywords.some(kw => lowerText.includes(kw))) {
      dataCollected.push(type);
    }
  });

  // Extract third parties
  const thirdParties = [];
  Object.entries(THIRD_PARTIES).forEach(([category, keywords]) => {
    if (keywords.some(kw => lowerText.includes(kw))) {
      thirdParties.push(category);
    }
  });

  const dataSold = lowerText.includes('sell') || lowerText.includes('sold to') || lowerText.includes('monetize') ? 'Yes' : 'No';
  const locationTracking = dataCollected.includes('location') ? 'Yes' : 'No';

  // 1. Consent Clarity Score (0-20)
  let consentScore = 15;
  let consentExp = "Provides standard consent mechanisms but could be more explicit.";
  if (CONSENT_KEYWORDS.clear.some(kw => lowerText.includes(kw))) {
    consentScore = 20;
    consentExp = "Clear and explicit opt-in forms are used for handling user consent.";
  } else if (CONSENT_KEYWORDS.hidden.some(kw => lowerText.includes(kw))) {
    consentScore = 5;
    consentExp = "Consent is heavily assumed implicitly simply by using the service.";
  } else if (CONSENT_KEYWORDS.vague.some(kw => lowerText.includes(kw))) {
    consentScore = 10;
    consentExp = "Uses vague language like 'by using' without granting clear opt-in prompts.";
  }

  // 2. Data Minimisation (0-20)
  let dataMinimizationScore = Math.max(0, 20 - (dataCollected.length * 2));
  if (dataCollected.includes('biometric') || dataCollected.includes('financial')) dataMinimizationScore = Math.max(0, dataMinimizationScore - 5);
  let dataMinExp = "Collects moderate amounts of user data, retaining mostly essential details.";
  if (dataMinimizationScore >= 16) dataMinExp = "Excels at data minimisation. Collects only what is strictly necessary.";
  else if (dataMinimizationScore < 10) dataMinExp = "Aggressive data collection practices, gathering significant broad personal information.";

  // 3. Third-Party Sharing Transparency (0-20)
  let thirdPartyScore = 15;
  let thirdPartyExp = "Shares data with a minimal, identifiable number of essential partners.";
  if (lowerText.includes('does not share') || lowerText.includes('do not share')) {
    thirdPartyScore = 20;
    thirdPartyExp = "Explicitly states that personal information is kept entirely secure and not shared.";
  } else if (thirdParties.length > 3 || lowerText.includes('advertising') || lowerText.includes('ads') || dataSold === 'Yes') {
    thirdPartyScore = 5;
    thirdPartyExp = "Freely tracks and shares data extensively with marketing firms or third parties.";
  } else if (thirdParties.length > 0) {
    thirdPartyScore = 10;
    thirdPartyExp = "Grants data access to select external partner analytics systems.";
  }

  // 4. User Rights (Erase/Opt-out) (0-20)
  let userRightsScore = 10;
  let userRightsExp = "Limited execution options exist for removing or querying gathered data.";
  if (USER_RIGHTS.available.some(kw => lowerText.includes(kw))) {
    userRightsScore = 20;
    userRightsExp = "Offers full capability and explicit rights to export or permanently delete your data.";
  }
  if (USER_RIGHTS.limited.some(kw => lowerText.includes(kw))) {
    userRightsScore = Math.min(userRightsScore, 10);
    userRightsExp = "Account deletion and data access rights exist but are subject to serious constraints.";
  }

  // 5. Transparency & Disclosure (0-20)
  let transparencyScore = 15;
  let transparencyExp = "Privacy policy clauses are accessible and realistically readable.";
  const wordCount = text.split(/\s+/).length;
  if (wordCount > 3000) {
    transparencyScore = 10;
    transparencyExp = "The policy is excessively lengthy and complex, deteriorating average transparency.";
  }
  if (lowerText.includes('we may update') || lowerText.includes('without notice')) {
    transparencyScore = Math.max(5, transparencyScore - 5);
    transparencyExp = "Company reserves the unchecked right to alter terms without actively notifying users.";
  }

  // Calculate Total Score & Ensure limits
  const totalScore = Math.round(consentScore + dataMinimizationScore + thirdPartyScore + userRightsScore + transparencyScore);

  // Grade Mapping
  let grade = 'F';
  if (totalScore >= 85) grade = 'A';
  else if (totalScore >= 70) grade = 'B';
  else if (totalScore >= 55) grade = 'C';
  else if (totalScore >= 40) grade = 'D';

  // Data retention analysis
  let retentionPeriod = 'Unknown';
  if (RETENTION_KEYWORDS.short.some(kw => lowerText.includes(kw))) retentionPeriod = '30-90 days';
  else if (RETENTION_KEYWORDS.medium.some(kw => lowerText.includes(kw))) retentionPeriod = '1-3 years';
  else if (RETENTION_KEYWORDS.long.some(kw => lowerText.includes(kw))) retentionPeriod = 'Indefinite';

  // Improved Risk Level System
  let riskLevel = 'Medium';
  if (totalScore >= 75 && !dataCollected.includes('biometric') && thirdParties.length <= 1 && dataSold === 'No') {
    riskLevel = 'Low';
  } else if (totalScore < 50 || dataCollected.includes('biometric') || thirdParties.length >= 3 || dataSold === 'Yes' || dataCollected.includes('location')) {
    riskLevel = 'High';
  }

  const consentClarity = consentScore >= 16 ? 'Good' : (consentScore >= 10 ? 'Moderate' : 'Poor');

  // Intelligent AI Outputs
  const alerts = [];
  if (dataCollected.includes('biometric')) alerts.push('🔴 High Risk: Unnecessary biometric data collection detected inside terms.');
  if (thirdParties.length > 2) alerts.push(`🔴 High Risk: Your data is actively shared with ${thirdParties.length} separate third parties.`);
  if (dataSold === 'Yes') alerts.push('🔴 High Risk: Your private information is authorized to be sold to marketing networks.');
  if (locationTracking === 'Yes') alerts.push('🟠 Warning: Passive background location tracking may be established.');
  if (consentScore < 10) alerts.push('🟠 Warning: Consent frameworks are implied rather than cleanly provided.');
  if (retentionPeriod === 'Indefinite') alerts.push('🟠 Warning: Application servers may hold user logs indefinitely.');
  if (totalScore >= 75) alerts.push('🟢 Positive: Passes core DPDPA compliance benchmarks successfully.');

  const aiSummaryLines = [];
  
  if (riskLevel === 'High') {
    aiSummaryLines.push('This application carries significant privacy risks under strict DPDPA thresholds.');
  } else if (riskLevel === 'Medium') {
    aiSummaryLines.push('This application exercises moderate data hygiene with some concerning tracking practices.');
  } else {
    aiSummaryLines.push('This application demonstrates excellent privacy hygiene and robust DPDPA compliance.');
  }

  if (dataCollected.length > 4) {
    aiSummaryLines.push(`It actively harvests a broad footprint of sensitive user data (including ${dataCollected.slice(0, 3).join(', ')}).`);
  } else {
    aiSummaryLines.push(`It strictly minimizes its data footprint to only essential functional requirements.`);
  }

  if (thirdParties.length >= 3) {
    aiSummaryLines.push(`Furthermore, it aggressively engages in extensive sharing with ${thirdParties.length} separate external entities.`);
  } else if (thirdParties.length > 0) {
    aiSummaryLines.push(`Data sharing is moderately restricted to a small circle of specific partners.`);
  } else {
    aiSummaryLines.push(`The absolute lack of third-party tracking keeps your profile highly secure.`);
  }

  if (consentScore < 10) {
    aiSummaryLines.push(`Alarmingly, consent frameworks are implied rather than honoring explicit transparency.`);
  } else if (consentScore >= 16) {
    aiSummaryLines.push(`It rigorously protects your portability rights by utilizing completely explicit opt-in consent mechanisms.`);
  }

  const aiSummary = aiSummaryLines.join(' ');

  // Pillar Formatted List
  const pillars = {
    consentClarity: { score: consentScore, label: 'Consent Clarity', explanation: consentExp },
    dataMinimization: { score: dataMinimizationScore, label: 'Data Minimization', explanation: dataMinExp },
    thirdPartyDisclosure: { score: thirdPartyScore, label: 'Third-Party Disclosure', explanation: thirdPartyExp },
    userRights: { score: userRightsScore, label: 'User Rights', explanation: userRightsExp },
    transparency: { score: transparencyScore, label: 'Transparency', explanation: transparencyExp }
  };

  return {
    dataCollected,
    thirdParties,
    consentScore,
    dataMinimizationScore,
    thirdPartyScore,
    userRightsScore,
    transparencyScore,
    dpdpaScore: totalScore,
    grade,
    riskLevel,
    retentionPeriod,
    locationTracking,
    dataSold,
    consentClarity,
    alerts,
    pillars,
    aiSummary,
    thirdPartyCount: thirdParties.length,
    dataTypeCount: dataCollected.length
  };
}

export default { analyzePolicy };
