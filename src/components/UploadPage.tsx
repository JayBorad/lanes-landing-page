import { Upload, FileText, Image, FileSpreadsheet } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import AnimatedBackground from './AnimatedBackground';
import Header from './Header';
import Footer from './Footer';

interface UploadPageProps {
  onUpload: () => void;
  onBackToHome: () => void;
}

export default function UploadPage({ onUpload, onBackToHome }: UploadPageProps) {
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    onUpload();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-white flex flex-col relative overflow-hidden">
      <AnimatedBackground />
      <Header onNavigateHome={onBackToHome} />

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3 tracking-tight">
              Compare Carrier Quotes in Seconds
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Upload multiple quotes in any format. We'll extract, normalize, and compare them instantly.
            </p>
          </div>

          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="bg-white rounded-2xl border-2 border-dashed border-cyan-200 hover:border-cyan-300 hover:shadow-xl transition-all cursor-pointer"
          >
            <div className="px-6 sm:px-12 py-12 sm:py-16 text-center">
              <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 bg-cyan-50 rounded-full flex items-center justify-center animate-bounce-slow">
                  <Upload className="w-10 h-10 text-cyan-600" />
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">
                Drop your carrier quotes here
              </h3>
              <p className="text-slate-600 mb-6 text-sm sm:text-base">
                or click to browse from your computer
              </p>

              <Button size="lg" onClick={onUpload}>
                Select Files
              </Button>

              <div className="mt-8 pt-8 border-t border-slate-200">
                <p className="text-sm text-slate-500 mb-4">Supported formats:</p>
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                  <div className="flex items-center gap-2 text-slate-600">
                    <FileText className="w-5 h-5 text-cyan-600" />
                    <span className="text-sm font-medium">PDF</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Image className="w-5 h-5 text-cyan-600" />
                    <span className="text-sm font-medium">Images</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <FileSpreadsheet className="w-5 h-5 text-cyan-600" />
                    <span className="text-sm font-medium">Excel</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Card className="p-6 border-2 hover:border-cyan-200 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-cyan-600" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Multi-Format Support</h4>
              <p className="text-sm text-slate-600">
                Handle PDFs, scanned documents, Excel files, and even screenshots
              </p>
            </Card>

            <Card className="p-6 border-2 hover:border-cyan-200 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Hidden Fee Detection</h4>
              <p className="text-sm text-slate-600">
                Automatically flags missing charges and suspicious pricing
              </p>
            </Card>

            <Card className="p-6 border-2 hover:border-cyan-200 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">💱</span>
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Auto-Normalization</h4>
              <p className="text-sm text-slate-600">
                Converts all currencies and units for accurate comparisons
              </p>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
