import { useState } from 'react';
import { FileText, Zap, BarChart3, Shield, Layers } from 'lucide-react';
import { Card } from './ui/Card';

const features = [
  {
    icon: FileText,
    iconBg: 'bg-cyan-100',
    iconColor: 'text-cyan-600',
    title: 'Multi-Format Support',
    description: 'Extract data from PDFs, Excel, scanned images, and more. Our AI handles any format with precision.',
  },
  {
    icon: Zap,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    title: 'Hidden Fee Detection',
    description: 'Automatically flags missing terminal handling charges, fuel surcharges, and other fees carriers might forget to mention.',
  },
  {
    icon: BarChart3,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    title: 'Smart Normalization',
    description: 'Converts all currencies to USD, standardizes units to CBM/KG for true apples-to-apples comparison.',
  },
  {
    icon: Shield,
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
    title: 'Secure & Private',
    description: 'Bank-level encryption, SOC 2 compliant infrastructure. Your quotes stay private and secure.',
  },
  {
    icon: Layers,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    title: 'Bulk Processing',
    description: 'Upload up to 10 quotes at once and get your comparison dashboard in under 10 seconds.',
  },
];

const AnimatedArrow = ({
  isLeft,
  isActive,
  startY,
  endY
}: {
  isLeft: boolean;
  isActive: boolean;
  startY: number;
  endY: number;
}) => {
  const startX = isLeft ? 150 : 400;
  const endX = isLeft ? 400 : 150;
  const distance = Math.abs(endY - startY);
  const midY = startY + distance / 2;
  const waveAmplitude = 40;

  const firstCurveY = startY + distance * 0.33;
  const secondCurveY = startY + distance * 0.67;

  const firstControlX = isLeft ? startX + waveAmplitude : startX - waveAmplitude;
  const secondControlX = isLeft ? startX + waveAmplitude : startX - waveAmplitude;

  const controlOffset = 120; // stronger curve
const flattenOffset = 40;  // smooth middle

const control1X = isLeft 
  ? startX + controlOffset 
  : startX - controlOffset;

const control2X = isLeft 
  ? endX - flattenOffset 
  : endX + flattenOffset;

const path = `
  M ${startX} ${startY}
  C ${control1X} ${startY + distance * 0.25},
    ${control1X} ${startY + distance * 0.25},
    ${startX + (isLeft ? 90 : -90)} ${midY}
  S ${control2X} ${startY + distance * 0.75},
    ${endX} ${endY}
`;

  const pathLength = 400;

  return (
    <svg
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    >
      <defs>
        <marker
          id={`arrowhead-${startY}-${isLeft}`}
          markerWidth="8"
          markerHeight="8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <polygon points="0 0, 8 4, 0 8" fill="#94a3b8" />
        </marker>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <path
        d={path}
        stroke="#cbd5e1"
        strokeWidth="2"
        strokeDasharray="6,6"
        fill="none"
        markerEnd={`url(#arrowhead-${startY}-${isLeft})`}
      />

      {isActive && (
        <>
          <circle
            r="6"
            fill="#06b6d4"
            filter="url(#glow)"
          >
            <animateMotion
              dur="2s"
              repeatCount="indefinite"
              path={path}
            />
          </circle>

          <circle
            r="12"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="2"
            opacity="0"
          >
            <animateMotion
              dur="2s"
              repeatCount="indefinite"
              path={path}
            />
            <animate
              attributeName="opacity"
              values="0;0;0;0;0;0;0;0;0;0.8;0"
              dur="2s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="r"
              values="6;6;6;6;6;6;6;6;6;20;6"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>

          <circle
            r="12"
            fill="#06b6d4"
            opacity="0"
          >
            <animateMotion
              dur="2s"
              repeatCount="indefinite"
              path={path}
            />
            <animate
              attributeName="opacity"
              values="0;0;0;0;0;0;0;0;0;0.4;0"
              dur="2s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="r"
              values="6;6;6;6;6;6;6;6;6;24;6"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
        </>
      )}
    </svg>
  );
};

const FloatingIcon = ({
  Icon,
  bgColor,
  iconColor,
  position,
  isLeft,
  isHovered
}: {
  Icon: any;
  bgColor: string;
  iconColor: string;
  position: { top: string };
  isLeft: boolean;
  isHovered: boolean;
}) => {
  return (
    <div
      className={`absolute ${isLeft ? 'left-12' : 'right-12'} w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl border-2 border-white transition-all duration-300 ${
        isHovered ? 'scale-110 shadow-2xl' : ''
      }`}
      style={{ top: position.top, zIndex: 2 }}
    >
      <div className={`w-full h-full ${bgColor} rounded-2xl flex items-center justify-center transition-all duration-300 ${
        isHovered ? 'scale-110' : ''
      }`}>
        <Icon className={`w-10 h-10 ${iconColor}`} />
      </div>
    </div>
  );
};

export default function WhyChooseSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-20 lg:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Why Choose Lanes?
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            Built for logistics professionals who demand accuracy, speed, and transparency
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="relative hidden lg:block" style={{ minHeight: '700px' }}>
            {features.map((feature, index) => {
              const isLeft = index % 2 === 0;
              const topPercentage = index * 22;
              return (
                <FloatingIcon
                  key={index}
                  Icon={feature.icon}
                  bgColor={feature.iconBg}
                  iconColor={feature.iconColor}
                  position={{ top: `${topPercentage}%` }}
                  isLeft={isLeft}
                  isHovered={hoveredIndex === index}
                />
              );
            })}

            {features.slice(1).map((_, index) => {
              const currentIndex = index + 1;
              const prevIndex = index;
              const isPrevLeft = prevIndex % 2 === 0;
              const startY = prevIndex * 22 * 7 + 40;
              const endY = currentIndex * 22 * 7 + 40;

              return (
                <AnimatedArrow
                  key={`arrow-${index}`}
                  isLeft={isPrevLeft}
                  isActive={hoveredIndex === currentIndex}
                  startY={startY}
                  endY={endY}
                />
              );
            })}
          </div>

          <div className="space-y-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="p-6 lg:p-8 border-2 hover:border-cyan-200 hover:shadow-2xl hover:scale-105 transition-all duration-300 group cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${feature.iconBg} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform lg:hidden`}>
                      <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
