import { Mail, Check, Download, BarChart3 } from 'lucide-react';
import { Quote } from '../types/quote';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

interface ActionPanelProps {
  selectedQuote: Quote | null;
  onSelectQuote: (quote: Quote) => void;
}

export default function ActionPanel({ selectedQuote, onSelectQuote }: ActionPanelProps) {
  const handleGenerateEmail = () => {
    console.log('Generate email for quote:', selectedQuote?.id);
  };

  const handleAcceptQuote = () => {
    console.log('Accept quote:', selectedQuote?.id);
  };

  const handleExport = () => {
    console.log('Export comparison');
  };

  return (
    <Card className="p-6 border-2">
      <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
        <BarChart3 className="w-5 h-5" />
        Quick Actions
      </h3>

      {selectedQuote ? (
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600 mb-1">Selected Quote</p>
            <p className="font-semibold text-slate-900">{selectedQuote.carrier}</p>
            <p className="text-2xl font-bold text-slate-900 mt-2">
              ${selectedQuote.totalCost.toLocaleString()}
            </p>
          </div>

          <Button className="w-full" onClick={handleAcceptQuote}>
            <Check className="w-5 h-5" />
            Accept This Quote
          </Button>

          <Button className="w-full" variant="outline" onClick={handleGenerateEmail}>
            <Mail className="w-5 h-5" />
            Generate Email
          </Button>
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-slate-500 text-sm mb-4">Select a quote to perform actions</p>
          <div className="space-y-2">
            <Button className="w-full" variant="outline" onClick={handleExport}>
              <Download className="w-5 h-5" />
              Export Comparison
            </Button>
          </div>
        </div>
      )}

      <div className="mt-6 pt-6 border-t border-slate-200">
        <h4 className="text-sm font-medium text-slate-900 mb-3">Analysis Summary</h4>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Best Price</span>
            <span className="font-medium text-emerald-600">$3,350</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Fastest Transit</span>
            <span className="font-medium text-sky-600">12 days</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Quotes Analyzed</span>
            <span className="font-medium text-slate-900">3</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Warnings Detected</span>
            <span className="font-medium text-amber-600">2</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
