export const mockApps = {
  paytm: {
    id: 'paytm',
    name: 'Paytm',
    logo: '💳',
    tagline: 'India\'s Largest Payments App',
    url: 'https://paytm.com/privacy',
    analysis: {
      dataCollected: ['personal', 'financial', 'location', 'contacts', 'browsing'],
      thirdParties: ['advertisers', 'analytics', 'partners', 'credit Bureaus'],
      consentScore: 8,
      dataMinimizationScore: 6,
      thirdPartyScore: 5,
      userRightsScore: 10,
      transparencyScore: 10,
      dpdpaScore: 39,
      grade: 'F',
      riskLevel: 'High',
      retentionPeriod: 'Indefinite',
      locationTracking: 'Yes',
      dataSold: 'Yes',
      consentClarity: 'Poor',
      aiSummary: 'This application carries significant privacy risks. It extracts broader sets of sensitive data than strictly required, leverages weak or implied consent mechanisms, and exhibits aggressive third-party sharing models, placing it firmly at a high risk under strict DPDPA thresholds.',
      alerts: [
        '🔴 High Risk: Your data is actively shared with 4 separate third parties.',
        '🔴 High Risk: Your private information is authorized to be sold to marketing networks.',
        '🟠 Warning: Passive background location tracking may be established.',
        '🟠 Warning: Consent frameworks are implied rather than cleanly provided.',
        '🟠 Warning: Application servers may hold user logs indefinitely.'
      ],
      pillars: {
        consentClarity: { score: 8, label: 'Consent Clarity', explanation: 'Consent is heavily assumed implicitly simply by using the service.' },
        dataMinimization: { score: 6, label: 'Data Minimization', explanation: 'Aggressive data collection practices, gathering significant broad personal information.' },
        thirdPartyDisclosure: { score: 5, label: 'Third-Party Disclosure', explanation: 'Freely tracks and shares data extensively with marketing firms or third parties.' },
        userRights: { score: 10, label: 'User Rights', explanation: 'Limited execution options exist for removing or querying gathered data.' },
        transparency: { score: 10, label: 'Transparency', explanation: 'Company reserves the unchecked right to alter terms without actively notifying users.' }
      },
      thirdPartyCount: 4,
      dataTypeCount: 5
    }
  },
  phonepe: {
    id: 'phonepe',
    name: 'PhonePe',
    logo: '📱',
    tagline: 'Make Money Simple',
    url: 'https://phonepe.com/privacy',
    analysis: {
      dataCollected: ['personal', 'financial', 'location'],
      thirdParties: ['partners'],
      consentScore: 18,
      dataMinimizationScore: 14,
      thirdPartyScore: 15,
      userRightsScore: 18,
      transparencyScore: 13,
      dpdpaScore: 78,
      grade: 'B',
      riskLevel: 'Low',
      retentionPeriod: '3 years',
      locationTracking: 'Yes',
      dataSold: 'No',
      consentClarity: 'Good',
      aiSummary: 'This application demonstrates excellent DPDPA compliance. It ensures absolute clarity with user consent, sharply minimizes excess active data harvesting, limits third-party transmissions securely, and fully honors personal data portability rights.',
      alerts: [
        '🟠 Warning: Passive background location tracking may be established.',
        '🟢 Positive: Passes core DPDPA compliance benchmarks successfully.',
        'You have full opt-out and data deletion rights'
      ],
      pillars: {
        consentClarity: { score: 18, label: 'Consent Clarity', explanation: 'Clear and explicit opt-in forms are used for handling user consent.' },
        dataMinimization: { score: 14, label: 'Data Minimization', explanation: 'Collects moderate amounts of user data, retaining mostly essential details.' },
        thirdPartyDisclosure: { score: 15, label: 'Third-Party Disclosure', explanation: 'Shares data with a minimal, identifiable number of essential partners.' },
        userRights: { score: 18, label: 'User Rights', explanation: 'Offers full capability and explicit rights to export or permanently delete your data.' },
        transparency: { score: 13, label: 'Transparency', explanation: 'Privacy policy clauses are accessible and realistically readable.' }
      },
      thirdPartyCount: 1,
      dataTypeCount: 3
    }
  },
  groww: {
    id: 'groww',
    name: 'Groww',
    logo: '📈',
    tagline: 'Investing for All',
    url: 'https://groww.in/privacy',
    analysis: {
      dataCollected: ['personal', 'financial', 'employment', 'biometric'],
      thirdParties: ['advertisers', 'analytics', 'partners', 'dataBrokers'],
      consentScore: 5,
      dataMinimizationScore: 8,
      thirdPartyScore: 4,
      userRightsScore: 8,
      transparencyScore: 7,
      dpdpaScore: 32,
      grade: 'F',
      riskLevel: 'High',
      retentionPeriod: 'Indefinite',
      locationTracking: 'No',
      dataSold: 'Yes',
      consentClarity: 'Poor',
      aiSummary: 'This application carries significant privacy risks. It extracts broader sets of sensitive data than strictly required, leverages weak or implied consent mechanisms, and exhibits aggressive third-party sharing models, placing it firmly at a high risk under strict DPDPA thresholds.',
      alerts: [
        '🔴 High Risk: Unnecessary biometric data collection detected inside terms.',
        '🔴 High Risk: Your data is actively shared with 4 separate third parties.',
        '🔴 High Risk: Your private information is authorized to be sold to marketing networks.',
        '🟠 Warning: Consent frameworks are implied rather than cleanly provided.',
        '🟠 Warning: Application servers may hold user logs indefinitely.'
      ],
      pillars: {
        consentClarity: { score: 5, label: 'Consent Clarity', explanation: 'Consent is heavily assumed implicitly simply by using the service.' },
        dataMinimization: { score: 8, label: 'Data Minimization', explanation: 'Aggressive data collection practices, gathering significant broad personal information.' },
        thirdPartyDisclosure: { score: 4, label: 'Third-Party Disclosure', explanation: 'Freely tracks and shares data extensively with marketing firms or third parties.' },
        userRights: { score: 8, label: 'User Rights', explanation: 'Limited execution options exist for removing or querying gathered data.' },
        transparency: { score: 7, label: 'Transparency', explanation: 'Company reserves the unchecked right to alter terms without actively notifying users.' }
      },
      thirdPartyCount: 4,
      dataTypeCount: 4
    }
  }
};

export const appList = Object.values(mockApps);

export default mockApps;
