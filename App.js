
import React, { useState, useCallback, useEffect } from 'react';
import TypingMonitor from './components/TypingMonitor.js';
import StressIndicator from './components/StressIndicator.js';
import ChatArea from './components/ChatArea.js';
import RelaxationPanel from './components/RelaxationPanel.js';
import StressDashboard from './components/StressDashboard.js';
import Login from './components/Login.js';
import { StressLevel } from './types.js';

const e = React.createElement;

const App = () => {
  const [user, setUser] = useState(null);
  const [stressLevel, setStressLevel] = useState(StressLevel.NORMAL);
  const [stressScore, setStressScore] = useState(50);
  const [history, setHistory] = useState([]);
  const [activeSupportTool, setActiveSupportTool] = useState('none');
  const [baseline, setBaseline] = useState({
    avgWpm: 0,
    avgPause: 0,
    avgVariability: 0,
    isEstablished: false
  });

  const handleLogin = (name) => {
    setUser(name);
  };

  const handleMetricsUpdate = (metrics) => {
    // metrics updates are handled via typing analyzer
  };

  const handleStressDetected = useCallback((level, score) => {
    setStressLevel(level);
    setStressScore(score);

    setHistory(prev => {
      const newPoint = {
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        score,
        level
      };
      const updated = [...prev, newPoint];
      return updated.slice(-20);
    });
  }, []);

  // Automatically reset tool choice if stress returns to normal for a while
  // or prompt user when stress is high
  useEffect(() => {
    if (stressLevel !== StressLevel.HIGH) {
      setActiveSupportTool('none');
    }
  }, [stressLevel]);

  if (!user) {
    return e(Login, { onLogin: handleLogin });
  }

  return e('div', { className: 'max-w-7xl mx-auto px-6 py-10 md:py-16 space-y-12' },
    // Header
    e('header', { className: 'flex flex-col md:flex-row md:items-center justify-between gap-6' },
      e('div', { className: 'space-y-1' },
        e('div', { className: 'flex items-center space-x-3' },
          e('div', { className: 'w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white shadow-md' },
            e('svg', { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
              e('path', { d: "M12 2v20" }),
              e('path', { d: "m17 12-5 5-5-5" }),
              e('path', { d: "m22 7-10 10L2 7" })
            )
          ),
          e('h1', { className: 'text-3xl font-extrabold text-slate-800 tracking-tight' },
            'Smart', e('span', { className: 'text-teal-600' }, 'Stress'), ' Monitor'
          )
        ),
        e('p', { className: 'text-slate-500 font-medium' }, 'Empathetic analysis for ', e('strong', null, user), '.')
      ),

      e('div', { className: 'flex items-center space-x-6' },
        e('button', {
          onClick: () => setUser(null),
          className: 'text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest'
        }, 'Sign Out')
      )
    ),

    // Main Content Layout
    e('main', { className: 'grid grid-cols-1 xl:grid-cols-12 gap-8 items-start' },

      // Left Section (Typing + Assistant)
      e('div', { className: 'xl:col-span-8 space-y-8' },

        // Analysis Card
        e('div', { className: 'glass-card p-10 rounded-[2.5rem] border border-white/60 shadow-2xl space-y-10' },
          e('div', { className: 'grid grid-cols-1 lg:grid-cols-5 gap-10 items-center' },
            e('div', { className: 'lg:col-span-3' },
              e(TypingMonitor, {
                onMetricsUpdate: handleMetricsUpdate,
                onStressDetected: handleStressDetected,
                baseline: baseline,
                setBaseline: setBaseline
              })
            ),
            e('div', { className: 'lg:col-span-2' },
              e(StressIndicator, { level: stressLevel, score: stressScore })
            )
          )
        ),

        // Conditional Support Choice or Tool Display
        stressLevel === StressLevel.HIGH
          ? e('div', { className: 'space-y-6' },
              activeSupportTool === 'none'
                ? e('div', { className: 'glass-card p-10 rounded-[2.5rem] border border-amber-200 bg-amber-50/20 shadow-xl text-center space-y-8 animate-in zoom-in-95 duration-500' },
                    e('div', { className: 'space-y-2' },
                      e('h2', { className: 'text-2xl font-bold text-slate-800' }, 'High Stress Detected'),
                      e('p', { className: 'text-slate-600 max-w-md mx-auto' }, "I've noticed your typing patterns have changed. How would you like me to support you right now?")
                    ),
                    e('div', { className: 'flex flex-col sm:flex-row items-center justify-center gap-4' },
                      e('button', {
                        onClick: () => setActiveSupportTool('ai'),
                        className: 'w-full sm:w-auto px-8 py-4 bg-teal-600 text-white font-bold rounded-2xl shadow-lg hover:bg-teal-700 transition-all flex items-center justify-center gap-2 group'
                      },
                        e('svg', { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: 'group-hover:scale-110 transition-transform' },
                          e('path', { d: "M12 8V4H8" }),
                          e('rect', { width: "16", height: "12", x: "4", y: "8", rx: "2" }),
                          e('path', { d: "M2 14h2" }),
                          e('path', { d: "M20 14h2" }),
                          e('path', { d: "M15 13v2" }),
                          e('path', { d: "M9 13v2" })
                        ),
                        'Talk to AI Companion'
                      ),
                      e('button', {
                        onClick: () => setActiveSupportTool('relaxation'),
                        className: 'w-full sm:w-auto px-8 py-4 bg-slate-900 text-white font-bold rounded-2xl shadow-lg hover:bg-black transition-all flex items-center justify-center gap-2 group'
                      },
                        e('svg', { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: 'group-hover:rotate-12 transition-transform' },
                          e('path', { d: "M9 18V5l12-2v13" }),
                          e('circle', { cx: "6", cy: "18", r: "3" }),
                          e('circle', { cx: "18", cy: "16", r: "3" })
                        ),
                        'Music & Relaxation'
                      )
                    )
                  )
                : e('div', { className: 'space-y-4' },
                    e('div', { className: 'flex justify-end' },
                      e('button', {
                        onClick: () => setActiveSupportTool('none'),
                        className: 'text-xs font-bold text-teal-600 hover:text-teal-800 flex items-center gap-1 uppercase tracking-widest'
                      },
                        e('svg', { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
                          e('path', { d: "m15 18-6-6 6-6" })
                        ),
                        'Back to choices'
                      )
                    ),
                    activeSupportTool === 'ai'
                      ? e(ChatArea, { currentStress: stressLevel })
                      : e('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-8' },
                          e(RelaxationPanel, { currentStress: stressLevel }),
                          e('div', { className: 'glass-card p-8 rounded-3xl border border-white/60 shadow-xl flex flex-col justify-center text-center space-y-4' },
                            e('div', { className: 'w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 mx-auto' },
                              e('svg', { xmlns: "http://www.w3.org/2000/svg", width: "32", height: "32", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" },
                                e('path', { d: "M12 2v20" }),
                                e('path', { d: "m17 12-5 5-5-5" }),
                                e('path', { d: "m22 7-10 10L2 7" })
                              )
                            ),
                            e('h3', { className: 'font-bold text-slate-800' }, 'Relaxation Mode Active'),
                            e('p', { className: 'text-sm text-slate-500' }, "Take as much time as you need. I'm continuing to monitor your recovery progress.")
                          )
                        )
                  )
            )
          : e(ChatArea, { currentStress: stressLevel })
      ),

      // Right Section (Sidebar Analytics)
      e('aside', { className: 'xl:col-span-4 space-y-8' },
        stressLevel !== StressLevel.HIGH && e(RelaxationPanel, { currentStress: stressLevel }),
        e(StressDashboard, { history: history }),

        // Quick Stats Card
        e('div', { className: 'glass-card p-6 rounded-2xl border border-white/50 bg-teal-600 text-white shadow-xl' },
          e('h4', { className: 'text-xs font-bold uppercase tracking-widest opacity-80 mb-4' }, 'Daily Insight'),
          e('p', { className: 'text-sm font-medium leading-relaxed' },
            `Your typing rhythm is currently ${Math.abs(stressScore - 50) < 15 ? 'stable and rhythmic' : 'showing signs of dynamic change'}. Remember to take short breaks every 45 minutes of active work.`
          )
        )
      )
    )
  );
};

export default App;
