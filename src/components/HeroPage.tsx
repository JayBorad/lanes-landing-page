import { ArrowRight, CheckCircle2, FileText, Table, Image as ImageIcon } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import Header from './Header';
import Footer from './Footer';
import WhyChooseSection from './WhyChooseSection';
import IndustrySolutions from './IndustrySolutions';
import LiveDemoSection from './LiveDemoSection';

interface HeroPageProps {
  onGetStarted: () => void;
}

const AnimatedPDF = ({ position, delay, side }: { position: string; delay: string; side: 'left' | 'right' }) => {
  return (
    <div
      className={`absolute ${side === 'left' ? 'left-8 lg:left-16 animate-slide-left' : 'right-8 lg:right-16 animate-slide-right'} z-0`}
      style={{ top: position, animationDelay: delay }}
    >
      <div className="relative w-44 h-56 bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-xl shadow-2xl p-6 border border-cyan-200">
        <div className="absolute top-3 left-3 text-xs font-bold text-cyan-900 bg-white px-2 py-1 rounded">PDF</div>
        <div className="mt-12 space-y-3">
          <div className="h-2 bg-cyan-300 rounded animate-write-line-loop"></div>
          <div className="h-2 bg-cyan-300 rounded animate-write-line-loop" style={{ animationDelay: '0.3s' }}></div>
          <div className="h-2 bg-cyan-300 rounded animate-write-line-loop" style={{ animationDelay: '0.6s' }}></div>
          <div className="h-2 bg-cyan-300 rounded w-3/4 animate-write-line-loop" style={{ animationDelay: '0.9s' }}></div>
          <div className="h-2 bg-cyan-200 rounded animate-write-line-loop" style={{ animationDelay: '1.2s' }}></div>
          <div className="h-2 bg-cyan-200 rounded w-2/3 animate-write-line-loop" style={{ animationDelay: '1.5s' }}></div>
        </div>
        <div className="absolute -top-3 -right-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl border-2 border-cyan-200">
          <FileText className="w-6 h-6 text-cyan-600" />
        </div>
      </div>
    </div>
  );
};

const AnimatedExcel = ({ position, delay, side }: { position: string; delay: string; side: 'left' | 'right' }) => {
  return (
    <div
      className={`absolute ${side === 'left' ? 'left-8 lg:left-16 animate-slide-left' : 'right-8 lg:right-16 animate-slide-right'} z-0`}
      style={{ top: position, animationDelay: delay }}
    >
      <div className="relative w-32 h-40 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl shadow-2xl p-4 border border-emerald-200">
        <div className="absolute top-2 left-2 text-xs font-bold text-emerald-900 bg-white px-2 py-0.5 rounded">XLSX</div>
        <div className="mt-8 grid grid-cols-3 gap-1">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="h-2.5 bg-emerald-300 rounded animate-fill-cell-loop"
              style={{ animationDelay: `${i * 0.1}s` }}
            ></div>
          ))}
        </div>
        <div className="absolute -top-2 -right-2 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-xl border-2 border-emerald-200">
          <Table className="w-4 h-4 text-emerald-600" />
        </div>
      </div>
    </div>
  );
};

const AnimatedImage = ({ position, delay, side }: { position: string; delay: string; side: 'left' | 'right' }) => {
  return (
    <div
      className={`absolute z-10 ${side === 'left' ? 'left-8 lg:left-16 animate-slide-left' : 'right-8 lg:right-16 animate-slide-right'} z-0`}
      style={{ top: position, animationDelay: delay }}
    >
      <div className="relative w-40 h-52 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-2xl p-4 border border-blue-200">
        <div className="absolute top-3 left-3 text-xs font-bold text-blue-900 bg-white px-2 py-1 rounded z-10">JPG</div>
        <div className="mt-10 h-36 bg-gradient-to-br from-blue-200 to-blue-300 rounded-lg overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-300 to-blue-400 animate-load-image-loop" style={{ transformOrigin: 'top' }}></div>
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-5 left-5 w-10 h-10 bg-white rounded-full"></div>
            <div className="absolute bottom-5 left-5 right-5 h-2.5 bg-white rounded"></div>
            <div className="absolute bottom-8 left-5 right-5 h-2.5 bg-white rounded"></div>
          </div>
        </div>
        <div className="absolute -top-3 -right-3 w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-xl border-2 border-blue-200">
          <ImageIcon className="w-5 h-5 text-blue-600" />
        </div>
      </div>
    </div>
  );
};

const features = [
  { icon: '📊', title: 'Multi-Format Support', description: 'Handle PDFs, Excel, and scanned documents' },
  { icon: '��', title: 'Hidden Fee Detection', description: 'Automatically flag missing charges' },
  { icon: '💱', title: 'Smart Normalization', description: 'Convert all currencies and units' },
  { icon: '⚡', title: 'Real-Time Processing', description: 'Get results in under 10 seconds' },
  { icon: '🎯', title: '98% Accuracy', description: 'Advanced AI extraction technology' },
  { icon: '🔒', title: 'Enterprise Security', description: 'Bank-level encryption' },
];

export default function HeroPage({ onGetStarted }: HeroPageProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col relative overflow-hidden">
      <Header onNavigateHome={() => {}} />

      <main className="relative z-10 flex-1">
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-32">

          <div className="absolute inset-0 overflow-visible pointer-events-none hidden lg:block">
            <AnimatedPDF position="45%" delay="0s" side="left" />
            <AnimatedExcel position="10%" delay="2s" side="right" />
            <AnimatedImage position="75%" delay="4s" side="right" />
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6 animate-fade-up">
              Extract the Full Potential of your{' '}
              <span className="text-cyan-600">Carrier Quotes</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto animate-fade-up-delay">
              Lanes turns PDFs, Images, and Excel files into structured comparison data for instant procurement decisions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-up-delay">
              <Button size="lg" onClick={onGetStarted} className="group text-base">
                Get Started for free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="text-base">
                Get in Touch
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900 mb-1">10x</div>
                <div className="text-sm text-slate-600">Faster Analysis</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900 mb-1">98%</div>
                <div className="text-sm text-slate-600">Accuracy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900 mb-1">$50K</div>
                <div className="text-sm text-slate-600">Avg. Savings</div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-white border-y border-slate-100 relative">
          <div className='absolute top-0 left-0 bg-gradient-to-r from-white to-transparent z-10 w-20 h-full'/>
          <div className='absolute top-0 right-0 bg-gradient-to-l from-white to-transparent z-10 w-20 h-full'/>
          <div>
            <h3 className="text-center text-sm font-semibold text-slate-600 mb-8">What sets us apart</h3>

            <div className="relative overflow-hidden">
              <div className="flex animate-scroll">
                {[...features, ...features].map((feature, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-80 mx-3"
                  >
                    <Card className="p-6 border-2 hover:border-cyan-200 hover:shadow-xl transition-all h-full">
                      <div className="text-4xl mb-4">{feature.icon}</div>
                      <h4 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h4>
                      <p className="text-sm text-slate-600">{feature.description}</p>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <WhyChooseSection />

        <LiveDemoSection />

        <IndustrySolutions />

        <section id="how-it-works" className="py-20 lg:py-32 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                How It Works
              </h2>
              <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
                Three simple steps to transform chaos into clarity
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  1
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Upload Your Quotes</h3>
                <p className="text-slate-600">
                  Drag and drop PDFs, Excel files, or scanned documents. Any format, any quality—we'll handle it.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  2
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">AI Extracts & Normalizes</h3>
                <p className="text-slate-600">
                  Our AI scans for rates, surcharges, routes, and transit times. Then converts everything to standard units.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  3
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Compare & Decide</h3>
                <p className="text-slate-600">
                  Get an instant dashboard showing the cheapest, fastest options—with hidden fees flagged automatically.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-white py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                Simple, Transparent Pricing
              </h2>
              <p className="text-lg sm:text-xl text-slate-600">
                No hidden fees, no surprises
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <Card className="p-8 border-2 hover:shadow-xl transition-all">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Free</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-slate-900">$0</span>
                  <span className="text-slate-600">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Up to 10 quotes/month</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">All file formats</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Basic comparison</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full">Get Started</Button>
              </Card>

              <Card className="p-8 border-4 border-cyan-200 shadow-xl relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cyan-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Professional</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-slate-900">$99</span>
                  <span className="text-slate-600">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Unlimited quotes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Hidden fee detection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Export to Excel/CSV</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Email support</span>
                  </li>
                </ul>
                <Button className="w-full" onClick={onGetStarted}>Start Free Trial</Button>
              </Card>

              <Card className="p-8 border-2 hover:shadow-xl transition-all">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Enterprise</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-slate-900">Custom</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Everything in Pro</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">API access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Custom integrations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Dedicated support</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full">Contact Sales</Button>
              </Card>
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 lg:py-32 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Ready to Save 10+ Hours Per Week?
            </h2>
            <p className="text-lg sm:text-xl text-slate-600 mb-8">
              Join hundreds of logistics professionals who've eliminated manual quote comparison
            </p>
            <Button size="lg" onClick={onGetStarted} className="text-base">
              Get Started Free - No Credit Card Required
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
