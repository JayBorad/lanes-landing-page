import { useState, useEffect } from 'react';
import HeroPage from './components/HeroPage';
import UploadPage from './components/UploadPage';
import ProcessingState from './components/ProcessingState';
import ComparisonDashboard from './components/ComparisonDashboard';
import { mockQuotes } from './data/mockQuotes';

type AppState = 'hero' | 'upload' | 'processing' | 'comparison';

function App() {
  const [appState, setAppState] = useState<AppState>('hero');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [appState]);

  const handleGetStarted = () => {
    setAppState('upload');
  };

  const handleUpload = () => {
    setAppState('processing');
  };

  const handleProcessingComplete = () => {
    setAppState('comparison');
  };

  const handleBack = () => {
    setAppState('upload');
  };

  const handleBackToHome = () => {
    setAppState('hero');
  };

  return (
    <>
      {appState === 'hero' && <HeroPage onGetStarted={handleGetStarted} />}
      {appState === 'upload' && <UploadPage onUpload={handleUpload} onBackToHome={handleBackToHome} />}
      {appState === 'processing' && <ProcessingState onComplete={handleProcessingComplete} />}
      {appState === 'comparison' && <ComparisonDashboard quotes={mockQuotes} onBack={handleBack} onBackToHome={handleBackToHome} />}
    </>
  );
}

export default App;
