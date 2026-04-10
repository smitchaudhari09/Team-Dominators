import { useState } from 'react';
import { Shield, Lock, Eye, FileText, ArrowRight, CheckCircle } from 'lucide-react';

export default function LandingPage({ onAnalyze }) {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 ${darkMode ? 'bg-slate-900/90 backdrop-blur-lg border-b border-slate-800' : 'bg-white/80 backdrop-blur-lg border-b border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-light flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-lg">PrivacyLabel</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg ${darkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-100 text-slate-600'} transition-colors`}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              <button
                onClick={onAnalyze}
                className="bg-accent hover:bg-accent-light text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Analyze Now
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fade-in">
            <Lock className="w-4 h-4" />
            DPDPA Compliance Made Simple
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 animate-slide-up">
            Understand Privacy
            <span className="block bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              in 10 Seconds
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-slate-600 dark:text-slate-400 mb-12 max-w-3xl mx-auto animate-slide-up stagger-1">
            No one reads privacy policies. We fix that. Transform complex fintech privacy policies into a simple, visual Privacy Nutrition Label with DPDPA fairness grades.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-2">
            <button
              onClick={onAnalyze}
              className="group bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-xl hover:shadow-accent/20 flex items-center gap-2"
            >
              Analyze Privacy Policy
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onAnalyze}
              className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'} flex items-center gap-2`}
            >
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className={`py-20 ${darkMode ? 'bg-slate-800/50' : 'bg-white'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className={`p-8 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'} animate-fade-in`}>
              <div className="w-14 h-14 rounded-2xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">73% Never Read</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Most users accept privacy policies without reading. They're long, complex, and designed to confuse.
              </p>
            </div>

            <div className={`p-8 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'} animate-fade-in stagger-1`}>
              <div className="w-14 h-14 rounded-2xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-6">
                <FileText className="w-7 h-7 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">50+ Pages</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Average privacy policy is 50 pages. Who has time for that? You deserve to know in seconds.
              </p>
            </div>

            <div className={`p-8 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'} animate-fade-in stagger-2`}>
              <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-green-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">DPDPA Compliant</h3>
              <p className="text-slate-600 dark:text-slate-400">
                India's DPDPA requires transparency. We help you understand your rights at a glance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">How It Works</h2>

          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Paste Policy', desc: 'Enter a privacy policy URL or paste the text directly' },
              { step: '02', title: 'AI Analysis', desc: 'Our engine analyzes data collection, sharing, and consent practices' },
              { step: '03', title: 'Get Results', desc: 'Receive a visual Nutrition Label and DPDPA Fairness Grade' }
            ].map((item, i) => (
              <div key={i} className="text-center animate-fade-in" style={{ animationDelay: `${i * 0.2}s` }}>
                <div className={`w-16 h-16 rounded-full ${darkMode ? 'bg-accent/20' : 'bg-accent/10'} flex items-center justify-center mx-auto mb-6`}>
                  <span className="text-2xl font-bold text-accent">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={`py-20 ${darkMode ? 'bg-slate-800/50' : 'bg-white'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Everything You Need</h2>
          <p className="text-slate-600 dark:text-slate-400 text-center mb-16 max-w-2xl mx-auto">
            From FDA-style nutrition labels to DPDPA grades, we make privacy policies digestible
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'FDA-style Privacy Label',
              'DPDPA Fairness Grade (A-F)',
              'Data Collection Breakdown',
              'Third-Party Sharing Analysis',
              'Consent Clarity Score',
              'Risk Assessment Meter',
              'Downloadable PDF Report',
              'Dark Mode Support',
              'Mobile Responsive'
            ].map((feature, i) => (
              <div key={i} className={`flex items-center gap-3 p-4 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'} animate-fade-in`} style={{ animationDelay: `${i * 0.1}s` }}>
                <CheckCircle className="w-5 h-5 text-safe flex-shrink-0" />
                <span className="font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-500 dark:text-slate-400">
            Privacy Nutrition Label Generator — DPDPA Compliance Tool
          </p>
          <p className="text-slate-400 dark:text-slate-500 text-sm mt-2">
            Built for hackathons with ❤️
          </p>
        </div>
      </footer>
    </div>
  );
}
