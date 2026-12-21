import { useCallback, useState } from 'react';
import { FullBookExperience } from './components/FullBookExperience';

export default function App() {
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
    setSpreadIndex(11); // Flip directly to the Back Cover (Contact Us)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-center book-desk-bg text-navy-950">
      <main className="flex-1 flex flex-col justify-center">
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
        />
      </main>
    </div>
  );
}
