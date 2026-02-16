import { useState } from 'react';
import { Receipt, DollarSign, Package, TrendingUp, FileText, Building2, Search, Truck, ClipboardCheck } from 'lucide-react';

interface Solution {
  icon: any;
  title: string;
  description: string;
}

interface IndustryData {
  name: string;
  icon: any;
  solutions: Solution[];
  orbitIcons: Array<{ icon: any; orbit: number; position: number }>;
}

const industries: IndustryData[] = [
  {
    name: 'Finance',
    icon: DollarSign,
    solutions: [
      {
        icon: Receipt,
        title: 'Receipt Processing',
        description: 'Automate extraction of transaction data from receipts for improved analysis.',
      },
      {
        icon: FileText,
        title: 'Invoice Management',
        description: 'Streamline invoice processing with automated data extraction and validation.',
      },
      {
        icon: TrendingUp,
        title: 'Financial Report Analysis',
        description: 'Extract and analyze financial data from reports for improved business intelligence.',
      },
    ],
    orbitIcons: [
      { icon: Receipt, orbit: 1, position: 0 },
      { icon: DollarSign, orbit: 1, position: 120 },
      { icon: FileText, orbit: 1, position: 240 },
      { icon: TrendingUp, orbit: 2, position: 45 },
      { icon: Building2, orbit: 2, position: 180 },
      { icon: ClipboardCheck, orbit: 2, position: 315 },
      { icon: Package, orbit: 3, position: 90 },
      { icon: Search, orbit: 3, position: 270 },
    ],
  },
  {
    name: 'Logistics',
    icon: Truck,
    solutions: [
      {
        icon: FileText,
        title: 'Quote Comparison',
        description: 'Extract carrier quotes from any format and compare rates instantly.',
      },
      {
        icon: Package,
        title: 'Shipment Documentation',
        description: 'Automate processing of bills of lading, packing lists, and customs forms.',
      },
      {
        icon: TrendingUp,
        title: 'Cost Analysis',
        description: 'Identify hidden fees and optimize shipping costs across all carriers.',
      },
    ],
    orbitIcons: [
      { icon: Truck, orbit: 1, position: 0 },
      { icon: Package, orbit: 1, position: 120 },
      { icon: FileText, orbit: 1, position: 240 },
      { icon: ClipboardCheck, orbit: 2, position: 45 },
      { icon: DollarSign, orbit: 2, position: 180 },
      { icon: TrendingUp, orbit: 2, position: 315 },
      { icon: Search, orbit: 3, position: 90 },
      { icon: Building2, orbit: 3, position: 270 },
    ],
  },
  {
    name: 'Manufacturing',
    icon: Building2,
    solutions: [
      {
        icon: Package,
        title: 'Inventory Documentation',
        description: 'Streamline inventory management with automated document processing.',
      },
      {
        icon: ClipboardCheck,
        title: 'Quality Control Reports',
        description: 'Extract and analyze quality metrics from inspection documents.',
      },
      {
        icon: TrendingUp,
        title: 'Production Analytics',
        description: 'Convert production reports into actionable insights automatically.',
      },
    ],
    orbitIcons: [
      { icon: Building2, orbit: 1, position: 0 },
      { icon: Package, orbit: 1, position: 120 },
      { icon: ClipboardCheck, orbit: 1, position: 240 },
      { icon: TrendingUp, orbit: 2, position: 45 },
      { icon: FileText, orbit: 2, position: 180 },
      { icon: Search, orbit: 2, position: 315 },
      { icon: DollarSign, orbit: 3, position: 90 },
      { icon: Truck, orbit: 3, position: 270 },
    ],
  },
  {
    name: 'Retail',
    icon: Package,
    solutions: [
      {
        icon: Receipt,
        title: 'Receipt Processing',
        description: 'Automate extraction of transaction data from receipts for improved analysis.',
      },
      {
        icon: Package,
        title: 'Inventory Documentation',
        description: 'Streamline inventory management with automated document processing.',
      },
      {
        icon: TrendingUp,
        title: 'Sales Report Analysis',
        description: 'Extract and analyze sales data from reports for improved business intelligence.',
      },
    ],
    orbitIcons: [
      { icon: Package, orbit: 1, position: 0 },
      { icon: Receipt, orbit: 1, position: 120 },
      { icon: TrendingUp, orbit: 1, position: 240 },
      { icon: Building2, orbit: 2, position: 45 },
      { icon: DollarSign, orbit: 2, position: 180 },
      { icon: FileText, orbit: 2, position: 315 },
      { icon: ClipboardCheck, orbit: 3, position: 90 },
      { icon: Search, orbit: 3, position: 270 },
    ],
  },
];

const OrbitingIcon = ({ icon: Icon, orbit, position }: { icon: any; orbit: number; position: number }) => {
  const radius = orbit === 1 ? 120 : orbit === 2 ? 200 : 280;
  const animationDuration = orbit === 1 ? '20s' : orbit === 2 ? '30s' : '40s';

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{
        animation: `orbit ${animationDuration} linear infinite`,
        animationDelay: `${-position * (parseInt(animationDuration) / 360)}s`,
      }}
    >
      <div
        className="absolute"
        style={{
          left: `${radius}px`,
          transform: 'translateX(-50%) translateY(-50%)',
        }}
      >
        <div
          className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center shadow-lg border-2 border-white"
          style={{
            animation: `reverseOrbit ${animationDuration} linear infinite`,
            animationDelay: `${-position * (parseInt(animationDuration) / 360)}s`,
          }}
        >
          <Icon className="w-6 h-6 text-cyan-600" />
        </div>
      </div>
    </div>
  );
};

export default function IndustrySolutions() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Industry Solutions with Lanes
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            Tailored document extraction solutions for your industry
          </p>
        </div>

        <div className="flex justify-center mb-16">
          <div className="inline-flex bg-slate-100 rounded-xl p-1.5 gap-2">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <button
                  key={industry.name}
                  onClick={() => setActiveTab(index)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                    activeTab === index
                      ? 'bg-white text-slate-900 shadow-md'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{industry.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[600px] hidden lg:block">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[240px] h-[240px] rounded-full border-2 border-dashed border-cyan-200"></div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[400px] h-[400px] rounded-full border-2 border-dashed border-cyan-200"></div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[560px] h-[560px] rounded-full border-2 border-dashed border-cyan-200"></div>
            </div>

            {industries[activeTab].orbitIcons.map((iconData, index) => (
              <OrbitingIcon
                key={index}
                icon={iconData.icon}
                orbit={iconData.orbit}
                position={iconData.position}
              />
            ))}
          </div>

          <div className="space-y-6">
            {industries[activeTab].solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <div
                  key={`${activeTab}-${index}`}
                  className="flex items-start gap-4 p-6 bg-slate-50 rounded-xl border-2 border-transparent hover:border-cyan-200 hover:shadow-lg transition-all animate-slide-in-right"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{solution.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{solution.description}</p>
                  </div>
                </div>
              );
            })}

            <button className="text-cyan-600 font-semibold hover:text-cyan-700 transition-colors flex items-center gap-2 mt-8">
              Explore {industries[activeTab].name} Solutions
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
