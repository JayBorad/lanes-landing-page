import { useState } from 'react';
import { ArrowLeft, Grid3x3, Table, Home } from 'lucide-react';
import { Quote } from '../types/quote';
import QuoteCard from './QuoteCard';
import ComparisonTable from './ComparisonTable';
import ActionPanel from './ActionPanel';
import Header from './Header';
import Footer from './Footer';
import { Button } from './ui/Button';

interface ComparisonDashboardProps {
  quotes: Quote[];
  onBack: () => void;
  onBackToHome: () => void;
}

export default function ComparisonDashboard({ quotes, onBack, onBackToHome }: ComparisonDashboardProps) {
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header onNavigateHome={onBackToHome} />

      <div className="bg-slate-50 border-b border-slate-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={onBack}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Quote Comparison</h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
                <button
                  onClick={() => setViewMode('cards')}
                  className={`px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'cards'
                      ? 'bg-cyan-50 text-cyan-900 border border-cyan-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Grid3x3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'table'
                      ? 'bg-cyan-50 text-cyan-900 border border-cyan-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Table className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="text-slate-600">Route:</span>
              <span className="font-medium text-slate-900">Shanghai → Los Angeles</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-600">Volume:</span>
              <span className="font-medium text-slate-900">33.2 CBM</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-600">Weight:</span>
              <span className="font-medium text-slate-900">18,500 KG</span>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {viewMode === 'cards' ? (
                <div className="space-y-6">
                  {quotes.map((quote) => (
                    <div
                      key={quote.id}
                      onClick={() => setSelectedQuote(quote)}
                      className="cursor-pointer transition-transform hover:scale-[1.01]"
                    >
                      <QuoteCard quote={quote} />
                    </div>
                  ))}
                </div>
              ) : (
                <ComparisonTable quotes={quotes} />
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-36">
                <ActionPanel
                  selectedQuote={selectedQuote}
                  onSelectQuote={setSelectedQuote}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
