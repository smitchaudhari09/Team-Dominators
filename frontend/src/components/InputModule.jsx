import { useState } from 'react';
import { Link, FileText, Loader2, Sparkles, Zap } from 'lucide-react';
import { analyzePolicy } from '../services/analysisService.js';
import { mockApps } from '../data/mockApps.js';

export default function InputModule({ onAnalysisComplete, darkMode }) {
  const [inputMode, setInputMode] = useState('url'); // 'url' or 'text'
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Simulate analysis delay for UX
      await new Promise(resolve => setTimeout(resolve, 1500));

      const result = await analyzePolicy({
        url: inputMode === 'url' ? url : undefined,
        text: inputMode === 'text' ? text : undefined
      });

      let calculatedAppName = 'Unknown App';
      if (inputMode === 'url' && url) {
        try {
          const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`);
          const hostname = urlObj.hostname.replace(/^www\./, '');
          const hostParts = hostname.split('.');
          if (hostParts.length > 0) {
            calculatedAppName = hostParts[0].charAt(0).toUpperCase() + hostParts[0].slice(1);
          }
        } catch (e) {
          calculatedAppName = url;
        }
      } else if (inputMode === 'text' && text) {
        calculatedAppName = 'Custom Text Analysis';
      }

      onAnalysisComplete(result, calculatedAppName);
    } catch (err) {
      setError('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoClick = (appId) => {
    setLoading(true);
    setTimeout(() => {
      const app = mockApps[appId];
      onAnalysisComplete(app.analysis, app.name);
      setLoading(false);
    }, 800);
  };

  return (
    <div className={`min-h-screen py-12 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Privacy
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent"> Nutrition Label</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Enter a privacy policy to generate your analysis
          </p>
        </div>

        {/* Demo Apps */}
        <div className={`p-6 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-xl mb-8`}>
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-accent" />
            <span className="font-semibold">Quick Demo</span>
            <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>— Try these popular apps instantly</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {Object.values(mockApps).map((app) => (
              <button
                key={app.id}
                onClick={() => handleDemoClick(app.id)}
                className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-50 hover:bg-slate-100'} transition-all hover:shadow-md flex flex-col items-center gap-2`}
              >
                <span className="text-3xl">{app.logo}</span>
                <span className="font-medium text-sm">{app.name}</span>
                <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{app.tagline}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <div className={`p-8 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-xl`}>
          {/* Mode Toggle */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setInputMode('url')}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                inputMode === 'url'
                  ? 'bg-accent text-white'
                  : darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
              }`}
            >
              <Link className="w-4 h-4" />
              URL
            </button>
            <button
              onClick={() => setInputMode('text')}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                inputMode === 'text'
                  ? 'bg-accent text-white'
                  : darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
              }`}
            >
              <FileText className="w-4 h-4" />
              Paste Text
            </button>
          </div>

          {/* URL Input */}
          {inputMode === 'url' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Privacy Policy URL</label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com/privacy-policy"
                  className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'} focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all`}
                />
              </div>
              <div className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Enter the URL of the app's privacy policy page
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Privacy Policy Text</label>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Paste the privacy policy text here..."
                  rows={10}
                  className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'} focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all resize-none`}
                />
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
              {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`w-full mt-6 bg-accent hover:bg-accent-light disabled:bg-accent/80 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 ${loading ? 'animate-pulse' : ''}`}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing Policy...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Privacy Label
              </>
            )}
          </button>

          {loading && (
            <div className="mt-6 flex flex-col items-center justify-center animate-fade-in">
              <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-accent to-accent-light animate-pulse-glow rounded-full"></div>
              </div>
              <p className="text-sm mt-3 animate-pulse text-slate-500 dark:text-slate-400 font-medium tracking-wide">
                Scanning logic and generating AI insights...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
