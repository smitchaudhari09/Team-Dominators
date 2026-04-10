import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Activity, AlertTriangle } from 'lucide-react';

export default function Visualization({ analysis, darkMode }) {
  const { dataCollected, thirdParties, riskLevel, pillars } = analysis;

  // Prepare data for pie chart
  const dataSharingData = [
    { name: 'Advertising', value: thirdParties.includes('advertisers') ? 1 : 0 },
    { name: 'Analytics', value: thirdParties.includes('analytics') ? 1 : 0 },
    { name: 'Partners', value: thirdParties.includes('partners') ? 1 : 0 },
    { name: 'Other', value: thirdParties.length }
  ].filter(d => d.value > 0 || d.name === 'Other');

  // Data collection breakdown for bar chart
  const dataCollectionData = dataCollected.map(type => ({
    name: type.charAt(0).toUpperCase() + type.slice(1),
    count: 1
  }));

  const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#d946ef'];

  // Risk meter configuration
  const getRiskMeterConfig = (level) => {
    switch (level) {
      case 'Low':
        return { width: '33%', gradient: 'from-green-500 to-green-400' };
      case 'Medium':
        return { width: '66%', gradient: 'from-yellow-500 to-orange-500' };
      case 'High':
        return { width: '100%', gradient: 'from-red-500 to-red-400' };
      default:
        return { width: '50%', gradient: 'from-slate-500 to-slate-400' };
    }
  };

  const riskConfig = getRiskMeterConfig(riskLevel);

  return (
    <div className={`${darkMode ? 'bg-slate-800' : 'bg-white'} rounded-2xl shadow-xl p-6 animate-scale-in`}>
      <div className="flex items-center gap-3 mb-6">
        <Activity className="w-6 h-6 text-accent" />
        <h2 className="text-xl font-bold">Visual Analysis</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Risk Meter */}
        <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-accent" />
            Risk Assessment
          </h3>
          <div className="mb-2">
            <div className="flex justify-between text-sm mb-1">
              <span>Low</span>
              <span>Medium</span>
              <span>High</span>
            </div>
            <div className={`h-4 rounded-full overflow-hidden ${darkMode ? 'bg-slate-600' : 'bg-slate-200'}`}>
              <div
                className={`h-full bg-gradient-to-r ${riskConfig.gradient} transition-all duration-1000`}
                style={{ width: riskConfig.width }}
              ></div>
            </div>
          </div>
          <div className="text-center">
            <span className={`text-2xl font-bold ${
              riskLevel === 'Low' ? 'text-green-500' :
              riskLevel === 'Medium' ? 'text-yellow-500' : 'text-red-500'
            }`}>
              {riskLevel} Risk
            </span>
          </div>
        </div>

        {/* Data Collection Chart */}
        <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
          <h3 className="font-semibold mb-4">Data Types Collected</h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataCollectionData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 12, fill: darkMode ? '#94a3b8' : '#64748b' }}
                  width={80}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#1e293b' : '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar
                  dataKey="count"
                  fill="#6366f1"
                  radius={[0, 4, 4, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Third Party Sharing */}
        <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-50'} md:col-span-2`}>
          <h3 className="font-semibold mb-4">Third-Party Sharing Breakdown</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataSharingData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {dataSharingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#1e293b' : '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* DPDPA Score Breakdown */}
        <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-50'} md:col-span-2`}>
          <h3 className="font-semibold mb-4">DPDPA Pillar Scores</h3>
          <div className="h-48">
            <ResponsiveChart data={Object.values(pillars)} darkMode={darkMode} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Separate component for chart to handle React requirements
function ResponsiveChart({ data, darkMode }) {
  const chartData = data.map(p => ({
    name: p.label.split(' ')[0], // Shorten label
    score: p.score,
    fullScore: p.score
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} layout="vertical">
        <XAxis type="number" domain={[0, 20]} hide />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fontSize: 11, fill: darkMode ? '#94a3b8' : '#64748b' }}
          width={80}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: darkMode ? '#1e293b' : '#fff',
            border: 'none',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
          formatter={(value) => [`${value}/20`, 'Score']}
        />
        <Bar
          dataKey="score"
          fill="#6366f1"
          radius={[0, 4, 4, 0]}
          barSize={24}
        >
          {chartData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry.score >= 15 ? '#22c55e' : entry.score >= 10 ? '#f97316' : '#ef4444'}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
