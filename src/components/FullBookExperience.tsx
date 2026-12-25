import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react';
import {
  COMPANY_INFO,
  PORTFOLIO_CLIENTS,
  SERVICES,
  type PortfolioClient,
  type ServiceCategory,
  type TabId,
} from '../data/golettiData';
import { BrandLogo, FounderPortrait } from './BrandMark';
import {
  AboutLeftPage,
  AboutRightPage,
  ContactLeftPage,
  ContactRightPage,
  PortfolioLeftPage,
  PortfolioRightPage,
  PrefaceLeftPage,
  ReferencesLeftPage,
  ReferencesRightPage,
  ServiceDetailPage,
  ServicesIndexLeftPage,
  ServicesIndexRightPage,
  STORAGE_KEY,
  TableOfContentsRightPage,
  loadSavedInquiries,
  type SavedInquiry,
} from './BookPages';

export interface SpreadMeta {
  index: number;
  tab: TabId;
  leftHeader: string;
  rightHeader: string;
  title: string;
  shortLabel: string;
}

export const FULL_BOOK_SPREADS: SpreadMeta[] = [
  { index: 0, tab: 'home', leftHeader: '', rightHeader: '', title: 'Front Cover', shortLabel: 'Cover' },
  { index: 1, tab: 'home', leftHeader: 'EXECUTIVE LETTER', rightHeader: 'IN THIS ISSUE', title: 'Contents', shortLabel: 'Home' },
  { index: 2, tab: 'about', leftHeader: 'ABOUT US · PROFILE', rightHeader: 'CAREER & CREDENTIALS', title: 'About Us', shortLabel: 'About' },
  { index: 3, tab: 'services', leftHeader: 'SERVICES · OVERVIEW', rightHeader: 'INTERACTIVE DIRECTORY', title: 'Services', shortLabel: 'Services' },
  { index: 4, tab: 'services', leftHeader: 'FEATURE 01 · ASSURANCE', rightHeader: 'FEATURE 02 · CYBER', title: 'IS & Cyber Audits', shortLabel: '01–02' },
  { index: 5, tab: 'services', leftHeader: 'FEATURE 03 · GOVERNANCE', rightHeader: 'FEATURE 04 · INTERNAL AUDIT', title: 'Governance & IA', shortLabel: '03–04' },
  { index: 6, tab: 'services', leftHeader: 'FEATURE 05 · DELIVERY', rightHeader: 'FEATURE 06 · AI ASSURANCE', title: 'PM & AI Assurance', shortLabel: '05–06' },
  { index: 7, tab: 'services', leftHeader: 'FEATURE 07 · ACADEMY', rightHeader: 'FEATURE 08 · SAP SYSTEMS', title: 'ISACA & SAP', shortLabel: '07–08' },
  { index: 8, tab: 'services', leftHeader: 'FEATURE 09 · FORENSICS', rightHeader: 'FEATURE 10 · ANALYTICS', title: 'Fraud & Analytics', shortLabel: '09–10' },
  { index: 9, tab: 'portfolio', leftHeader: 'PORTFOLIO · CLIENT LEDGER', rightHeader: 'ENGAGEMENT DOSSIER', title: 'Portfolio', shortLabel: 'Portfolio' },
  { index: 10, tab: 'about', leftHeader: 'REFERENCES · AUDIT & ADVISORY', rightHeader: 'ENGINEERING & ACADEMIC', title: 'References', shortLabel: 'References' },
  { index: 11, tab: 'contact', leftHeader: 'BACK COVER', rightHeader: 'CONTACT US', title: 'Back Cover · Contact', shortLabel: 'Contact' },
];

const MAGAZINE_NAV_ITEMS: { label: string; spread: number; tab: TabId }[] = [
  { label: 'Home', spread: 1, tab: 'home' },
  { label: 'About Us', spread: 2, tab: 'about' },
  { label: 'Services', spread: 3, tab: 'services' },
  { label: 'Portfolio', spread: 9, tab: 'portfolio' },
  { label: 'Contact Us', spread: 11, tab: 'contact' },
];

const BOOKMARK_ITEMS: { label: string; spread: number; isActive: (idx: number) => boolean }[] = [
  { label: 'Home', spread: 1, isActive: (idx) => idx === 1 },
  { label: 'About Us', spread: 2, isActive: (idx) => idx === 2 },
  { label: 'Services', spread: 3, isActive: (idx) => idx >= 3 && idx <= 8 },
  { label: 'Portfolio', spread: 9, isActive: (idx) => idx === 9 },
  { label: 'References', spread: 10, isActive: (idx) => idx === 10 },
  { label: 'Back Cover', spread: 11, isActive: (idx) => idx === 11 },
];

interface FullBookExperienceProps {
  spreadIndex: number;
  onChangeSpread: (idx: number) => void;
  highlightedServiceId: string | null;
  onHighlightService: (id: string | null) => void;
  preselectedInquiry?: string;
  onInquireTopic: (topic: string) => void;
  onOpenSheyavali?: () => void;
}

export function FullBookExperience({
  spreadIndex,
  onChangeSpread,
  highlightedServiceId,
  onHighlightService,
  preselectedInquiry,
  onInquireTopic,
  onOpenSheyavali,
}: FullBookExperienceProps) {
  const [flipDirection, setFlipDirection] = useState<'open' | 'next' | 'prev'>('open');
  const [serviceCategory, setServiceCategory] = useState<ServiceCategory>('All');
  const [regionFilter, setRegionFilter] = useState<'All' | 'Namibia' | 'Netherlands' | 'South Africa'>('All');
  const [sectorFilter, setSectorFilter] = useState<
    'All' | 'Banking & Finance' | 'Energy & Resources' | 'Public & Education' | 'Infrastructure & Corporate'
  >('All');
  const [selectedClient, setSelectedClient] = useState<PortfolioClient>(PORTFOLIO_CLIENTS[0]);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(loadSavedInquiries);

  const goToSpread = (target: number, highlightId: string | null = null) => {
    const clamped = Math.max(0, Math.min(FULL_BOOK_SPREADS.length - 1, target));
    if (spreadIndex === 0 && clamped > 0) {
      setFlipDirection('open');
    } else if (clamped > spreadIndex) {
      setFlipDirection('next');
    } else if (clamped < spreadIndex) {
      setFlipDirection('prev');
    }
    onHighlightService(highlightId);
    onChangeSpread(clamped);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement ||
        document.activeElement instanceof HTMLSelectElement
      ) {
        return;
      }
      if (event.key === 'ArrowRight' && spreadIndex < FULL_BOOK_SPREADS.length - 1) {
        goToSpread(spreadIndex + 1);
      } else if (event.key === 'ArrowLeft' && spreadIndex > 0) {
        goToSpread(spreadIndex - 1);
      } else if (event.key === 'Escape' && spreadIndex > 0) {
        goToSpread(0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleSaveInquiry = (record: SavedInquiry) => {
    const next = [record, ...savedInquiries].slice(0, 6);
    setSavedInquiries(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleDeleteInquiry = (reference: string) => {
    const next = savedInquiries.filter((i) => i.reference !== reference);
    setSavedInquiries(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleDownloadInquiry = (inquiry: SavedInquiry) => {
    const content = [
      'GOLETTI INVESTMENTS — CONSULTATION BRIEF',
      `Reference: ${inquiry.reference}`,
      `Prepared: ${inquiry.createdAt}`,
      '',
      `Name: ${inquiry.name}`,
      `Organization: ${inquiry.organization}`,
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.phone}`,
      `Service of Interest: ${inquiry.service}`,
      '',
      'Scope / Notes:',
      inquiry.message,
      '',
      '---',
      `${COMPANY_INFO.legalName} | Reg. No: ${COMPANY_INFO.registrationNo} | Registered: ${COMPANY_INFO.dateRegistered} | ${COMPANY_INFO.registrationStatus}, ${COMPANY_INFO.boStatus}`,
      `Website: ${COMPANY_INFO.domainDisplay}`,
      `Office: ${COMPANY_INFO.phone} | ${COMPANY_INFO.email}`,
      `Address: ${COMPANY_INFO.addressLine1}, ${COMPANY_INFO.addressLine2}`,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Goletti-Brief-${inquiry.reference}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const currentMeta = FULL_BOOK_SPREADS[spreadIndex] ?? FULL_BOOK_SPREADS[0];
  const leftPageNum = String(spreadIndex * 2 - 1).padStart(2, '0');
  const rightPageNum = String(spreadIndex * 2).padStart(2, '0');

  const getServicePair = (pairIdx: number) => ({
    left: SERVICES[pairIdx * 2],
    right: SERVICES[pairIdx * 2 + 1],
  });

  /* ------------------------------------------------------------------ */
  /* SPREAD 0: ICONIC TIME-STYLE MAGAZINE FRONT COVER                    */
  /* ------------------------------------------------------------------ */
  if (spreadIndex === 0) {
    return (
      <div className="w-full min-h-screen px-4 sm:px-8 py-6 sm:py-9 flex flex-col items-center justify-center animate-page-reveal">
        <div className="book-stage w-full flex flex-col items-center">
          {/* Outer Iconic TIME Border in Light Inviting Blue */}
          <div className="relative w-full max-w-[495px] aspect-[3/3.95] magazine-outer-border p-[14px] sm:p-[20px] rounded-[6px]">
            {/* Layered page edges on the right */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-y-2.5 -right-2.5 w-2.5 rounded-r-[3px] border-y border-r border-slate-300/80 book-page-stack-right"
            />

            {/* Tiny Magazine Top Issue Dateline sitting cleanly inside the top border */}
            <div className="absolute top-[3px] sm:top-[5px] inset-x-5 flex items-center justify-between text-[9px] sm:text-[10px] font-semibold tracking-[0.18em] text-navy-950/90 uppercase pointer-events-none">
              <span>EST. 2020 · {COMPANY_INFO.registrationNo}</span>
              <span>{COMPANY_INFO.domainDisplay.replace('www.', '').toUpperCase()}</span>
            </div>

            {/* Inner Magazine Artboard with Gold Hairline */}
            <div className="relative w-full h-full magazine-inner-hairline overflow-hidden bg-navy-950 flex flex-col justify-between">
              {/* Full-bleed Founder Portrait */}
              <div
                onClick={() => goToSpread(1)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    goToSpread(1);
                  }
                }}
                aria-label="Open Goletti Investments magazine"
                className="absolute inset-0 cursor-pointer group"
              >
                <FounderPortrait className="object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
                {/* Measured Top Scrim so monumental masthead pops crisply */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[32%] bg-gradient-to-b from-[#0b2a36]/75 via-[#0b2a36]/30 to-transparent"
                />
                {/* Measured Bottom Scrim so coverlines & integrated tab navigation have strong WCAG contrast */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-[#08242f]/96 via-[#0c3949]/78 to-transparent"
                />
              </div>

              {/* Monumental Centered TIME-Style Masthead */}
              <div className="relative z-10 pt-3 sm:pt-4 px-3 text-center pointer-events-none select-none">
                <p className="magazine-masthead text-[clamp(3.35rem,11.5vw,5.4rem)] text-gold-300 tracking-[0.04em]">
                  GOLETTI
                </p>
                <div className="mt-1 flex items-center justify-center gap-2 text-[9.5px] sm:text-[11px] font-semibold tracking-[0.26em] text-white/95">
                  <span>INVESTMENTS</span>
                  <span aria-hidden="true" className="text-gold-300">·</span>
                  <span>WINDHOEK</span>
                </div>
              </div>

              {/* Subtle Side Magazine Teasers (upper flanks) */}
              <div className="relative z-10 px-4 sm:px-5 flex items-start justify-between pointer-events-none select-none">
                <div className="max-w-[110px] sm:max-w-[130px] text-left">
                  <div className="w-6 h-[2px] bg-gold-400 mb-1.5" />
                  <p className="text-[10px] sm:text-[11px] font-bold text-white leading-tight drop-shadow">
                    IS &amp; AI Assurance
                  </p>
                  <p className="text-[9px] sm:text-[9.5px] text-gold-200 leading-tight mt-0.5 drop-shadow">
                    10 Advisory Chapters
                  </p>
                </div>

                <div className="max-w-[145px] sm:max-w-[190px] flex flex-col items-end text-right">
                  <div className="w-6 h-[2px] bg-gold-400 mb-1.5" />
                  <p className="text-[10px] sm:text-[11px] font-bold text-white leading-tight drop-shadow">
                    {COMPANY_INFO.founderName}
                  </p>
                  <p className="text-[9px] sm:text-[9.5px] text-gold-200 leading-tight mt-0.5 drop-shadow">
                    CISA · IAP
                  </p>
                  <div className="mt-2.5">
                    <BrandLogo variant="dark" size="sm" />
                  </div>
                </div>
              </div>

              {/* Bottom Coverlines + Integrated 5-Tab Navigation directly on Cover */}
              <div className="relative z-10 mt-auto px-4 sm:px-6 pb-4 sm:pb-5 pt-6">
                <p className="text-[10px] sm:text-[10.5px] font-bold tracking-[0.2em] text-gold-300">
                  INSIDE THIS ISSUE
                </p>
                <h1 className="mt-1 font-serif text-[1.5rem] sm:text-[1.95rem] leading-[1.06] font-normal italic text-gold-200">
                  Building Resilient Digital Institutions
                </h1>

                {/* The 5 Navigation Tabs Incorporated Directly as Magazine Coverlines */}
                <nav
                  aria-label="Magazine sections"
                  className="mt-3.5 pt-3 border-t border-gold-300/45 grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-2"
                >
                  {MAGAZINE_NAV_ITEMS.map((item, idx) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => goToSpread(item.spread)}
                      className="group flex items-baseline gap-1.5 text-left cursor-pointer focus-visible:outline-gold-300"
                    >
                      <span className="text-[10px] font-bold text-gold-400 tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-xs sm:text-[12.5px] font-semibold text-white group-hover:text-gold-300 transition-colors underline decoration-transparent group-hover:decoration-gold-300 underline-offset-4 whitespace-nowrap">
                        {item.label}
                      </span>
                    </button>
                  ))}

                  {onOpenSheyavali && (
                    <button
                      type="button"
                      onClick={onOpenSheyavali}
                      className="group flex items-baseline gap-1.5 text-left cursor-pointer focus-visible:outline-gold-300"
                    >
                      <span className="text-[10px] font-bold text-gold-300 tabular-nums shrink-0">
                        06
                      </span>
                      <span className="text-xs sm:text-[12.5px] font-bold text-gold-200 group-hover:text-white transition-colors underline decoration-gold-400/60 group-hover:decoration-white underline-offset-4 whitespace-nowrap">
                        Board Game
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => goToSpread(1)}
                    className="col-span-2 sm:col-span-3 mt-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-gold-400 text-navy-950 text-[11px] font-bold tracking-wide hover:bg-gold-300 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Open Issue</span>
                  </button>
                </nav>
              </div>
            </div>
          </div>

          {onOpenSheyavali && (
            <button
              type="button"
              onClick={onOpenSheyavali}
              className="mt-4 w-full max-w-[495px] p-3.5 rounded-[6px] border-2 border-gold-400 bg-navy-950 text-white hover:bg-navy-900 transition-colors flex items-center justify-between gap-3 text-left cursor-pointer shadow-md group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-md bg-gold-400 text-navy-950 flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[9.5px] font-bold tracking-[0.18em] text-gold-300 uppercase leading-none">
                    Physical Product · For Sale
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] font-semibold text-white truncate">
                    Sheyavali’s Namibian Board Game Collection
                  </p>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-[4px] bg-gold-400 text-navy-950 text-[11px] font-bold whitespace-nowrap shrink-0 group-hover:bg-gold-300 transition-colors">
                Shop &amp; Build ↗
              </span>
            </button>
          )}

          <p className="mt-3.5 text-[11.5px] font-medium text-navy-900/80 text-center">
            Select any coverline above or click the portrait to open · Arrow keys turn pages
          </p>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  /* SPREAD 11: DEDICATED MAGAZINE BACK COVER (CONTACT US)               */
  /* ------------------------------------------------------------------ */
  if (spreadIndex === 11) {
    return (
      <div className="w-full min-h-screen px-4 sm:px-8 py-6 sm:py-9 flex flex-col items-center justify-center animate-book-open">
        {/* Back Cover Magazine Frame matching exact TIME proportions & inviting blue + gold border */}
        <div className="relative w-full max-w-[920px] magazine-outer-border p-[14px] sm:p-[20px] rounded-[6px]">
          <div className="hidden sm:block absolute inset-y-2.5 -left-2.5 w-2.5 rounded-l-[3px] border-y border-l border-slate-300/80 book-page-stack-left" />

          {/* Back Cover Top Strip */}
          <div className="absolute top-[3px] sm:top-[5px] inset-x-5 flex items-center justify-between text-[9px] sm:text-[10px] font-semibold tracking-[0.18em] text-navy-950/90 uppercase pointer-events-none">
            <span>BACK COVER · CONTACT US</span>
            <span>{COMPANY_INFO.domainDisplay.toUpperCase()}</span>
          </div>

          <div className="relative w-full magazine-inner-hairline bg-white overflow-hidden">
            {/* Editorial Top Masthead Bar */}
            <div className="px-6 sm:px-10 pt-7 pb-5 border-b-2 border-navy-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface/65">
              <div className="flex items-center gap-3.5">
                <BrandLogo variant="light" size="md" />
                <div>
                  <p className="text-[10.5px] font-bold tracking-[0.22em] text-gold-700">
                    GOLETTI INVESTMENTS
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-950 leading-none mt-0.5">
                    Book a free consultation today.
                  </h2>
                </div>
              </div>
              <p className="text-xs font-semibold text-navy-800 sm:text-right">
                {COMPANY_INFO.founderName}
                <span className="block font-normal text-slate-600">
                  {COMPANY_INFO.founderCredentials} · Windhoek
                </span>
              </p>
            </div>

            {/* Two-Column Back Cover Contact Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-6 sm:p-8 lg:border-r border-slate-200 bg-surface/35">
                <ContactLeftPage
                  savedInquiries={savedInquiries}
                  onDownload={handleDownloadInquiry}
                  onDelete={handleDeleteInquiry}
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 bg-white">
                <ContactRightPage
                  preselectedService={preselectedInquiry}
                  savedInquiries={savedInquiries}
                  onSaveInquiry={handleSaveInquiry}
                  onDownload={handleDownloadInquiry}
                />
              </div>
            </div>

            {/* Back Cover Quiet Footer Colophon */}
            <div className="px-6 sm:px-10 py-4 bg-navy-900 text-white flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
              <span className="font-semibold tracking-[0.14em] text-gold-200">
                {COMPANY_INFO.domainDisplay.toUpperCase()}
              </span>
              <span className="text-white/90 tabular-nums text-center sm:text-right">
                © {new Date().getFullYear()} {COMPANY_INFO.legalName} · {COMPANY_INFO.registrationNo} · {COMPANY_INFO.boStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Minimal Back-Cover Controls */}
        <div className="mt-5 w-full max-w-[920px] flex flex-wrap items-center justify-between gap-3 no-print">
          <button
            type="button"
            onClick={() => goToSpread(10)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-navy-900/25 bg-white text-navy-950 text-xs font-semibold hover:bg-surface transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-navy-800" />
            <span>Back to References</span>
          </button>

          <nav className="hidden sm:flex items-center gap-4 text-xs font-medium text-navy-900">
            <button type="button" onClick={() => goToSpread(1)} className="hover:text-gold-700 cursor-pointer">
              Contents
            </button>
            <button type="button" onClick={() => goToSpread(2)} className="hover:text-gold-700 cursor-pointer">
              About Us
            </button>
            <button type="button" onClick={() => goToSpread(3)} className="hover:text-gold-700 cursor-pointer">
              Services
            </button>
            <button type="button" onClick={() => goToSpread(9)} className="hover:text-gold-700 cursor-pointer">
              Portfolio
            </button>
            <button type="button" onClick={() => goToSpread(10)} className="hover:text-gold-700 cursor-pointer">
              References
            </button>
            {onOpenSheyavali && (
              <button type="button" onClick={onOpenSheyavali} className="font-bold text-gold-700 hover:text-navy-950 cursor-pointer">
                Board Game
              </button>
            )}
          </nav>

          <button
            type="button"
            onClick={() => goToSpread(0)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-gold-400 text-navy-950 text-xs font-bold hover:bg-gold-300 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Flip to Front Cover</span>
          </button>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  /* SPREADS 1–10: CRISP TIME-STYLE INTERIOR MAGAZINE SPREADS            */
  /* ------------------------------------------------------------------ */
  return (
    <div className="w-full max-w-[1340px] mx-auto px-4 sm:px-8 py-5 sm:py-8 flex flex-col items-center justify-center min-h-screen">
      <div className="w-full relative flex items-stretch justify-center">
        {/* Outer Light-Blue Magazine Binding Edge */}
        <div className="relative w-full max-w-[1180px] rounded-[6px] p-2.5 sm:p-4 magazine-outer-border">
          {/* Paper stacks peeking left and right */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-4 left-1.5 w-2 rounded-l book-page-stack-left"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-4 right-1.5 w-2 rounded-r book-page-stack-right"
          />

          {/* Open Two-Page Spread */}
          <div
            key={`spread-${spreadIndex}`}
            className={`relative grid grid-cols-1 lg:grid-cols-2 rounded-[2px] overflow-hidden bg-white magazine-inner-hairline ${
              flipDirection === 'open'
                ? 'animate-book-open'
                : flipDirection === 'next'
                ? 'animate-flip-next'
                : 'animate-flip-prev'
            }`}
          >
            {/* Center Magazine Spine Crease */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 z-10 bg-gradient-to-r from-navy-950/6 via-navy-950/16 to-navy-950/6"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-px z-20 bg-slate-300"
            />

            {/* LEFT PAGE */}
            <div className="book-paper-left p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[460px] lg:h-[620px] border-b lg:border-b-0 border-slate-200">
              {/* Crisp TIME-style Running Folio Header */}
              <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.18em] text-navy-900 pb-2.5 border-b border-navy-900/20 shrink-0">
                <button
                  type="button"
                  onClick={() => goToSpread(0)}
                  className="font-serif text-[13px] tracking-[0.12em] font-bold text-navy-950 hover:text-gold-700 cursor-pointer"
                >
                  GOLETTI
                </button>
                <span className="text-gold-700">{currentMeta.leftHeader}</span>
              </div>

              <div className="flex-1 py-5 overflow-y-auto book-page-scroll pr-1">
                {spreadIndex === 1 && (
                  <PrefaceLeftPage onJumpSpread={(s) => goToSpread(s)} />
                )}
                {spreadIndex === 2 && <AboutLeftPage />}
                {spreadIndex === 3 && (
                  <ServicesIndexLeftPage
                    activeCategory={serviceCategory}
                    onSelectCategory={setServiceCategory}
                    onJumpIsacaChapter={() => goToSpread(7, 'isaca-prep')}
                  />
                )}
                {spreadIndex >= 4 && spreadIndex <= 8 && (() => {
                  const { left } = getServicePair(spreadIndex - 4);
                  return left ? (
                    <ServiceDetailPage
                      service={left}
                      isHighlighted={highlightedServiceId === left.id}
                      onInquireService={onInquireTopic}
                    />
                  ) : null;
                })()}
                {spreadIndex === 9 && (
                  <PortfolioLeftPage
                    regionFilter={regionFilter}
                    sectorFilter={sectorFilter}
                    onRegionChange={setRegionFilter}
                    onSectorChange={setSectorFilter}
                    selectedClientId={selectedClient.id}
                    onSelectClient={setSelectedClient}
                  />
                )}
                {spreadIndex === 10 && <ReferencesLeftPage />}
              </div>

              <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] text-slate-500 tabular-nums shrink-0">
                <span>{leftPageNum}</span>
                <span>{currentMeta.title.toUpperCase()}</span>
              </div>
            </div>

            {/* RIGHT PAGE */}
            <div className="book-paper-right p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[460px] lg:h-[620px]">
              {/* Crisp Running Folio Header with subtle direct section jump links */}
              <div className="flex items-center justify-between gap-2 text-[10px] font-bold tracking-[0.16em] text-navy-900 pb-2.5 border-b border-navy-900/20 shrink-0">
                <span className="truncate">{currentMeta.rightHeader}</span>
                <div className="flex items-center gap-2.5 text-[10px] font-semibold shrink-0">
                  <button
                    type="button"
                    onClick={() => goToSpread(1)}
                    className="text-slate-500 hover:text-navy-950 cursor-pointer"
                  >
                    Index
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSpread(11)}
                    className="text-gold-700 hover:text-navy-950 cursor-pointer"
                  >
                    Contact
                  </button>
                </div>
              </div>

              <div className="flex-1 py-5 overflow-y-auto book-page-scroll pr-1">
                {spreadIndex === 1 && (
                  <TableOfContentsRightPage
                    onJumpSpread={(s) => goToSpread(s)}
                    onSelectService={(id, s) => goToSpread(s, id)}
                    onOpenSheyavali={onOpenSheyavali}
                  />
                )}
                {spreadIndex === 2 && (
                  <AboutRightPage onJumpReferences={() => goToSpread(10)} />
                )}
                {spreadIndex === 3 && (
                  <ServicesIndexRightPage
                    activeCategory={serviceCategory}
                    onOpenServiceChapter={(id, s) => goToSpread(s, id)}
                  />
                )}
                {spreadIndex >= 4 && spreadIndex <= 8 && (() => {
                  const { right } = getServicePair(spreadIndex - 4);
                  return right ? (
                    <ServiceDetailPage
                      service={right}
                      isHighlighted={highlightedServiceId === right.id}
                      onInquireService={onInquireTopic}
                    />
                  ) : null;
                })()}
                {spreadIndex === 9 && (
                  <PortfolioRightPage
                    client={selectedClient}
                    onInquireSimilar={onInquireTopic}
                  />
                )}
                {spreadIndex === 10 && <ReferencesRightPage />}
              </div>

              <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] text-slate-500 tabular-nums shrink-0">
                <span>{COMPANY_INFO.domainDisplay.toUpperCase()}</span>
                <span>{rightPageNum}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Outer Right-Edge Magazine Bookmark Tabs (xl desktop) */}
        <div
          aria-label="Magazine chapter tabs"
          className="hidden xl:flex flex-col justify-center gap-2 -ml-px z-10 no-print"
        >
          {BOOKMARK_ITEMS.map((t) => {
            const isActive = t.isActive(spreadIndex);
            return (
              <button
                key={t.label}
                type="button"
                onClick={() => goToSpread(t.spread)}
                className={`py-2.5 pl-2.5 pr-3 rounded-r-[4px] text-[10.5px] font-bold tracking-wide text-left border-y border-r transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-gold-400 border-gold-500 text-navy-950 translate-x-1 shadow-md'
                    : 'bg-navy-900 border-gold-300/50 text-white hover:bg-navy-800 hover:translate-x-0.5'
                }`}
              >
                {t.label}
              </button>
            );
          })}
          {onOpenSheyavali && (
            <button
              type="button"
              onClick={onOpenSheyavali}
              className="mt-2 py-2.5 pl-2.5 pr-3 rounded-r-[4px] text-[10.5px] font-bold tracking-wide text-left border-y border-r bg-gold-400 border-gold-500 text-navy-950 hover:bg-gold-300 hover:translate-x-0.5 transition-all cursor-pointer whitespace-nowrap shadow-sm"
            >
              Board Game ↗
            </button>
          )}
        </div>
      </div>

      {/* Bottom Magazine Page-Turn Bar */}
      <div className="mt-5 w-full max-w-[1180px] flex flex-col sm:flex-row items-center justify-between gap-4 no-print">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToSpread(spreadIndex - 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-navy-900/20 bg-white text-navy-950 text-xs font-semibold hover:bg-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-navy-800" />
            <span>{spreadIndex === 1 ? 'Front Cover' : 'Previous'}</span>
          </button>

          <button
            type="button"
            onClick={() => goToSpread(spreadIndex + 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            <span>{spreadIndex === 10 ? 'Back Cover' : 'Next Page'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-gold-300" />
          </button>
        </div>

        {/* Spread indicator dots */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-1.5" aria-label="Jump to spread">
            {FULL_BOOK_SPREADS.slice(1, 11).map((meta) => (
              <button
                key={meta.index}
                type="button"
                onClick={() => goToSpread(meta.index)}
                title={meta.title}
                aria-label={`Turn to ${meta.title}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  meta.index === spreadIndex
                    ? 'w-7 bg-navy-900'
                    : 'w-2 bg-navy-900/25 hover:bg-gold-500'
                }`}
              />
            ))}
          </div>
          <p className="text-[11px] font-medium text-navy-900/80 tabular-nums">
            Pages {leftPageNum}–{rightPageNum} · {currentMeta.title}
          </p>
        </div>

        <button
          type="button"
          onClick={() => goToSpread(0)}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-navy-900 hover:text-gold-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Cover</span>
        </button>
      </div>
    </div>
  );
}
