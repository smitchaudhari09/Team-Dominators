import { MapPin, AlertTriangle, DollarSign, Clock, Users, Eye } from 'lucide-react';

export default function PrivacyLabel({ analysis, darkMode }) {
  const {
    dataCollected,
    thirdParties,
    locationTracking,
    dataSold,
    consentClarity,
    retentionPeriod,
    thirdPartyCount,
    dataTypeCount,
    alerts
  } = analysis;

  const getRiskColor = (item, isListItem = false) => {
    const lowerItem = item.toLowerCase();
    if (lowerItem.includes('location') || lowerItem.includes('gps')) return 'text-orange-500';
    if (lowerItem.includes('financial') || lowerItem.includes('bank')) return 'text-blue-500';
    if (lowerItem.includes('biometric') || lowerItem.includes('fingerprint')) return 'text-red-500';
    if (lowerItem.includes('social') || lowerItem.includes('contact')) return 'text-purple-500';
    return 'text-slate-500 dark:text-slate-400';
  };

  const formatDataType = (type) => {
    const icons = {
      location: '📍',
      financial: '💰',
      contacts: '👥',
      biometric: '👆',
      browsing: '🌐',
      health: '🏥',
      personal: '👤',
      social: '📱',
      employment: '💼'
    };
    return icons[type] || '📦';
  };

  return (
    <div className={`${darkMode ? 'bg-slate-800' : 'bg-white'} rounded-2xl shadow-xl overflow-hidden animate-scale-in`}>
      {/* Header - FDA Style */}
      <div className="bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Privacy Nutrition Facts</h2>
            <p className={`text-sm ${darkMode ? 'text-slate-600' : 'text-slate-300'}`}>Fintech App Analysis</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold">{dataTypeCount}</div>
            <div className={`text-xs ${darkMode ? 'text-slate-600' : 'text-slate-300'}`}>Types Collected</div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t-4 border-slate-900 dark:border-slate-100"></div>

      {/* Content */}
      <div className="p-6 space-y-6">

        {/* AI Summary */}
        {analysis.aiSummary && (
          <div className={`p-4 rounded-xl border border-accent/20 bg-accent/5`}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🤖</span>
              <h3 className="font-bold text-accent">AI Audit Summary</h3>
            </div>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{analysis.aiSummary}</p>
          </div>
        )}

        {/* Data Collected */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <h3 className="text-lg font-bold">Data Collected</h3>
            <span className={`text-sm px-2 py-1 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
              {dataTypeCount} types
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {dataCollected.map((type) => (
              <span
                key={type}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}
              >
                <span>{formatDataType(type)}</span>
                <span className="capitalize">{type}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-700"></div>

        {/* Third Party Sharing */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-bold">Third-Party Sharing</h3>
          </div>
          <div className={`p-4 rounded-xl ${dataSold === 'Yes' ? 'bg-red-500/10 border border-red-500/20' : darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Third Parties</span>
              <span className={`font-bold text-lg ${thirdPartyCount > 3 ? 'text-red-500' : thirdPartyCount > 1 ? 'text-orange-500' : 'text-green-500'}`}>
                {thirdPartyCount}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {thirdParties.map((party) => (
                <span
                  key={party}
                  className={`px-2 py-1 rounded text-xs font-medium ${darkMode ? 'bg-slate-600' : 'bg-white'} border ${darkMode ? 'border-slate-500' : 'border-slate-200'}`}
                >
                  {party}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-700"></div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className={`w-4 h-4 ${locationTracking === 'Yes' ? 'text-orange-500' : 'text-green-500'}`} />
              <span className="text-sm font-medium">Location Tracking</span>
            </div>
            <div className={`text-2xl font-bold ${locationTracking === 'Yes' ? 'text-orange-500' : 'text-green-500'}`}>
              {locationTracking}
            </div>
          </div>

          <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className={`w-4 h-4 ${dataSold === 'Yes' ? 'text-red-500' : 'text-green-500'}`} />
              <span className="text-sm font-medium">Data Sold</span>
            </div>
            <div className={`text-2xl font-bold ${dataSold === 'Yes' ? 'text-red-500' : 'text-green-500'}`}>
              {dataSold}
            </div>
          </div>

          <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Eye className={`w-4 h-4 ${consentClarity === 'Good' ? 'text-green-500' : consentClarity === 'Moderate' ? 'text-orange-500' : 'text-red-500'}`} />
              <span className="text-sm font-medium">Consent Clarity</span>
            </div>
            <div className={`text-2xl font-bold ${consentClarity === 'Good' ? 'text-green-500' : consentClarity === 'Moderate' ? 'text-orange-500' : 'text-red-500'}`}>
              {consentClarity}
            </div>
          </div>

          <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium">Data Retention</span>
            </div>
            <div className="text-lg font-bold">
              {retentionPeriod}
            </div>
          </div>
        </div>

        {/* Alerts */}
        {alerts && alerts.length > 0 && (
          <>
            <div className="border-t border-slate-200 dark:border-slate-700"></div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
                <h3 className="text-lg font-bold">Key Alerts</h3>
              </div>
              <div className="space-y-2">
                {alerts.map((alert, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg ${
                      alert.includes('🔴') ? 'bg-red-500/10 border border-red-500/20 text-red-700 dark:text-red-400' : 
                      alert.includes('🟢') ? 'bg-green-500/10 border border-green-500/20 text-green-700 dark:text-green-400' :
                      'bg-orange-500/10 border border-orange-500/20 text-orange-700 dark:text-orange-400'
                    }`}
                  >
                    <span className="text-sm font-medium">{alert}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
