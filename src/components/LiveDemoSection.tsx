import { useEffect, useState } from 'react';
import { FileText, CheckCircle2, TrendingUp, AlertCircle, Sparkles } from 'lucide-react';

const LiveDemoSection = () => {
  const [phase, setPhase] = useState<'document' | 'processing' | 'results'>('document');
  const [showItems, setShowItems] = useState<number[]>([]);

  useEffect(() => {
    const cycle = () => {
      setPhase('document');
      setShowItems([]);

      setTimeout(() => {
        setPhase('processing');
      }, 2000);

      setTimeout(() => {
        setPhase('results');
        [0, 1, 2, 3].forEach((index) => {
          setTimeout(() => {
            setShowItems((prev) => [...prev, index]);
          }, index * 200);
        });
      }, 4500);

      setTimeout(() => {
        cycle();
      }, 9000);
    };

    cycle();
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(6,182,212,0.05),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(14,165,233,0.05),transparent_50%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-50 border border-cyan-200 rounded-full text-sm font-semibold text-cyan-900 mb-4">
            <Sparkles className="w-4 h-4" />
            Live Demo
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Watch the Magic Happen
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            See how our AI instantly transforms complex quotes into clear, actionable insights
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl"></div>

            <div className="relative bg-white rounded-2xl shadow-2xl border-2 border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-4 flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                </div>
                <div className="flex-1 text-center">
                  <span className="text-sm font-medium text-slate-300">insurance-quote.pdf</span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Commercial Auto Insurance</h3>
                    <p className="text-sm text-slate-500">Quote #2024-CAI-4891</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Carrier</p>
                        <p className="text-base font-bold text-slate-900">Progressive Commercial</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Policy Type</p>
                        <p className="text-base font-bold text-slate-900">Full Coverage</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-cyan-50 rounded-xl p-4 border-2 border-cyan-200">
                    <p className="text-xs font-semibold text-cyan-700 uppercase mb-2">Annual Premium</p>
                    <p className="text-3xl font-bold text-cyan-900">$4,850</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Coverage Limit</p>
                      <p className="text-base font-bold text-slate-900">$1M / $2M</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Deductible</p>
                      <p className="text-base font-bold text-slate-900">$2,500</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Coverage Details</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Bodily Injury</span>
                        <span className="font-semibold text-slate-900">$500K per person</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Property Damage</span>
                        <span className="font-semibold text-slate-900">$100K per accident</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Vehicles Covered</span>
                        <span className="font-semibold text-slate-900">5 units</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200 flex items-center justify-between text-sm">
                  <span className="text-slate-500">Valid until: March 31, 2024</span>
                  <span className="text-slate-500">Page 1 of 12</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[600px] lg:min-h-[700px]">
            <div className="sticky top-8">
              {phase === 'processing' && (
                <div className="absolute inset-0 animate-fade-in">
                  <div className="relative bg-white rounded-2xl shadow-2xl border-2 border-slate-200 p-8">
                    <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-2xl animate-pulse"></div>

                    <div className="relative">
                      <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 bg-slate-200 rounded-xl animate-pulse"></div>
                        <div className="flex-1">
                          <div className="h-5 bg-slate-200 rounded-lg w-40 mb-2 animate-pulse"></div>
                          <div className="h-4 bg-slate-200 rounded-lg w-32 animate-pulse"></div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="h-32 bg-slate-200 rounded-xl animate-pulse"></div>
                        <div className="h-24 bg-slate-200 rounded-xl animate-pulse" style={{ animationDelay: '0.1s' }}></div>
                        <div className="h-24 bg-slate-200 rounded-xl animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                        <div className="h-20 bg-slate-200 rounded-xl animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                      </div>

                      <div className="mt-8 flex items-center justify-center gap-3">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-cyan-600 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-cyan-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-cyan-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                        <span className="text-sm font-medium text-slate-600">Analyzing quote data...</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {phase === 'results' && (
                <div className="absolute inset-0 animate-fade-in">
                  <div className="bg-white rounded-2xl shadow-2xl border-2 border-emerald-200 p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                        <CheckCircle2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg">Analysis Complete</h3>
                        <p className="text-sm text-emerald-600 font-medium">Processed in 2.3 seconds</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {showItems.includes(0) && (
                        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-5 border-2 border-emerald-300 animate-slide-in-right">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                                1
                              </div>
                              <span className="text-sm font-bold text-emerald-900 uppercase tracking-wide">Best Value</span>
                            </div>
                            <div className="bg-emerald-600 text-white text-xs px-3 py-1 rounded-full font-bold">
                              Recommended
                            </div>
                          </div>
                          <div className="flex items-center gap-4 mb-3">
                            <div>
                              <p className="text-3xl font-bold text-slate-900">$4,850</p>
                              <p className="text-sm text-emerald-700 font-semibold">Save $1,200/year</p>
                            </div>
                            <div className="flex-1 text-right">
                              <p className="text-sm font-medium text-slate-700">Progressive Commercial</p>
                              <p className="text-xs text-slate-500">Full Coverage</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-emerald-800">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Best price-to-coverage ratio</span>
                          </div>
                        </div>
                      )}

                      {showItems.includes(1) && (
                        <div className="bg-slate-50 rounded-xl p-5 border-2 border-slate-200 animate-slide-in-right">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-slate-300 rounded-lg flex items-center justify-center text-slate-700 font-bold text-sm">
                                2
                              </div>
                              <span className="text-sm font-semibold text-slate-700">Alternative Option</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="text-2xl font-bold text-slate-900">$5,450</p>
                              <p className="text-sm text-slate-600">State Farm</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-slate-600">$1M / $2M</p>
                              <p className="text-xs text-slate-500">$1,000 deductible</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {showItems.includes(2) && (
                        <div className="bg-slate-50 rounded-xl p-5 border-2 border-slate-200 animate-slide-in-right">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-slate-300 rounded-lg flex items-center justify-center text-slate-700 font-bold text-sm">
                                3
                              </div>
                              <span className="text-sm font-semibold text-slate-700">Premium Coverage</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="text-2xl font-bold text-slate-900">$6,050</p>
                              <p className="text-sm text-slate-600">Allstate Business</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-slate-600">$2M / $4M</p>
                              <p className="text-xs text-slate-500">$500 deductible</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {showItems.includes(3) && (
                        <div className="bg-amber-50 rounded-xl p-4 border-2 border-amber-200 animate-slide-in-right">
                          <div className="flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold text-amber-900 text-sm mb-1">Insights Detected</p>
                              <ul className="text-xs text-amber-800 space-y-1">
                                <li>• Hidden roadside assistance fee found ($120/year)</li>
                                <li>• Option 1 offers better value for your coverage needs</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-6 border-t border-slate-200 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm text-slate-600">3 quotes analyzed</span>
                      </div>
                      <button className="text-sm font-semibold text-cyan-600 hover:text-cyan-700 transition-colors">
                        View Full Report →
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-slate-500 text-sm">
            Demo cycles automatically • Real processing happens in under 3 seconds
          </p>
        </div>
      </div>
    </section>
  );
};

export default LiveDemoSection;
