import { Quote } from '../types/quote';
import { Check, X, AlertTriangle } from 'lucide-react';

interface ComparisonTableProps {
  quotes: Quote[];
}

export default function ComparisonTable({ quotes }: ComparisonTableProps) {
  const allSurchargeTypes = Array.from(
    new Set(quotes.flatMap(q => q.surcharges.map(s => s.name)))
  );

  const getSurchargeAmount = (quote: Quote, surchargeName: string): number | null => {
    const surcharge = quote.surcharges.find(s => s.name === surchargeName);
    return surcharge ? surcharge.amount : null;
  };

  const getLowestCost = () => Math.min(...quotes.map(q => q.totalCost));

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 sticky left-0 bg-slate-50">
                Item
              </th>
              {quotes.map((quote) => (
                <th key={quote.id} className="px-6 py-4 text-left min-w-[200px]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="font-bold text-slate-700">{quote.logo}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{quote.carrier}</p>
                      <p className="text-xs text-slate-500 font-normal">{quote.transitDays} days</p>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr className="hover:bg-slate-50">
              <td className="px-6 py-4 text-sm font-medium text-slate-900 sticky left-0 bg-white">
                Base Rate
              </td>
              {quotes.map((quote) => (
                <td key={quote.id} className="px-6 py-4 text-sm text-slate-900">
                  ${quote.baseRate.toLocaleString()}
                </td>
              ))}
            </tr>

            {allSurchargeTypes.map((surchargeName, index) => (
              <tr key={index} className="hover:bg-slate-50">
                <td className="px-6 py-4 text-sm text-slate-700 sticky left-0 bg-white">
                  {surchargeName}
                </td>
                {quotes.map((quote) => {
                  const amount = getSurchargeAmount(quote, surchargeName);
                  return (
                    <td key={quote.id} className="px-6 py-4 text-sm">
                      {amount !== null ? (
                        <span className="text-slate-900">${amount.toLocaleString()}</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <X className="w-4 h-4 text-slate-400" />
                          <span className="text-slate-400">Not included</span>
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}

            <tr className="bg-slate-50 font-semibold">
              <td className="px-6 py-4 text-sm text-slate-900 sticky left-0 bg-slate-50">
                Total Cost
              </td>
              {quotes.map((quote) => {
                const isLowest = quote.totalCost === getLowestCost();
                return (
                  <td key={quote.id} className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`text-lg ${isLowest ? 'text-emerald-600' : 'text-slate-900'}`}>
                        ${quote.totalCost.toLocaleString()}
                      </span>
                      {isLowest && (
                        <Check className="w-5 h-5 text-emerald-600" />
                      )}
                    </div>
                  </td>
                );
              })}
            </tr>

            <tr className="hover:bg-slate-50">
              <td className="px-6 py-4 text-sm font-medium text-slate-900 sticky left-0 bg-white">
                Warnings
              </td>
              {quotes.map((quote) => (
                <td key={quote.id} className="px-6 py-4">
                  {quote.warnings && quote.warnings.length > 0 ? (
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-amber-700">
                        {quote.warnings.length} warning{quote.warnings.length > 1 ? 's' : ''}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-sm text-emerald-700">All clear</span>
                    </div>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
