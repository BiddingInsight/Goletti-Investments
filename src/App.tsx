import { useCallback, useState } from 'react';
import { FullBookExperience } from './components/FullBookExperience';
import { SheyavaliPage } from './components/SheyavaliPage';

export default function App() {
  const [activeView, setActiveView] = useState<'book' | 'sheyavali'>('book');
  const [spreadIndex, setSpreadIndex] = useState<number>(0);
  const [highlightedServiceId, setHighlightedServiceId] = useState<string | null>(
    null
  );
  const [preselectedInquiry, setPreselectedInquiry] = useState<string | undefined>(
    undefined
  );

  const handleInquireTopic = useCallback((topic: string) => {
    setPreselectedInquiry(topic);
    setHighlightedServiceId(null);
    setActiveView('book');
    setSpreadIndex(11); // Flip directly to the Back Cover (Contact Us)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenSheyavali = useCallback(() => {
    setActiveView('sheyavali');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleBackToCover = useCallback(() => {
    setActiveView('book');
    setSpreadIndex(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenContact = useCallback(() => {
    setActiveView('book');
    setSpreadIndex(11);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-center book-desk-bg text-navy-950">
      <main className="flex-1 flex flex-col justify-center">
        {activeView === 'sheyavali' ? (
          <SheyavaliPage
            onBackToCover={handleBackToCover}
            onOpenContact={handleOpenContact}
          />
        ) : (
          <FullBookExperience
            spreadIndex={spreadIndex}
            onChangeSpread={(idx) => {
              setSpreadIndex(idx);
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            highlightedServiceId={highlightedServiceId}
            onHighlightService={setHighlightedServiceId}
            preselectedInquiry={preselectedInquiry}
            onInquireTopic={handleInquireTopic}
            onOpenSheyavali={handleOpenSheyavali}
          />
        )}
      </main>
    </div>
  );
}
