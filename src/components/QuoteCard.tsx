import { AlertTriangle, Clock, TrendingDown } from 'lucide-react';
import { Quote } from '../types/quote';

interface QuoteCardProps {
  quote: Quote;
}

export default function QuoteCard({ quote }: QuoteCardProps) {
  const isCheapest = quote.tags?.includes('cheapest');
  const isFastest = quote.tags?.includes('fastest');
  const hasWarnings = quote.warnings && quote.warnings.length > 0;

  return (
    <div className={`bg-white rounded-xl border-2 transition-all ${
      isCheapest ? 'border-emerald-500' : hasWarnings ? 'border-amber-400' : 'border-slate-200'
    }`}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
              <span className="font-bold text-slate-700 text-lg">{quote.logo}</span>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-lg">{quote.carrier}</h3>
              <p className="text-sm text-slate-500">{quote.uploadedFile}</p>
            </div>
          </div>

          {(isCheapest || isFastest) && (
            <div className="flex gap-2">
              {isCheapest && (
                <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium flex items-center gap-1">
                  <TrendingDown className="w-3 h-3" />
                  Cheapest
                </div>
              )}
              {isFastest && (
                <div className="px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-xs font-medium flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Fastest
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-slate-200">
          <div>
            <p className="text-xs text-slate-500 mb-1">Origin</p>
            <p className="text-sm font-medium text-slate-900">{quote.origin}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1">Destination</p>
            <p className="text-sm font-medium text-slate-900">{quote.destination}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1">Transit Time</p>
            <p className="text-sm font-medium text-slate-900">{quote.transitDays} days</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1">Volume</p>
            <p className="text-sm font-medium text-slate-900">{quote.volume} {quote.volumeUnit}</p>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Base Rate</span>
            <span className="font-medium text-slate-900">${quote.baseRate.toLocaleString()}</span>
          </div>
          {quote.surcharges.map((surcharge, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span className="text-slate-600">{surcharge.name}</span>
              <span className="text-slate-700">${surcharge.amount.toLocaleString()}</span>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t-2 border-slate-200">
          <div className="flex justify-between items-baseline">
            <span className="text-slate-600 font-medium">Total Cost</span>
            <div className="text-right">
              <span className="text-2xl font-bold text-slate-900">
                ${quote.totalCost.toLocaleString()}
              </span>
              <span className="text-slate-500 text-sm ml-1">{quote.currency}</span>
            </div>
          </div>
        </div>

        {hasWarnings && (
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-amber-900 mb-1">Warning</p>
                {quote.warnings?.map((warning, index) => (
                  <p key={index} className="text-sm text-amber-700">{warning}</p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
