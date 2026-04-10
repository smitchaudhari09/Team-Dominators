import { Award, TrendingUp, AlertCircle } from 'lucide-react';

export default function DPDPAGrade({ analysis, darkMode }) {
  const { dpdpaScore, grade, riskLevel, pillars } = analysis;

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A': return 'bg-green-500';
      case 'B': return 'bg-blue-500';
      case 'C': return 'bg-yellow-500';
      case 'D': return 'bg-orange-500';
      case 'F': return 'bg-red-500';
      default: return 'bg-slate-500';
    }
  };

  const getGradeTextColor = (grade) => {
    switch (grade) {
      case 'A': return 'text-green-500';
      case 'B': return 'text-blue-500';
      case 'C': return 'text-yellow-500';
      case 'D': return 'text-orange-500';
      case 'F': return 'text-red-500';
      default: return 'text-slate-500';
    }
  };

  const getRiskBadge = (level) => {
    switch (level) {
      case 'Low':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'High':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300';
    }
  };

  const getGradeExplanation = (grade) => {
    switch (grade) {
      case 'A':
        return 'Excellent! This app has strong privacy practices with clear consent, minimal data collection, and full user rights under DPDPA.';
      case 'B':
        return 'Good! This app follows most privacy best practices. Some minor improvements could be made for full DPDPA compliance.';
      case 'C':
        return 'Moderate. This app collects more data than necessary and has some transparency issues. Review permissions carefully.';
      case 'D':
        return 'Poor. This app has significant privacy concerns including vague consent, excessive third-party sharing, and limited user rights.';
      case 'F':
        return 'Critical! This app fails to meet basic DPDPA requirements. Avoid using or carefully review and restrict permissions.';
      default:
        return 'Unable to determine grade.';
    }
  };

  const getPillarColor = (score) => {
    if (score >= 15) return 'bg-green-500';
    if (score >= 10) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className={`${darkMode ? 'bg-slate-800' : 'bg-white'} rounded-2xl shadow-xl p-6 animate-scale-in`}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Award className={`w-6 h-6 ${getGradeTextColor(grade)}`} />
        <h2 className="text-xl font-bold">DPDPA Fairness Grade</h2>
      </div>

      {/* Grade Display */}
      <div className="flex items-center gap-6 mb-6">
        <div className={`${getGradeColor(grade)} w-24 h-24 rounded-full flex items-center justify-center shadow-lg transform rotate-3`}>
          <span className="text-4xl font-black text-white">{grade}</span>
        </div>
        <div className="flex-1">
          <div className="mb-2">
            <span className="text-4xl font-bold">{dpdpaScore}</span>
            <span className="text-slate-500 text-lg">/100</span>
          </div>
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getRiskBadge(riskLevel)}`}>
            <TrendingUp className="w-4 h-4" />
            {riskLevel} Risk
          </div>
        </div>
      </div>

      {/* Explanation */}
      <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-50'} mb-6`}>
        <p className="text-sm leading-relaxed">{getGradeExplanation(grade)}</p>
      </div>

      {/* DPDPA Pillars */}
      <div className="mb-4">
        <h3 className="font-bold text-lg mb-4">Pillar Insights</h3>
        <div className="space-y-5">
          {Object.entries(pillars).map(([key, pillar]) => (
            <div key={key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-bold">{pillar.label}</span>
                <span className={`text-sm font-bold ${getPillarColor(pillar.score).replace('bg-', 'text-')}`}>{pillar.score}/20</span>
              </div>
              <div className={`h-2 rounded-full overflow-hidden mb-2 ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                <div
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${getPillarColor(pillar.score)}`}
                  style={{ width: `${(pillar.score / 20) * 100}%` }}
                ></div>
              </div>
              {pillar.explanation && (
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'} bg-slate-100 dark:bg-slate-800 p-2 rounded-md border border-slate-200 dark:border-slate-700 leading-relaxed`}>
                  {pillar.explanation}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Warning for low scores */}
      {dpdpaScore < 60 && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-500 mb-1">Privacy Concern Detected</p>
            <p className="text-xs text-red-500/80">
              This app scores below the recommended DPDPA threshold. Consider reviewing app permissions or choosing an alternative.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
