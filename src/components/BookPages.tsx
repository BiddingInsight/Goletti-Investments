import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Printer,
  Trash2,
} from 'lucide-react';
import {
  AUDIT_FRAMEWORKS_GROUPS,
  CAREER_TIMELINE,
  CERTIFICATION_TRACKS,
  COMPANY_INFO,
  CREDENTIALS_LIST,
  EDUCATION,
  INTERESTS,
  MAGAZINE_IMAGES,
  MEMBERSHIPS_LIST,
  PORTFOLIO_CLIENTS,
  REFEREES,
  REFERENCE_LETTERS,
  SERVICE_VISUALS,
  SERVICES,
  TECHNOLOGY_PLATFORMS,
  type CertificationTrack,
  type PortfolioClient,
  type ReferenceLetter,
  type ServiceCategory,
  type ServiceItem,
} from '../data/golettiData';
import { BrandLogo, FounderPortrait } from './BrandMark';
import { CertificationEmblems } from './CertificationEmblems';
import {
  AssuranceArchitectureDiagram,
  CareerArcGraphic,
  MagazinePhotoFrame,
  PortfolioDataGraphic,
} from './MagazineGraphics';

/**
 * SPREAD 1: Preface & Interactive Table of Contents
 */
export function PrefaceLeftPage({ onJumpSpread }: { onJumpSpread: (idx: number) => void }) {
  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="border-t-2 border-navy-900 pt-2.5 flex items-center justify-between gap-3 mb-5">
          <span className="text-[10.5px] font-bold tracking-[0.2em] text-navy-900">
            LETTER FROM THE PRINCIPAL
          </span>
          <BrandLogo variant="light" size="sm" />
        </div>

        <h2 className="font-serif text-[2.15rem] sm:text-[2.55rem] leading-[1.03] font-semibold text-navy-950 tracking-tight">
          {COMPANY_INFO.tagline}
        </h2>

        <div className="my-3.5">
          <MagazinePhotoFrame
            src={MAGAZINE_IMAGES.boardroomTech}
            alt="Sunlit modern glass boardroom representing executive IT governance"
            figure="FIG. 00"
            caption="Independent governance & digital systems assurance."
            heightClass="h-28 sm:h-32"
          />
        </div>

        <p className="editorial-dropcap text-[13.5px] leading-[1.6] text-slate-800">
          We provide independent assurance of information systems and artificial intelligence
          deployment. Grounded in Big Four risk advisory and banking technology leadership,
          Goletti Investments guides boards, executives, and technical teams through
          high-stakes assurance, governance, cybersecurity, and digital transformation.
        </p>

        <div className="mt-4 border-y border-navy-900/20 py-3 grid grid-cols-2 gap-x-6 gap-y-2.5">
          {[
            { value: '10+ Years', label: 'IT, SAP & audit leadership (since 2014)' },
            { value: `${PORTFOLIO_CLIENTS.length} Entities`, label: 'Prior audit & career engagements' },
            { value: '3 Countries', label: 'Namibia · SA · Netherlands' },
            { value: '10 Chapters', label: 'Core advisory services' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-[1.55rem] font-semibold text-navy-900 tabular-nums leading-none">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[10.5px] text-slate-600 leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-3 flex items-end justify-between gap-4">
        <div>
          <p className="font-serif italic text-xl text-navy-950 leading-tight">
            {COMPANY_INFO.founderName}
          </p>
          <p className="text-[11px] text-gold-700 font-medium mt-0.5">
            {COMPANY_INFO.founderCredentials} · Principal Advisor
          </p>
          <p className="text-[10.5px] text-slate-500 mt-1 tabular-nums">
            {COMPANY_INFO.legalName} · {COMPANY_INFO.registrationNo} · {COMPANY_INFO.boStatus}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onJumpSpread(2)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-700 cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Read Profile</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export function TableOfContentsRightPage({
  onJumpSpread,
  onSelectService,
  onOpenSheyavali,
}: {
  onJumpSpread: (idx: number) => void;
  onSelectService: (serviceId: string, spreadIdx: number) => void;
  onOpenSheyavali?: () => void;
}) {
  const sections = [
    { label: 'About Us — Leadership, Timeline & Credentials', spread: 2, pages: '03–04' },
    { label: 'Services — Interactive Practice Directory', spread: 3, pages: '05–06' },
    { label: 'Portfolio — Institutional Client Ledger', spread: 9, pages: '17–18' },
    { label: 'References — Endorsement Letter Summaries', spread: 10, pages: '19–20' },
    { label: 'Contact Us — Magazine Back Cover', spread: 11, pages: 'Back' },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="border-t-2 border-gold-500 pt-2.5 flex items-baseline justify-between">
        <span className="text-[10.5px] font-bold tracking-[0.2em] text-gold-700">
          IN THIS ISSUE
        </span>
        <span className="text-[10.5px] font-medium text-slate-500 tabular-nums">
          EXECUTIVE EDITION
        </span>
      </div>

      <h2 className="mt-2 font-serif text-3xl sm:text-[2.2rem] text-navy-950 font-semibold leading-none">
        Contents
      </h2>

      <div className="mt-4">
        <div className="divide-y divide-navy-900/15 border-y border-navy-900/25">
          {sections.map((sec) => (
            <button
              key={sec.label}
              type="button"
              onClick={() => onJumpSpread(sec.spread)}
              className="w-full py-2 flex items-baseline justify-between gap-2 text-left group hover:bg-surface px-1.5 -mx-1.5 rounded transition-colors cursor-pointer"
            >
              <span className="text-[13px] font-semibold text-navy-950 group-hover:text-navy-800 truncate">
                {sec.label}
              </span>
              <span className="text-[11px] font-medium text-gold-700 tabular-nums shrink-0">
                {sec.pages === 'Back' ? 'Back Cover' : `pp. ${sec.pages}`}
              </span>
            </button>
          ))}
          {onOpenSheyavali && (
            <button
              type="button"
              onClick={onOpenSheyavali}
              className="w-full py-2 flex items-baseline justify-between gap-2 text-left group bg-gold-200/25 hover:bg-gold-200/45 px-1.5 -mx-1.5 rounded transition-colors cursor-pointer"
            >
              <span className="text-[13px] font-bold text-navy-950 truncate">
                Sheyavali’s — Namibian Board Game Store
              </span>
              <span className="text-[10.5px] font-bold tracking-wider uppercase text-gold-700 shrink-0">
                Shop ↗
              </span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-5">
        <p className="text-[10.5px] font-bold tracking-[0.18em] text-navy-900 mb-2">
          ASSURANCE &amp; ADVISORY FEATURES
        </p>
        <div className="divide-y divide-slate-200/80">
          {SERVICES.map((service) => {
            const targetSpread = service.spreadIndex + 3;
            const pageNum = targetSpread * 2 - 1 + ((Number(service.number) - 1) % 2);
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.id, targetSpread)}
                className="w-full py-1.5 flex items-baseline justify-between gap-2 text-left group hover:bg-surface px-1.5 -mx-1.5 rounded transition-colors cursor-pointer"
              >
                <span className="flex items-baseline gap-2 min-w-0">
                  <span className="text-[11px] font-bold text-gold-700 tabular-nums shrink-0">
                    {service.number}
                  </span>
                  <span className="text-[13px] font-medium text-navy-950 group-hover:text-navy-800 truncate">
                    {service.title}
                  </span>
                </span>
                <span className="flex-1 border-b border-dotted border-slate-300 mx-1 hidden sm:block" />
                <span className="text-[11px] text-slate-500 tabular-nums shrink-0">
                  p. {String(pageNum).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * SPREAD 2: About Us (Leadership, Qualifications, Interactive Timeline, Referees)
 */
export function AboutLeftPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-start gap-4 sm:gap-5">
        <div className="w-24 sm:w-28 aspect-[3/4] rounded-lg overflow-hidden border border-gold-400/60 bg-navy-900 shrink-0 shadow-sm">
          <FounderPortrait />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-gold-700">
            FOUNDER &amp; PRINCIPAL
          </p>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-navy-900 leading-tight">
            {COMPANY_INFO.founderName}
          </h2>
          <p className="text-xs font-semibold text-navy-700 mt-0.5">
            {COMPANY_INFO.founderCredentials} · Technology &amp; Operations Audit Leader
          </p>
          <p className="mt-2.5 text-[13px] leading-relaxed text-slate-700">
            Over ten years (since 2014) progressing from software internship and SAP Basis
            administration through Deloitte Risk Advisory in Namibia, South Africa, and the
            Netherlands, Bank Windhoek Holdings, Standard Bank Namibia, and GIPF.
          </p>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-200/90 space-y-2.5 text-[13px] text-slate-700 leading-relaxed">
        <p>
          Past Secretary of the Board for the ISACA Windhoek Chapter, active member of
          the Institute of Internal Auditors (IIA), and former member of the Standard Bank
          Namibia IT Management Committee.
        </p>
        <div className="flex items-start gap-2.5 p-3 rounded-lg bg-surface/80 border border-slate-200/80">
          <Award className="w-4 h-4 text-gold-600 mt-0.5 shrink-0" />
          <p className="text-xs text-navy-900 leading-snug">
            <span className="font-semibold">
              Audit Quality Commendation (Deloitte Namibia, 28 May 2019):
            </span>{' '}
            Recognized by the Business Unit Leader for Audit, Ramsay Mc Donald, for working
            smarter on complex audits, driving process improvements, and mentoring colleagues
            to succeed.
          </p>
        </div>

        <CareerArcGraphic />
      </div>

      <div className="mt-5 pt-4 border-t border-slate-200/90">
        <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 mb-3">
          <GraduationCap className="w-4 h-4 text-gold-600" />
          <span>Academic Qualifications</span>
        </div>
        <div className="space-y-2">
          {EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-1.5 border-b border-slate-100 last:border-b-0"
            >
              <div>
                <p className="text-[13px] font-semibold text-navy-900 leading-snug">
                  {edu.degree}
                </p>
                <p className="text-[11px] text-slate-600">{edu.institution}</p>
              </div>
              <p className="text-[11px] font-medium text-gold-700 tabular-nums shrink-0">
                {edu.period} · {edu.level}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AboutRightPage({
  onJumpReferences,
}: {
  onJumpReferences?: () => void;
} = {}) {
  const [subTab, setSubTab] = useState<'timeline' | 'credentials' | 'referees'>('timeline');
  const [selectedRoleId, setSelectedRoleId] = useState<string>(CAREER_TIMELINE[0].id);

  const selectedRole =
    CAREER_TIMELINE.find((r) => r.id === selectedRoleId) ?? CAREER_TIMELINE[0];

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h3 className="font-serif text-2xl sm:text-[1.7rem] font-medium text-navy-900">
          {subTab === 'timeline'
            ? 'Career Timeline'
            : subTab === 'credentials'
            ? 'Certifications'
            : 'Institutional Referees'}
        </h3>

        <div className="inline-flex items-center gap-0.5 p-0.5 rounded-md bg-surface border border-slate-200">
          {(
            [
              { id: 'timeline', label: 'Career' },
              { id: 'credentials', label: 'Credentials' },
              { id: 'referees', label: 'Referees' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                subTab === t.id
                  ? 'bg-navy-900 text-gold-200'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'timeline' && (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-[156px] overflow-y-auto book-page-scroll pr-1">
            {CAREER_TIMELINE.map((role) => {
              const active = role.id === selectedRole.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRoleId(role.id)}
                  className={`px-2.5 py-1.5 rounded-md text-left border text-[10.5px] transition-colors cursor-pointer ${
                    active
                      ? 'bg-navy-900 border-navy-900 text-gold-200 font-semibold'
                      : 'bg-white border-slate-200 text-navy-900 hover:border-gold-500'
                  }`}
                >
                  <span className="tabular-nums block leading-tight">{role.period}</span>
                  <span
                    className={`block truncate leading-tight mt-0.5 ${
                      active ? 'text-white/90' : 'text-slate-600'
                    }`}
                  >
                    {role.organization
                      .replace(' Holdings', '')
                      .replace(' Namibia, South Africa & Netherlands', ' (Multi)')
                      .replace(' IT Solutions', '')
                      .replace(' IT Consultant', '')}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={selectedRole.id}
            className="mt-1 p-4 sm:p-5 rounded-lg bg-white border border-slate-200 animate-page-reveal"
          >
            <p className="text-[11px] font-semibold text-gold-700 tabular-nums">
              {selectedRole.period} · {selectedRole.location}
            </p>
            <h4 className="mt-1 font-serif text-2xl font-medium text-navy-900 leading-tight">
              {selectedRole.role}
            </h4>
            <p className="text-xs font-medium text-navy-700 mt-0.5">
              {selectedRole.organization}
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-slate-700">
              {selectedRole.summary}
            </p>
            <ul className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-[12.5px] text-slate-700 leading-snug">
              {selectedRole.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-gold-600 mt-0.5 shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {subTab === 'credentials' && (
        <div className="space-y-4 animate-page-reveal">
          <div>
            <p className="text-[10.5px] font-bold tracking-[0.14em] text-navy-900 mb-2">
              CERTIFICATIONS
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CREDENTIALS_LIST.map((cred) => (
                <div
                  key={cred.title}
                  className="p-2.5 rounded-lg bg-white border border-slate-200"
                >
                  <p className="text-[13px] font-semibold text-navy-900">{cred.title}</p>
                  <p className="mt-0.5 text-[11px] text-slate-600 leading-snug">{cred.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200">
            <p className="text-[10.5px] font-bold tracking-[0.14em] text-gold-700 mb-2">
              PROFESSIONAL MEMBERSHIPS
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {MEMBERSHIPS_LIST.map((mem) => (
                <div
                  key={mem.title}
                  className="p-2.5 rounded-lg bg-surface/80 border border-slate-200"
                >
                  <p className="text-xs font-semibold text-navy-900">{mem.title}</p>
                  <p className="mt-0.5 text-[10.5px] text-slate-600 leading-snug">{mem.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 space-y-2">
            <p className="text-[10.5px] font-bold tracking-[0.14em] text-gold-700">
              PLATFORMS &amp; FRAMEWORKS
            </p>
            <div className="space-y-1.5 text-[11.5px] leading-snug text-slate-700">
              <p>
                <span className="font-semibold text-navy-900">Platforms:</span>{' '}
                {TECHNOLOGY_PLATFORMS.join(' · ')}
              </p>
              {AUDIT_FRAMEWORKS_GROUPS.map((group) => (
                <p key={group.label}>
                  <span className="font-semibold text-navy-900">{group.label}:</span>{' '}
                  {group.items.join(' · ')}
                </p>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200">
            <p className="text-[10.5px] font-bold tracking-[0.14em] text-gold-700 mb-1.5">
              INTERESTS
            </p>
            <p className="text-xs text-slate-700 leading-relaxed">
              {INTERESTS.join(' · ')}
            </p>
          </div>
        </div>
      )}

      {subTab === 'referees' && (
        <div className="animate-page-reveal">
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white overflow-hidden">
            {REFEREES.map((ref) => (
              <div
                key={ref.name}
                className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
              >
                <div>
                  <p className="text-sm font-semibold text-navy-900">{ref.name}</p>
                  <p className="text-xs text-slate-600">
                    {ref.role} · {ref.department}
                  </p>
                </div>
                <p className="text-xs font-medium text-gold-700 sm:text-right shrink-0">
                  {ref.organization}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] text-slate-500">
              Direct referee contact details are shared confidentially upon formal engagement request.
            </p>
            {onJumpReferences && (
              <button
                type="button"
                onClick={onJumpReferences}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-navy-900 hover:text-gold-700 cursor-pointer shrink-0"
              >
                <span>Read Letter Summaries</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * SPREAD 3: Interactive Service Tiles Index
 */
const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'Audit & Assurance',
  'Governance & Risk',
  'Training & Advisory',
  'Specialist Systems',
];

export function ServicesIndexLeftPage({
  activeCategory,
  onSelectCategory,
  onJumpIsacaChapter,
}: {
  activeCategory: ServiceCategory;
  onSelectCategory: (cat: ServiceCategory) => void;
  onJumpIsacaChapter: () => void;
}) {
  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-gold-700">
          SERVICES DIRECTORY
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-[2.3rem] leading-[1.08] font-medium text-navy-900">
          Ten Assurance &amp; Advisory Disciplines
        </h2>
        <p className="mt-4 text-[14px] leading-relaxed text-slate-700">
          Filter by discipline below and click any tile on the facing page to open its
          full chapter detailing deliverables, frameworks, and client fit.
        </p>

        <div className="mt-6">
          <p className="text-[11px] font-semibold text-navy-900 mb-2.5">
            Filter Practice Area
          </p>
          <div className="flex flex-col gap-1.5">
            {SERVICE_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count =
                category === 'All'
                  ? SERVICES.length
                  : SERVICES.filter((s) => s.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`w-full px-3.5 py-2 rounded-md border flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-navy-900 border-navy-900 text-gold-200'
                      : 'bg-white border-slate-200 text-navy-900 hover:border-gold-500'
                  }`}
                >
                  <span>{category}</span>
                  <span className={`tabular-nums ${active ? 'text-white/80' : 'text-slate-500'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <AssuranceArchitectureDiagram />
      </div>

      <div className="mt-4 pt-3 border-t border-gold-400/35">
        <p className="text-[11px] font-medium text-slate-600 mb-1.5">
          Exam Readiness Tracks
        </p>
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-semibold text-navy-900 tracking-wide">
            CISA · CISM · CRISC · AAIA · IAP
          </div>
          <button
            type="button"
            onClick={onJumpIsacaChapter}
            className="text-xs font-semibold text-gold-700 hover:text-navy-900 cursor-pointer whitespace-nowrap shrink-0"
          >
            View Ch. 07 →
          </button>
        </div>
      </div>
    </div>
  );
}

export function ServicesIndexRightPage({
  activeCategory,
  onOpenServiceChapter,
}: {
  activeCategory: ServiceCategory;
  onOpenServiceChapter: (serviceId: string, spreadIdx: number) => void;
}) {
  const list =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-baseline justify-between gap-2 mb-3">
        <h3 className="font-serif text-2xl font-medium text-navy-900">
          Interactive Tiles
        </h3>
        <span className="text-[11px] text-slate-500 tabular-nums">
          {list.length} {list.length === 1 ? 'chapter' : 'chapters'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto book-page-scroll pr-1 max-h-[430px]">
        {list.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => onOpenServiceChapter(service.id, service.spreadIndex + 3)}
            className="group text-left p-3.5 rounded-lg bg-white border border-slate-200 hover:border-gold-500 hover:bg-navy-900 hover:text-white transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[108px]"
          >
            <div>
              <div className="flex items-baseline justify-between gap-2 text-[10px]">
                <span className="font-semibold text-gold-700 group-hover:text-gold-300 tabular-nums">
                  {service.number}.
                </span>
                <span className="text-slate-500 group-hover:text-slate-300 truncate">
                  {service.category}
                </span>
              </div>
              <p className="mt-1.5 font-serif text-lg font-medium leading-snug text-navy-900 group-hover:text-white">
                {service.shortTitle}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-slate-600 group-hover:text-slate-200 line-clamp-2">
                {service.summary}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * SPREADS 4–8: Individual Service Chapter Page (with interactive ISACA tracks for Ch. 07)
 */
export function ServiceDetailPage({
  service,
  isHighlighted,
  onInquireService,
}: {
  service: ServiceItem;
  isHighlighted: boolean;
  onInquireService: (serviceTitle: string) => void;
}) {
  const [selectedCert, setSelectedCert] = useState<CertificationTrack['id']>('CISA');
  const activeCert =
    CERTIFICATION_TRACKS.find((c) => c.id === selectedCert) ?? CERTIFICATION_TRACKS[0];
  const visual = SERVICE_VISUALS[service.id];

  return (
    <div
      className={`flex flex-col justify-between h-full transition-colors rounded-lg ${
        isHighlighted ? 'ring-1 ring-gold-500/70 bg-gold-200/15 p-3 -m-3' : ''
      }`}
    >
      <div>
        <div className="flex items-center gap-2 text-[11px] text-gold-700 font-bold tracking-wide">
          <span className="tabular-nums">CHAPTER {service.number}</span>
          <span aria-hidden="true">·</span>
          <span className="uppercase">{service.category}</span>
        </div>

        <h2 className="mt-1 font-serif text-[1.85rem] sm:text-[2rem] leading-[1.08] text-navy-950 font-semibold">
          {service.title}
        </h2>

        {visual && (
          <div className="mt-3">
            <MagazinePhotoFrame
              src={visual.src}
              alt={visual.alt}
              figure={visual.figure}
              caption={visual.caption}
              heightClass={service.id === 'isaca-prep' ? 'h-24 sm:h-28' : 'h-32 sm:h-36'}
            />
          </div>
        )}

        <p className="mt-3 text-[13px] leading-relaxed text-slate-700">
          {service.overview}
        </p>

        {service.id === 'isaca-prep' ? (
          <div className="mt-3 pt-3 border-t border-slate-200/80">
            <p className="text-[11px] font-semibold text-navy-900 mb-2">
              Select a Certification Emblem
            </p>
            <CertificationEmblems
              selectedId={selectedCert}
              onSelect={setSelectedCert}
              compact
            />
            <div className="mt-2.5 p-3 rounded-lg bg-white border border-slate-200">
              <p className="text-xs font-semibold text-navy-900">
                {activeCert.name} — {activeCert.fullName}
              </p>
              <ul className="mt-1.5 space-y-1 text-[11.5px] text-slate-700">
                {activeCert.domains.map((domain, idx) => (
                  <li key={domain} className="flex items-start gap-2">
                    <span className="text-[10.5px] font-semibold text-gold-700 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{domain}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="mt-3.5 pt-3 border-t border-slate-200/80">
            <h3 className="text-[11px] font-bold tracking-wider text-navy-900 uppercase mb-2">
              Key Deliverables
            </h3>
            <ul className="space-y-1.5 text-[12.5px] text-slate-700 leading-snug">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-gold-600 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-4 pt-3.5 border-t border-slate-200/80 space-y-1.5 text-xs">
          <p>
            <span className="font-semibold text-navy-900">Frameworks:</span>{' '}
            <span className="text-slate-600">{service.standards.join(' · ')}</span>
          </p>
          <p>
            <span className="font-semibold text-navy-900">Clients:</span>{' '}
            <span className="text-slate-600">{service.targetClients}</span>
          </p>
        </div>
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={() =>
            onInquireService(
              service.id === 'isaca-prep'
                ? `ISACA Certification Prep (${activeCert.name})`
                : service.title
            )
          }
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-navy-900 text-white text-xs font-medium hover:bg-navy-800 transition-colors whitespace-nowrap cursor-pointer"
        >
          <span>Inquire About This Service</span>
          <ArrowRight className="w-3.5 h-3.5 text-gold-300" />
        </button>
      </div>
    </div>
  );
}

/**
 * SPREAD 9: Portfolio Client Ledger
 */
type RegionFilter = 'All' | 'Namibia' | 'Netherlands' | 'South Africa';
type SectorFilter =
  | 'All'
  | 'Banking & Finance'
  | 'Energy & Resources'
  | 'Public & Education'
  | 'Infrastructure & Corporate';

const REGIONS: RegionFilter[] = ['All', 'Namibia', 'Netherlands', 'South Africa'];
const SECTORS: SectorFilter[] = [
  'All',
  'Banking & Finance',
  'Energy & Resources',
  'Public & Education',
  'Infrastructure & Corporate',
];

export function PortfolioLeftPage({
  regionFilter,
  sectorFilter,
  onRegionChange,
  onSectorChange,
  selectedClientId,
  onSelectClient,
}: {
  regionFilter: RegionFilter;
  sectorFilter: SectorFilter;
  onRegionChange: (r: RegionFilter) => void;
  onSectorChange: (s: SectorFilter) => void;
  selectedClientId: string;
  onSelectClient: (c: PortfolioClient) => void;
}) {
  const filtered = useMemo(() => {
    return PORTFOLIO_CLIENTS.filter((c) => {
      const rOk = regionFilter === 'All' || c.region === regionFilter;
      const sOk = sectorFilter === 'All' || c.sector === sectorFilter;
      return rOk && sOk;
    });
  }, [regionFilter, sectorFilter]);

  return (
    <div className="flex flex-col h-full">
      <p className="text-[11px] font-semibold tracking-[0.14em] text-gold-700">
        PRIOR ENGAGEMENT LEDGER
      </p>
      <h2 className="mt-1 font-serif text-3xl font-medium text-navy-900">
        Experience Portfolio
      </h2>

      <p className="mt-2 p-2.5 rounded-md bg-gold-200/35 border border-gold-400/60 text-[10.5px] leading-snug text-navy-950">
        <span className="font-bold">Disclaimer:</span> These are <span className="font-semibold">not clients of Goletti Investment CC</span>.
        They represent prior clients served by Andreas German S Onesmus during his tenure at the audit firm
        <span className="font-semibold"> Deloitte</span> and earlier employment roles.
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-1 p-0.5 rounded-md bg-surface border border-slate-200 w-fit">
        {REGIONS.map((region) => (
          <button
            key={region}
            type="button"
            onClick={() => onRegionChange(region)}
            className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
              regionFilter === region
                ? 'bg-navy-900 text-gold-200'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            {region}
          </button>
        ))}
      </div>

      <div className="mt-2.5 flex items-center gap-2">
        <label htmlFor="book-sector-select" className="text-[11px] font-medium text-slate-600">
          Sector:
        </label>
        <select
          id="book-sector-select"
          value={sectorFilter}
          onChange={(e) => onSectorChange(e.target.value as SectorFilter)}
          className="px-2.5 py-1 text-[11px] font-medium text-navy-900 bg-white border border-slate-300 rounded outline-none cursor-pointer"
        >
          {SECTORS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <span className="ml-auto text-[11px] text-slate-500 tabular-nums">
          {filtered.length} shown
        </span>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 overflow-y-auto book-page-scroll pr-1 max-h-[340px]">
        {filtered.length === 0 ? (
          <div className="sm:col-span-2 p-6 text-center rounded-lg bg-white border border-slate-200">
            <p className="text-sm font-medium text-navy-900">No matching engagements</p>
            <button
              type="button"
              onClick={() => {
                onRegionChange('All');
                onSectorChange('All');
              }}
              className="mt-2 text-xs font-semibold text-gold-700 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          filtered.map((client) => {
            const active = client.id === selectedClientId;
            return (
              <button
                key={client.id}
                type="button"
                onClick={() => onSelectClient(client)}
                className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'bg-navy-900 border-navy-900 text-white'
                    : 'bg-white border-slate-200 hover:border-gold-500 text-navy-900'
                }`}
              >
                <p
                  className={`text-[10px] font-medium ${
                    active ? 'text-gold-300' : 'text-gold-700'
                  }`}
                >
                  {client.region}
                </p>
                <p className="mt-0.5 font-serif text-lg font-medium leading-tight">
                  {client.name}
                </p>
                <p
                  className={`mt-1 text-[10.5px] truncate ${
                    active ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {client.sector}
                </p>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

export function PortfolioRightPage({
  client,
  onInquireSimilar,
}: {
  client: PortfolioClient;
  onInquireSimilar: (topic: string) => void;
}) {
  return (
    <div key={client.id} className="flex flex-col justify-between h-full animate-page-reveal">
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-gold-700">
          {client.region.toUpperCase()} · {client.sector.toUpperCase()}
        </p>

        <h3 className="mt-2 font-serif text-3xl sm:text-[2.3rem] font-medium text-navy-900 leading-tight">
          {client.name}
        </h3>
        <p className="mt-1 text-xs font-semibold text-navy-700">
          {client.engagementType}
        </p>

        <p className="mt-5 text-[14.5px] leading-relaxed text-slate-700">
          {client.context}
        </p>

        <div className="mt-6 pt-5 border-t border-slate-200/85">
          <h4 className="text-xs font-semibold text-navy-900 tracking-wide mb-3">
            Assurance Scope Highlights
          </h4>
          <ul className="space-y-2.5 text-[13.5px] text-slate-700">
            {client.scope.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-gold-600 mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <PortfolioDataGraphic />
        </div>

        <p className="mt-4 p-2.5 rounded-md bg-surface border border-slate-200 text-[10.5px] text-slate-600 leading-relaxed">
          <span className="font-semibold text-navy-900">Caveat:</span> Not a client of Goletti
          Investment CC. Listed to reflect prior experience gained by Andreas German S Onesmus at
          Deloitte and earlier career roles since 2014 (SILNAM IT Solutions, LEX IT
          Consultant, Bank Windhoek Holdings, Standard Bank Namibia, and GIPF).
        </p>
      </div>

      <div className="mt-6">
        <button
          type="button"
          onClick={() =>
            onInquireSimilar(`${client.sector} — ${client.engagementType}`)
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-navy-900 text-white text-xs font-medium hover:bg-navy-800 transition-colors cursor-pointer"
        >
          <span>Discuss Similar Engagement</span>
          <ArrowRight className="w-3.5 h-3.5 text-gold-300" />
        </button>
      </div>
    </div>
  );
}

/**
 * SPREAD 10: Reference Letters (Editorial Summaries Only — No Scanned Images)
 */
function ReferenceSummaryCard({ letter }: { letter: ReferenceLetter }) {
  return (
    <article className="p-3.5 rounded-[4px] border border-navy-900/15 bg-white space-y-2">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
        <p className="text-[10px] font-bold tracking-[0.14em] text-gold-700 uppercase">
          {letter.documentType}
        </p>
        <span className="text-[10px] font-semibold text-slate-500 tabular-nums">
          {letter.date}
        </span>
      </div>

      <div>
        <h3 className="font-serif text-[1.18rem] font-semibold text-navy-950 leading-tight">
          {letter.organization}
        </h3>
        <p className="text-[11px] text-slate-600 mt-0.5">
          {letter.location} · Signed by{' '}
          <span className="font-semibold text-navy-900">{letter.signatory}</span> (
          {letter.signatoryRole})
        </p>
      </div>

      <p className="text-[12px] leading-relaxed text-slate-700">{letter.summary}</p>

      <ul className="space-y-1 text-[11.2px] text-slate-700 leading-snug pt-1.5 border-t border-slate-100">
        {letter.highlights.map((item) => (
          <li key={item} className="flex items-start gap-1.5">
            <Check className="w-3 h-3 text-gold-600 mt-0.5 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {letter.fileNote && (
        <p className="text-[10px] italic text-slate-500 pt-1 border-t border-slate-100">
          {letter.fileNote}
        </p>
      )}
    </article>
  );
}

export function ReferencesLeftPage() {
  const auditLetters = REFERENCE_LETTERS.filter((l) => l.category === 'Audit & Advisory');

  return (
    <div className="flex flex-col h-full">
      <p className="text-[11px] font-semibold tracking-[0.14em] text-gold-700">
        ENDORSEMENTS &amp; SERVICE RECORDS
      </p>
      <h2 className="mt-1 font-serif text-3xl font-medium text-navy-900 leading-tight">
        Reference Letters
      </h2>
      <p className="mt-1.5 text-[12px] leading-relaxed text-slate-600">
        Concise executive summaries of written references and service certificates on file,
        presented without reproducing original scans or private contact numbers.
      </p>

      <p className="mt-3 mb-2 text-[10px] font-bold tracking-[0.16em] text-navy-900 uppercase border-b border-navy-900/15 pb-1">
        International &amp; Big Four Audit ({auditLetters.length})
      </p>

      <div className="space-y-2.5">
        {auditLetters.map((letter) => (
          <ReferenceSummaryCard key={letter.id} letter={letter} />
        ))}
      </div>
    </div>
  );
}

export function ReferencesRightPage() {
  const earlyLetters = REFERENCE_LETTERS.filter(
    (l) => l.category === 'Engineering & Academic'
  );

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <p className="mb-2 text-[10px] font-bold tracking-[0.16em] text-navy-900 uppercase border-b border-navy-900/15 pb-1">
          Software Engineering &amp; Academic Foundations ({earlyLetters.length})
        </p>

        <div className="space-y-2.5">
          {earlyLetters.map((letter) => (
            <ReferenceSummaryCard key={letter.id} letter={letter} />
          ))}
        </div>
      </div>

      <p className="mt-3 pt-2.5 border-t border-slate-200 text-[10.5px] text-slate-500 leading-snug">
        Certified and stamped copies of all seven distinct letters and commendations (nine
        archived documents including duplicate certified copies) are held on file and shared
        confidentially upon formal request.
      </p>
    </div>
  );
}

/**
 * SPREAD 11: Contact Us (Office Details + Offline Local Brief Builder)
 */
interface SavedInquiry {
  reference: string;
  createdAt: string;
  name: string;
  organization: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const STORAGE_KEY = 'goletti_local_inquiries_v1';

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function buildBriefEmailBody(inquiry: SavedInquiry): string {
  return [
    `Hello ${COMPANY_INFO.founderName},`,
    '',
    `I would like to discuss a consultation brief with ${COMPANY_INFO.name}.`,
    '',
    `Reference: ${inquiry.reference}`,
    `Date: ${inquiry.createdAt}`,
    `Name: ${inquiry.name}`,
    `Organization: ${inquiry.organization}`,
    `Email: ${inquiry.email}`,
    `Telephone: ${inquiry.phone}`,
    `Service of Interest: ${inquiry.service}`,
    '',
    'Scope / Inquiry:',
    inquiry.message,
  ].join('\n');
}

function buildMailtoHref(inquiry: SavedInquiry): string {
  const subject = `Consultation Brief (${inquiry.reference}) – ${inquiry.service}`;
  const body = buildBriefEmailBody(inquiry);
  return `mailto:${COMPANY_INFO.email}?cc=${encodeURIComponent(COMPANY_INFO.companyEmail)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function EmailRevealRow({
  label,
  value,
  copyKey,
  copiedKey,
  onCopy,
}: {
  label: string;
  value: string;
  copyKey: string;
  copiedKey: string | null;
  onCopy: (key: string, val: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const revealed = hovered || pinned;

  return (
    <div
      className="px-4 py-3 flex items-center justify-between gap-3"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        onClick={() => setPinned((prev) => !prev)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-expanded={revealed}
        aria-label={`${revealed ? 'Hide' : 'Reveal'} ${label}`}
        className="flex items-center gap-2.5 min-w-0 text-left flex-1 cursor-pointer group"
      >
        <Mail className="w-4 h-4 text-gold-600 shrink-0" />
        <div className="min-w-0">
          <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase leading-none mb-1">
            {label}
          </p>
          {revealed ? (
            <span className="text-[13px] font-semibold text-navy-900 break-all block leading-tight">
              {value}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 group-hover:text-navy-900 transition-colors leading-tight">
              <span aria-hidden="true" className="tracking-[0.14em] text-navy-800/50 select-none">
                ••••••@••••.com
              </span>
              <span className="text-[10.5px] text-gold-700 font-semibold">
                Reveal
              </span>
            </span>
          )}
        </div>
      </button>

      <div className="flex items-center gap-2 shrink-0">
        {revealed && (
          <button
            type="button"
            onClick={() => onCopy(copyKey, value)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-navy-800 hover:text-gold-700 cursor-pointer"
          >
            {copiedKey === copyKey ? (
              <Check className="w-3.5 h-3.5 text-gold-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedKey === copyKey ? 'Copied' : 'Copy'}</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => setPinned((prev) => !prev)}
          aria-label={`${pinned ? 'Hide' : 'Pin open'} ${label}`}
          className="text-slate-400 hover:text-navy-900 cursor-pointer"
        >
          {pinned ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
}

export function ContactLeftPage({
  savedInquiries,
  onDownload,
  onDelete,
}: {
  savedInquiries: SavedInquiry[];
  onDownload: (inquiry: SavedInquiry) => void;
  onDelete: (ref: string) => void;
}) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-gold-700">
          WINDHOEK HEADQUARTERS
        </p>
        <h2 className="mt-1 font-serif text-3xl font-medium text-navy-900">
          Direct Correspondence
        </h2>
        <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-600">
          Hover over or click either email address below to reveal it, or prepare a
          consultation brief on the facing page to open in your preferred email app.
        </p>

        <div className="mt-5 divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white overflow-hidden">
          <div className="px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-gold-600 shrink-0" />
              <span className="text-sm font-semibold text-navy-900 tabular-nums">
                {COMPANY_INFO.phone}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy('phone', COMPANY_INFO.phone)}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-navy-800 hover:text-gold-700 cursor-pointer"
            >
              {copiedKey === 'phone' ? <Check className="w-3.5 h-3.5 text-gold-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <EmailRevealRow
            label="Company Email"
            value={COMPANY_INFO.companyEmail}
            copyKey="company-email"
            copiedKey={copiedKey}
            onCopy={handleCopy}
          />

          <EmailRevealRow
            label="Principal Email"
            value={COMPANY_INFO.email}
            copyKey="email"
            copiedKey={copiedKey}
            onCopy={handleCopy}
          />

          <div className="px-4 py-3 flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold-600 mt-0.5 shrink-0" />
              <div className="text-[13px] leading-snug">
                <p className="font-semibold text-navy-900">{COMPANY_INFO.addressLine1}</p>
                <p className="text-slate-600">{COMPANY_INFO.addressLine2}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                handleCopy('addr', `${COMPANY_INFO.addressLine1}, ${COMPANY_INFO.addressLine2}`)
              }
              className="inline-flex items-center gap-1 text-[11px] font-medium text-navy-800 hover:text-gold-700 cursor-pointer shrink-0"
            >
              {copiedKey === 'addr' ? <Check className="w-3.5 h-3.5 text-gold-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'addr' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <div className="mt-4 pt-3.5 border-t border-slate-200 space-y-1.5 text-xs">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-slate-500">Registered Entity</span>
            <span className="font-semibold text-navy-900">{COMPANY_INFO.legalName}</span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-slate-500">Registration No.</span>
            <span className="font-semibold text-navy-900 tabular-nums">{COMPANY_INFO.registrationNo}</span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-slate-500">Date Registered</span>
            <span className="font-medium text-navy-900 tabular-nums">{COMPANY_INFO.dateRegistered}</span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-slate-500">Standing</span>
            <span className="font-semibold text-navy-900">
              {COMPANY_INFO.registrationStatus} · {COMPANY_INFO.boStatus}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2 pt-1 border-t border-slate-100">
            <span className="text-slate-500">Website</span>
            <span className="font-medium text-navy-900">{COMPANY_INFO.domainDisplay}</span>
          </div>
        </div>
      </div>

      {savedInquiries.length > 0 && (
        <div className="mt-5 pt-4 border-t border-slate-200/90">
          <p className="text-[11px] font-semibold text-navy-900 mb-2">
            Saved Briefs on This Device ({savedInquiries.length})
          </p>
          <div className="space-y-1.5 max-h-[120px] overflow-y-auto book-page-scroll pr-1">
            {savedInquiries.map((item) => (
              <div
                key={item.reference}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-white border border-slate-200 text-xs"
              >
                <span className="truncate font-medium text-navy-900">
                  {item.reference} · {item.service}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={buildMailtoHref(item)}
                    className="text-navy-900 hover:text-gold-700 font-semibold"
                  >
                    Email
                  </a>
                  <button
                    type="button"
                    onClick={() => onDownload(item)}
                    className="text-gold-700 hover:text-navy-900 font-medium cursor-pointer"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.reference)}
                    aria-label={`Delete brief ${item.reference}`}
                    className="text-slate-400 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function ContactRightPage({
  preselectedService,
  savedInquiries,
  onSaveInquiry,
  onDownload,
}: {
  preselectedService?: string;
  savedInquiries: SavedInquiry[];
  onSaveInquiry: (record: SavedInquiry) => void;
  onDownload: (inquiry: SavedInquiry) => void;
}) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);
  const [copiedBody, setCopiedBody] = useState(false);

  const handleCopyEmailBody = async (inquiry: SavedInquiry) => {
    try {
      await navigator.clipboard.writeText(buildBriefEmailBody(inquiry));
      setCopiedBody(true);
      window.setTimeout(() => setCopiedBody(false), 1800);
    } catch {
      setCopiedBody(false);
    }
  };

  const serviceOptions = Array.from(
    new Set([...SERVICES.map((s) => s.title), ...(preselectedService ? [preselectedService] : [])])
  );

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmitted(null);
    }
  }, [preselectedService]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Required.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Add at least 10 characters.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const record: SavedInquiry = {
      reference: `GI-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toLocaleString(),
      name: name.trim(),
      organization: organization.trim() || 'Not specified',
      email: email.trim(),
      phone: phone.trim() || 'Not provided',
      service,
      message: message.trim(),
    };
    onSaveInquiry(record);
    setSubmitted(record);
    setName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  if (submitted) {
    return (
      <div className="flex flex-col justify-between h-full animate-page-reveal">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-gold-700">
            BRIEF PREPARED · {submitted.reference}
          </p>
          <h3 className="mt-1 font-serif text-3xl font-medium text-navy-900">
            Ready to send via your email app.
          </h3>
          <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
            Click <span className="font-semibold text-navy-900">Open in Email App</span> to
            start a pre-filled draft addressed to{' '}
            <span className="font-semibold text-navy-900">{COMPANY_INFO.name}</span>, or
            copy the message below for webmail. A copy is also saved on this device.
          </p>
          <dl className="mt-4 divide-y divide-slate-200 border-y border-slate-200 text-[13px]">
            <div className="py-2 flex justify-between gap-3">
              <dt className="text-slate-500">Contact</dt>
              <dd className="text-navy-900 font-medium text-right">{submitted.name}</dd>
            </div>
            <div className="py-2 flex justify-between gap-3">
              <dt className="text-slate-500">Service</dt>
              <dd className="text-navy-900 font-medium text-right">{submitted.service}</dd>
            </div>
            <div className="py-2 flex justify-between gap-3">
              <dt className="text-slate-500">Email</dt>
              <dd className="text-navy-900 text-right">{submitted.email}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-slate-600 whitespace-pre-wrap leading-relaxed">
            {submitted.message}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 no-print">
          <a
            href={buildMailtoHref(submitted)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-navy-900 text-white text-xs font-medium hover:bg-navy-800 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-gold-300" />
            <span>Open in Email App</span>
          </a>
          <button
            type="button"
            onClick={() => handleCopyEmailBody(submitted)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-300 bg-white text-navy-900 text-xs font-medium hover:bg-surface cursor-pointer"
          >
            {copiedBody ? (
              <Check className="w-3.5 h-3.5 text-gold-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedBody ? 'Copied' : 'Copy Message'}</span>
          </button>
          <button
            type="button"
            onClick={() => onDownload(submitted)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-300 bg-white text-navy-900 text-xs font-medium hover:bg-surface cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>.txt</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-300 bg-white text-navy-900 text-xs font-medium hover:bg-surface cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setCopiedBody(false);
            }}
            className="text-xs font-semibold text-gold-700 hover:text-navy-900 cursor-pointer ml-1"
          >
            New Brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col justify-between h-full">
      <div>
        <h3 className="font-serif text-2xl sm:text-[1.8rem] font-medium text-navy-900">
          Consultation Brief
        </h3>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="bk-name" className="block text-[11px] font-semibold text-navy-900 mb-1">
              Full Name *
            </label>
            <input
              id="bk-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((p) => ({ ...p, name: '' }));
              }}
              placeholder="Your name"
              className={`w-full px-3 py-2 rounded-md border text-xs bg-white outline-none ${
                errors.name ? 'border-red-600' : 'border-slate-300 focus:border-gold-500'
              }`}
            />
            {errors.name && <p className="text-[10px] text-red-700 mt-0.5">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="bk-org" className="block text-[11px] font-semibold text-navy-900 mb-1">
              Organization
            </label>
            <input
              id="bk-org"
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Company"
              className="w-full px-3 py-2 rounded-md border border-slate-300 focus:border-gold-500 text-xs bg-white outline-none"
            />
          </div>

          <div>
            <label htmlFor="bk-email" className="block text-[11px] font-semibold text-navy-900 mb-1">
              Email *
            </label>
            <input
              id="bk-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((p) => ({ ...p, email: '' }));
              }}
              placeholder="name@company.com"
              className={`w-full px-3 py-2 rounded-md border text-xs bg-white outline-none ${
                errors.email ? 'border-red-600' : 'border-slate-300 focus:border-gold-500'
              }`}
            />
            {errors.email && <p className="text-[10px] text-red-700 mt-0.5">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="bk-phone" className="block text-[11px] font-semibold text-navy-900 mb-1">
              Telephone
            </label>
            <input
              id="bk-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+264 ..."
              className="w-full px-3 py-2 rounded-md border border-slate-300 focus:border-gold-500 text-xs bg-white outline-none"
            />
          </div>
        </div>

        <div className="mt-3">
          <label htmlFor="bk-service" className="block text-[11px] font-semibold text-navy-900 mb-1">
            Service of Interest
          </label>
          <select
            id="bk-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-3 py-2 rounded-md border border-slate-300 focus:border-gold-500 text-xs bg-white outline-none cursor-pointer"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3">
          <label htmlFor="bk-msg" className="block text-[11px] font-semibold text-navy-900 mb-1">
            Scope or Question *
          </label>
          <textarea
            id="bk-msg"
            rows={3}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((p) => ({ ...p, message: '' }));
            }}
            placeholder="Share your audit scope, timeline, or certification cohort goals."
            className={`w-full px-3 py-2 rounded-md border text-xs bg-white outline-none resize-none ${
              errors.message ? 'border-red-600' : 'border-slate-300 focus:border-gold-500'
            }`}
          />
          {errors.message && <p className="text-[10px] text-red-700 mt-0.5">{errors.message}</p>}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-[11px] text-slate-500">
          {savedInquiries.length > 0
            ? `${savedInquiries.length} saved · opens email app`
            : 'Opens email app & saves locally'}
        </span>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-navy-900 text-white text-xs font-medium hover:bg-navy-800 transition-colors cursor-pointer shrink-0"
        >
          <Mail className="w-3.5 h-3.5 text-gold-300" />
          <span>Prepare &amp; Email Brief</span>
        </button>
      </div>
    </form>
  );
}

export { loadSavedInquiries, STORAGE_KEY, type SavedInquiry };
