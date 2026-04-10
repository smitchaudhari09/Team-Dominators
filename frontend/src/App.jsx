import { useState } from 'react';
import { Download, Home, ArrowLeft, Moon, Sun } from 'lucide-react';
import LandingPage from './components/LandingPage.jsx';
import InputModule from './components/InputModule.jsx';
import PrivacyLabel from './components/PrivacyLabel.jsx';
import DPDPAGrade from './components/DPDPAGrade.jsx';
import Visualization from './components/Visualization.jsx';
import { generatePDFReport } from './services/analysisService.js';

export default function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing' | 'analyze' | 'results'
  const [analysis, setAnalysis] = useState(null);
  const [appName, setAppName] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const handleAnalyze = () => {
    setCurrentView('analyze');
    setAnalysis(null);
  };

  const handleAnalysisComplete = (result, name = 'Unknown App') => {
    setAnalysis(result);
    setAppName(name);
    setCurrentView('results');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
    setAnalysis(null);
    setAppName('');
  };

  const handleBackToInput = () => {
    setCurrentView('analyze');
  };

  const handleDownloadPDF = () => {
    generatePDFReport(analysis, appName);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      {/* Navigation */}
      {currentView !== 'landing' && (
        <nav className={`sticky top-0 z-50 ${darkMode ? 'bg-slate-900/90 backdrop-blur-lg border-b border-slate-800' : 'bg-white/80 backdrop-blur-lg border-b border-slate-200'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <button
                  onClick={handleBackToLanding}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'} transition-colors`}
                >
                  <Home className="w-4 h-4" />
                  <span className="hidden sm:inline">Home</span>
                </button>
                {currentView === 'results' && (
                  <button
                    onClick={handleBackToInput}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'} transition-colors`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">New Analysis</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleDownloadPDF}
                  disabled={!analysis}
                  className="bg-accent hover:bg-accent-light disabled:bg-accent/50 text-white px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Download PDF</span>
                </button>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`p-2 rounded-lg ${darkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-100 text-slate-600'} transition-colors`}
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </nav>
      )}

      {/* Views */}
      {currentView === 'landing' && (
        <LandingPage onAnalyze={handleAnalyze} />
      )}

      {currentView === 'analyze' && (
        <InputModule onAnalysisComplete={handleAnalysisComplete} darkMode={darkMode} />
      )}

      {currentView === 'results' && analysis && (
        <ResultsView analysis={analysis} appName={appName} darkMode={darkMode} onNewAnalysis={handleBackToInput} />
      )}

      {/* Footer */}
      {currentView === 'results' && (
        <footer className={`py-8 mt-12 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Privacy Nutrition Label Generator — DPDPA Compliance Tool
            </p>
            <p className="text-slate-400 dark:text-slate-500 text-xs mt-1">
              For demonstration purposes only. Not legal advice.
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}

// Results View Component
function ResultsView({ analysis, appName, darkMode, onNewAnalysis }) {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className={`text-sm font-medium mb-2 ${darkMode ? 'text-accent-light' : 'text-accent'}`}>
            Analysis Complete
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            {appName}
            <span className="block bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              Privacy Label
            </span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Here's a comprehensive breakdown of how {appName} handles your data according to DPDPA guidelines.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Privacy Label */}
          <div>
            <PrivacyLabel analysis={analysis} darkMode={darkMode} />
          </div>

          {/* Right Column - DPDPA Grade */}
          <div>
            <DPDPAGrade analysis={analysis} darkMode={darkMode} />
          </div>
        </div>

        {/* Visualization Section */}
        <div className="mt-8">
          <Visualization analysis={analysis} darkMode={darkMode} />
        </div>

        {/* Future Features Section */}
        <div className={`mt-12 p-8 rounded-2xl ${darkMode ? 'bg-slate-800/50' : 'bg-white'} shadow-lg`}>
          <h2 className="text-2xl font-bold mb-6">🔮 Coming Soon</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
              <h3 className="font-semibold mb-2">Browser Extension</h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Instantly analyze any privacy policy while browsing
              </p>
            </div>
            <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
              <h3 className="font-semibold mb-2">Mobile App</h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Scan app privacy policies with your camera
              </p>
            </div>
            <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
              <h3 className="font-semibold mb-2">Compare Apps</h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Compare privacy practices across multiple apps
              </p>
            </div>
            <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
              <h3 className="font-semibold mb-2">DPDPA Alerts</h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Get notified when apps change their privacy policies
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
