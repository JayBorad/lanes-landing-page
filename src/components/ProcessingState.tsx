import { FileText, CheckCircle2, Loader2 } from 'lucide-react';
import { ProcessingFile } from '../types/quote';
import { useEffect, useState } from 'react';
import Header from './Header';

interface ProcessingStateProps {
  onComplete: () => void;
}

export default function ProcessingState({ onComplete }: ProcessingStateProps) {
  const [files] = useState<ProcessingFile[]>([
    { name: 'maersk_quote_jan2026.pdf', size: 234000, type: 'pdf', progress: 100, status: 'complete' },
    { name: 'msc_quote_scan.pdf', size: 892000, type: 'pdf', progress: 100, status: 'complete' },
    { name: 'cma_cgm_quote.xlsx', size: 156000, type: 'xlsx', progress: 100, status: 'complete' },
  ]);

  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { id: 1, label: 'Analyzing document structure', detail: 'Detecting tables, text blocks, and layout' },
    { id: 2, label: 'Extracting quote data', detail: 'Origin, destination, rates, and surcharges' },
    { id: 3, label: 'Normalizing currencies', detail: 'Converting all amounts to USD' },
    { id: 4, label: 'Scanning for hidden fees', detail: 'Cross-referencing against common charges' },
    { id: 5, label: 'Preparing comparison', detail: 'Building side-by-side analysis' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          setTimeout(() => onComplete(), 800);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [onComplete, steps.length]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header onNavigateHome={() => {}} />

      <main className="flex-1 flex items-center justify-center px-8 py-12">
        <div className="max-w-3xl w-full">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 rounded-full mb-4">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Processing Your Quotes
            </h2>
            <p className="text-slate-600">
              This typically takes 5-10 seconds
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-6">
            <h3 className="font-semibold text-slate-900 mb-4">Uploaded Files</h3>
            <div className="space-y-3">
              {files.map((file, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <FileText className="w-5 h-5 text-slate-600 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{file.name}</p>
                    <p className="text-xs text-slate-500">
                      {(file.size / 1024).toFixed(0)} KB
                    </p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <h3 className="font-semibold text-slate-900 mb-6">Analysis Progress</h3>
            <div className="space-y-4">
              {steps.map((step, index) => {
                const isComplete = index < currentStep;
                const isCurrent = index === currentStep;
                const isPending = index > currentStep;

                return (
                  <div key={step.id} className="flex items-start gap-4">
                    <div className="flex-shrink-0 pt-1">
                      {isComplete && (
                        <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                      )}
                      {isCurrent && (
                        <div className="w-6 h-6 bg-slate-900 rounded-full flex items-center justify-center">
                          <Loader2 className="w-4 h-4 text-white animate-spin" />
                        </div>
                      )}
                      {isPending && (
                        <div className="w-6 h-6 bg-slate-200 rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${isCurrent ? 'text-slate-900' : isComplete ? 'text-slate-700' : 'text-slate-400'}`}>
                        {step.label}
                      </p>
                      <p className={`text-sm ${isCurrent ? 'text-slate-600' : 'text-slate-400'}`}>
                        {step.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
