import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Mail,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/golettiData';
import {
  SHEYAVALI_BOX_DETAILS,
  SHEYAVALI_GAME_RULES,
  SHEYAVALI_HERO_IMAGE,
  SHEYAVALI_HIGHLIGHTS,
  SHEYAVALI_PRODUCTS,
  formatNad,
  getOwelaBoardLabel,
  getOwelaBoardPrice,
  type SheyavaliProductType,
} from '../data/sheyavaliData';
import { BrandLogo } from './BrandMark';

interface CartItem {
  name: string;
  price: number;
  q: number;
}

const CART_STORAGE_KEY = 'sheyavali-cart';

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function ProductArt({ type }: { type: SheyavaliProductType }) {
  return (
    <svg
      viewBox="0 0 160 110"
      className="w-full h-32 bg-[#f3efe6] rounded-[4px] border border-navy-900/10"
      role="img"
      aria-label={`Schematic illustration of ${type}`}
    >
      {type === 'module' && (
        <>
          <rect x="35" y="10" width="90" height="90" rx="4" fill="#d9b67e" stroke="#a77b48" strokeWidth="1" />
          {Array.from({ length: 16 }, (_, i) => (
            <circle
              key={i}
              cx={47 + (i % 4) * 22}
              cy={22 + Math.floor(i / 4) * 22}
              r={9}
              fill="#a77b48"
              stroke="#efcf97"
              strokeWidth="1.2"
            />
          ))}
          {/* Subtle concealed magnetic side markers */}
          <rect x="33" y="25" width="3" height="10" rx="1" fill="#166882" />
          <rect x="33" y="50" width="3" height="10" rx="1" fill="#166882" />
          <rect x="33" y="75" width="3" height="10" rx="1" fill="#166882" />
        </>
      )}

      {(type === 'counters' || type === 'discs') &&
        Array.from({ length: type === 'counters' ? 20 : 12 }, (_, i) => {
          const x = 25 + (i % 5) * 27;
          const y = 22 + Math.floor(i / 5) * 24;
          return (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx={11}
              ry={9}
              fill={type === 'discs' && i % 2 ? '#292b27' : '#d9b67e'}
              stroke="#a78351"
              strokeWidth="1"
            />
          );
        })}

      {(type === 'piece' || type === 'chess') &&
        Array.from({ length: type === 'piece' ? 1 : 8 }, (_, i) => {
          const count = type === 'piece' ? 1 : 8;
          const tx = count === 1 ? 80 : 23 + (i % 4) * 38;
          const ty = count === 1 ? 85 : 48 + Math.floor(i / 4) * 47;
          return (
            <g
              key={i}
              transform={`translate(${tx} ${ty})`}
              fill={i < 4 ? '#d4ac71' : '#292b27'}
            >
              <ellipse rx="12" ry="4" />
              <path d="M-10 0 L-5 -25 L5 -25 L10 0Z" />
              <circle cy="-30" r="7" />
            </g>
          );
        })}
    </svg>
  );
}

function TwelveMenDiagram() {
  const rings = [12, 26, 40, 54];
  const center = 80;
  return (
    <svg
      viewBox="0 0 160 160"
      className="w-40 h-40 sm:w-44 sm:h-44 shrink-0 rounded-[4px] bg-[#f4efe4] border border-[#c6a66e]/60"
      role="img"
      aria-label="Schematic of Sheyavali’s 12 Men four concentric square grid"
    >
      {rings.map((offset) => {
        const min = center - offset;
        const size = offset * 2;
        return (
          <rect
            key={offset}
            x={min}
            y={min}
            width={size}
            height={size}
            fill="none"
            stroke="#79512d"
            strokeWidth="1.6"
          />
        );
      })}
      {/* Radial midpoint connectors */}
      <line x1={center} y1={center - 54} x2={center} y2={center - 12} stroke="#79512d" strokeWidth="1.6" />
      <line x1={center} y1={center + 12} x2={center} y2={center + 54} stroke="#79512d" strokeWidth="1.6" />
      <line x1={center - 54} y1={center} x2={center - 12} y2={center} stroke="#79512d" strokeWidth="1.6" />
      <line x1={center + 12} y1={center} x2={center + 54} y2={center} stroke="#79512d" strokeWidth="1.6" />
      {/* Corner connectors */}
      <line x1={center - 54} y1={center - 54} x2={center - 12} y2={center - 12} stroke="#b68c48" strokeWidth="1.1" strokeDasharray="3 2" />
      <line x1={center + 54} y1={center - 54} x2={center + 12} y2={center - 12} stroke="#b68c48" strokeWidth="1.1" strokeDasharray="3 2" />
      <line x1={center - 54} y1={center + 54} x2={center - 12} y2={center + 12} stroke="#b68c48" strokeWidth="1.1" strokeDasharray="3 2" />
      <line x1={center + 54} y1={center + 54} x2={center + 12} y2={center + 12} stroke="#b68c48" strokeWidth="1.1" strokeDasharray="3 2" />
      {/* Intersection nodes */}
      {rings.map((o) =>
        [
          [center - o, center - o],
          [center, center - o],
          [center + o, center - o],
          [center + o, center],
          [center + o, center + o],
          [center, center + o],
          [center - o, center + o],
          [center - o, center],
        ].map(([cx, cy], idx) => (
          <circle key={`${o}-${idx}`} cx={cx} cy={cy} r="2.2" fill="#5e3d20" />
        ))
      )}
    </svg>
  );
}

interface SheyavaliPageProps {
  onBackToCover: () => void;
  onOpenContact: () => void;
}

export function SheyavaliPage({ onBackToCover, onOpenContact }: SheyavaliPageProps) {
  const [modules, setModules] = useState(2);
  const [view, setView] = useState<'iso' | 'top' | 'side'>('iso');
  const [face, setFace] = useState<'owela' | 'reverse'>('owela');
  const [sep, setSep] = useState(false);
  const [exp, setExp] = useState(false);
  const [veneer, setVeneer] = useState(true);
  const [angle, setAngle] = useState(-0.18);

  const [activeRuleId, setActiveRuleId] = useState(SHEYAVALI_GAME_RULES[0].id);
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [bagOpen, setBagOpen] = useState(false);
  const [orderPreview, setOrderPreview] = useState('');
  const [copiedOrder, setCopiedOrder] = useState(false);
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef<{ active: boolean; lastX: number }>({ active: false, lastX: 0 });

  const boardPrice = getOwelaBoardPrice(modules);
  const boardLabel = getOwelaBoardLabel(modules);
  const totalCount = cart.reduce((sum, item) => sum + item.q, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.q, 0);
  const activeRule =
    SHEYAVALI_GAME_RULES.find((r) => r.id === activeRuleId) ?? SHEYAVALI_GAME_RULES[0];

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore quota errors
    }
  }, [cart]);

  useEffect(() => {
    const draw = () => {
      const c = canvasRef.current;
      if (!c) return;
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (!w || !h) return;

      const d = window.devicePixelRatio || 1;
      c.width = w * d;
      c.height = h * d;
      const g = c.getContext('2d');
      if (!g) return;

      g.scale(d, d);
      const bg = g.createRadialGradient(w / 2, h / 2, 5, w / 2, h / 2, w * 0.72);
      bg.addColorStop(0, '#445960');
      bg.addColorStop(1, '#1a2d33');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const gap = sep ? 16 : 0;
      const L = modules * 100 + (modules - 1) * gap;
      const s = Math.min((w - 36) / (L + 30), (h - 58) / 160, 2.35);
      const a = view === 'iso' ? angle : 0;
      const sy = view === 'top' ? 1 : view === 'side' ? 0.06 : 0.66;

      const P = (x: number, y: number, z: number): [number, number] => {
        const px = x - L / 2;
        const py = y - 50;
        return [
          w / 2 + s * (px * Math.cos(a) - py * Math.sin(a)),
          h / 2 + s * (sy * (px * Math.sin(a) + py * Math.cos(a)) - z),
        ];
      };

      const poly = (ps: [number, number][], col: string) => {
        g.beginPath();
        ps.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
        g.closePath();
        g.fillStyle = col;
        g.fill();
      };

      const line = (p: [number, number], q: [number, number], col: string, width = 1) => {
        g.beginPath();
        g.moveTo(p[0], p[1]);
        g.lineTo(q[0], q[1]);
        g.strokeStyle = col;
        g.lineWidth = width;
        g.stroke();
      };

      const disc = (x: number, y: number, r: number, z: number, col: string) => {
        const p = P(x, y, z);
        g.beginPath();
        g.ellipse(p[0], p[1], r * s, Math.max(0.6, r * s * sy), a, 0, Math.PI * 2);
        g.fillStyle = col;
        g.fill();
      };

      for (let j = 0; j < modules; j++) {
        const x = j * (100 + gap);
        let z = 0;
        const layers: [number, number][] = exp
          ? [
              [0, 2],
              [12, 15],
              [25, 28],
            ]
          : veneer
          ? [[0, 6]]
          : [
              [0, 2],
              [2, 4],
              [4, 6],
            ];

        layers.forEach(([b, t], i) => {
          z = t;
          poly(
            [P(x, 100, b), P(x + 100, 100, b), P(x + 100, 100, z), P(x, 100, z)],
            i % 2 ? '#bd965d' : '#a77942'
          );
          poly(
            [P(x + 100, 0, b), P(x + 100, 100, b), P(x + 100, 100, z), P(x + 100, 0, z)],
            '#926638'
          );
          poly(
            [P(x, 0, z), P(x + 100, 0, z), P(x + 100, 100, z), P(x, 100, z)],
            '#e5c28a'
          );

          // Concealed magnetic pins visible when modules are separated
          if (sep && j < modules - 1 && i === layers.length - 1) {
            [20, 50, 80].forEach((my) => {
              const mp = P(x + 100, my, (b + z) / 2);
              g.fillStyle = '#5ebcd3';
              g.beginPath();
              g.arc(mp[0], mp[1], Math.max(1.8, 2.2 * s), 0, Math.PI * 2);
              g.fill();
            });
          }

          for (let k = 0; k < 25; k++) {
            line(P(x + 1, k * 4 + 1, z), P(x + 99, k * 4 + 1, z), '#b28a4930', 0.5);
          }

          if (face === 'owela' && i === layers.length - 1) {
            for (let r = 0; r < 4; r++) {
              for (let k = 0; k < 4; k++) {
                const px = x + 12.5 + k * 25;
                const py = 12.5 + r * 25;
                disc(px, py, 10.3, z, '#936c3f');
                disc(px, py + 0.8, 9.1, z, '#d4ad74');
              }
            }
          }
        });

        // Reversible left module: Chess / Checkers 8 × 8
        if (face === 'reverse' && j === 0) {
          for (let r = 0; r < 8; r++) {
            for (let k = 0; k < 8; k++) {
              const xx = x + 6 + k * 11;
              const yy = 6 + r * 11;
              poly(
                [P(xx, yy, z), P(xx + 11, yy, z), P(xx + 11, yy + 11, z), P(xx, yy + 11, z)],
                (r + k) % 2 ? '#292b25' : '#edce96'
              );
            }
          }
        }

        // Reversible right module: Sheyavali's Four-Square 12 Men
        if (face === 'reverse' && j === modules - 1) {
          const ringsPts: [number, number][][] = [];
          for (let t = 0; t < 4; t++) {
            const b = 7 + t * 11;
            const e = 100 - b;
            const pts: [number, number][] = [
              [b, b],
              [50, b],
              [e, b],
              [e, 50],
              [e, e],
              [50, e],
              [b, e],
              [b, 50],
            ];
            ringsPts.push(pts);
            pts.forEach((p, idx) => {
              const q = pts[(idx + 1) % 8];
              line(P(x + p[0], p[1], z), P(x + q[0], q[1], z), '#79512d', 1.5);
            });
          }
          ringsPts.forEach((pts, t) =>
            pts.forEach((p, idx) => {
              if (t < 3) {
                const q = ringsPts[t + 1][idx];
                line(P(x + p[0], p[1], z), P(x + q[0], q[1], z), '#79512d', 1.5);
              }
              disc(x + p[0], p[1], 1.8, z, '#79512d');
            })
          );
        }
      }

      g.fillStyle = '#dce8ec';
      g.font = '600 11px "Plus Jakarta Sans", sans-serif';
      g.textAlign = 'center';
      g.fillText(
        face === 'owela'
          ? `OWELA 4 × ${modules * 4} · ${modules * 16} PITS`
          : 'REVERSIBLE: CHESS / CHECKERS + FOUR-SQUARE 12 MEN',
        w / 2,
        h - 14
      );
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [modules, view, face, sep, exp, veneer, angle]);

  const addToCart = (name: string, price: number) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.name === name);
      if (existing) {
        return prev.map((i) => (i.name === name ? { ...i, q: i.q + 1 } : i));
      }
      return [...prev, { name, price, q: 1 }];
    });
    setOrderPreview('');
    setJustAdded(name);
    window.setTimeout(() => setJustAdded(null), 1500);
  };

  const updateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) => (idx === index ? { ...item, q: item.q + delta } : item))
        .filter((item) => item.q > 0)
    );
    setOrderPreview('');
  };

  const buildOrderText = () => {
    const lines = cart.map(
      (item) => `${item.q} × ${item.name} — ${formatNad(item.price * item.q)}`
    );
    return [
      'SHEYAVALI’S TRADITIONAL NAMIBIAN BOARD GAME — ORDER INQUIRY',
      `Prepared under ${COMPANY_INFO.name} (${COMPANY_INFO.registrationNo})`,
      '',
      ...lines,
      '',
      `Subtotal: ${formatNad(subtotal)}`,
      '',
      'Please confirm availability, delivery/collection in Windhoek, and payment instructions.',
    ].join('\n');
  };

  const buildOrderMailto = () => {
    const subject = `Sheyavali’s Board Game Order Inquiry (${totalCount} item${totalCount === 1 ? '' : 's'})`;
    return `mailto:${COMPANY_INFO.companyEmail}?cc=${encodeURIComponent(COMPANY_INFO.email)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildOrderText())}`;
  };

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderText());
      setCopiedOrder(true);
      window.setTimeout(() => setCopiedOrder(false), 1800);
    } catch {
      setCopiedOrder(false);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full min-h-screen px-3 sm:px-6 lg:px-10 py-5 sm:py-8 animate-page-reveal">
      <div className="max-w-[1160px] mx-auto magazine-outer-border p-[10px] sm:p-[16px] rounded-[6px]">
        <div className="magazine-inner-hairline bg-white overflow-hidden">
          {/* Top Sticky Navigation Bar */}
          <header className="sticky top-0 z-30 bg-white/96 backdrop-blur-xs border-b-2 border-navy-900 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onBackToCover}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-navy-900/20 bg-surface text-navy-950 text-xs font-semibold hover:bg-navy-900 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Goletti Cover</span>
                <span className="sm:hidden">Cover</span>
              </button>

              <div className="min-w-0 hidden md:flex items-center gap-2.5">
                <BrandLogo variant="light" size="sm" />
                <div className="leading-tight">
                  <p className="font-serif text-lg font-bold tracking-[0.06em] text-navy-950">
                    SHEYAVALI’S
                  </p>
                  <p className="text-[9.5px] font-bold tracking-[0.16em] text-gold-700 uppercase">
                    Namibian Heritage Games
                  </p>
                </div>
              </div>
            </div>

            <nav className="flex items-center gap-3 sm:gap-5 text-xs font-semibold text-navy-900">
              <button
                type="button"
                onClick={() => scrollToSection('sheyavali-config')}
                className="hover:text-gold-700 transition-colors cursor-pointer"
              >
                Configurator
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('sheyavali-rules')}
                className="hover:text-gold-700 transition-colors cursor-pointer hidden sm:inline"
              >
                Games &amp; Rules
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('sheyavali-shop')}
                className="hover:text-gold-700 transition-colors cursor-pointer"
              >
                Shop Pieces
              </button>
              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-gold-400 text-navy-950 text-xs font-bold hover:bg-gold-300 transition-colors cursor-pointer shrink-0"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Bag ({totalCount})</span>
              </button>
            </nav>
          </header>

          {/* Editorial Hero Masthead */}
          <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-[#145569] text-white px-6 sm:px-10 py-10 sm:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <p className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.22em] text-gold-300 uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Physical Product · Goletti Investments Namibia</span>
                </p>
                <h1 className="mt-3 font-serif text-4xl sm:text-5xl xl:text-[3.4rem] font-semibold leading-[1.03] tracking-tight text-white">
                  More than a game.{' '}
                  <span className="italic font-normal text-gold-300">A piece of home.</span>
                </h1>
                <p className="mt-4 text-sm sm:text-[15px] text-white/90 leading-relaxed max-w-xl">
                  Sheyavali’s Traditional Namibian Board Game Collection unites four classic
                  board games—<strong>Owela</strong>, <strong>12 Men</strong>,{' '}
                  <strong>Chess</strong>, and <strong>Checkers</strong>—plus the bonus{' '}
                  <strong>Uma-Duwa</strong> rope activity in a modular, magnetically linked
                  golden-wood plywood set built for generations.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('sheyavali-config')}
                    className="px-5 py-2.5 rounded-md bg-gold-400 text-navy-950 text-xs font-bold tracking-wide hover:bg-gold-300 transition-colors cursor-pointer"
                  >
                    Build Your Owela Board ↗
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('sheyavali-shop')}
                    className="px-5 py-2.5 rounded-md border border-white/35 text-white text-xs font-semibold hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Browse Replacement Pieces
                  </button>
                </div>
              </div>

              <figure className="lg:col-span-6 my-0">
                <div className="relative rounded-[6px] overflow-hidden border-2 border-gold-300/80 shadow-xl bg-navy-950">
                  <img
                    src={SHEYAVALI_HERO_IMAGE}
                    alt="Colorful illustrated Namibian children in bright blue, coral, yellow, and teal outfits playing Owela in a sunlit courtyard"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block object-cover aspect-[16/9]"
                  />
                </div>
                <figcaption className="mt-2 text-[11px] font-serif italic text-gold-200/95 text-right">
                  Rooted in Namibia’s sunlit courtyard Owela tradition — bringing generations together through play.
                </figcaption>
              </figure>
            </div>

            <div className="mt-8 pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-semibold tracking-[0.14em] text-gold-200 uppercase">
              <span>{SHEYAVALI_BOX_DETAILS.ageRange}</span>
              <span aria-hidden="true">◆</span>
              <span>Modular 4 × 8 to 4 × 32</span>
              <span aria-hidden="true">◆</span>
              <span>Concealed Magnets · No Hinges</span>
              <span aria-hidden="true">◆</span>
              <span>All Wooden Pieces</span>
            </div>
          </section>

          <div className="px-5 sm:px-10 py-8 sm:py-12 space-y-12">
            {/* 01 / INTERACTIVE CAD-STYLE CONFIGURATOR */}
            <section id="sheyavali-config" className="scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
                <div>
                  <p className="text-[10.5px] font-bold tracking-[0.2em] text-gold-700 uppercase">
                    01 / Interactive Configurator
                  </p>
                  <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-navy-950">
                    Make it yours.
                  </h2>
                </div>
                <p className="text-xs text-slate-600">
                  Drag canvas to rotate · Flip to preview Chess/Checkers &amp; 12 Men
                </p>
              </div>

              <div className="rounded-lg overflow-hidden border border-navy-900/20 bg-[#1a2d33] text-white shadow-sm">
                <div className="px-4 py-2.5 bg-[#122227] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.14em]">
                  <span className="text-white">◆ SHEYAVALI’S / CAD STUDIO</span>
                  <span className="text-gold-300">V1.5 · MAGNETIC MODULAR</span>
                </div>

                {/* CAD Tools Bar */}
                <div className="px-3 py-2.5 bg-[#1f343a] border-b border-white/10 flex flex-wrap gap-1.5">
                  {(
                    [
                      ['iso', 'Isometric', view === 'iso'],
                      ['top', 'Top', view === 'top'],
                      ['side', 'Side', view === 'side'],
                      ['flip', face === 'owela' ? 'Flip to Reverse' : 'Flip to Owela', face === 'reverse'],
                      ['sep', 'Separate Modules', sep],
                      ['exp', 'Explode 3 Layers', exp],
                      ['edge', veneer ? 'Edge: Polished Veneer' : 'Edge: 3 Plywood Layers', !veneer],
                      ['reset', 'Reset View', false],
                    ] as const
                  ).map(([key, label, active]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        if (key === 'iso' || key === 'top' || key === 'side') setView(key);
                        else if (key === 'flip') setFace((f) => (f === 'owela' ? 'reverse' : 'owela'));
                        else if (key === 'sep') setSep((v) => !v);
                        else if (key === 'exp') setExp((v) => !v);
                        else if (key === 'edge') setVeneer((v) => !v);
                        else {
                          setView('iso');
                          setFace('owela');
                          setSep(false);
                          setExp(false);
                          setVeneer(true);
                          setAngle(-0.18);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-[4px] text-[11.5px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-gold-400 text-navy-950 font-semibold'
                          : 'bg-white/12 text-white hover:bg-white/22'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <canvas
                  ref={canvasRef}
                  aria-label="Interactive Sheyavali’s board CAD preview"
                  onPointerDown={(e) => {
                    dragRef.current = { active: true, lastX: e.clientX };
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (!dragRef.current.active) return;
                    const dx = e.clientX - dragRef.current.lastX;
                    dragRef.current.lastX = e.clientX;
                    setAngle((prev) => prev + dx * 0.008);
                  }}
                  onPointerUp={() => {
                    dragRef.current.active = false;
                  }}
                  onPointerCancel={() => {
                    dragRef.current.active = false;
                  }}
                  className="block w-full h-[290px] sm:h-[360px] touch-none cursor-grab active:cursor-grabbing"
                />

                <div className="px-4 py-2 bg-[#122227] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/80">
                  <span>
                    Drag horizontally to rotate · Blue dots indicate concealed magnetic joins when separated
                  </span>
                  <span className="text-gold-200 font-medium">
                    {veneer ? 'Seamless polished veneer' : 'Three plywood layers exposed'}
                  </span>
                </div>
              </div>

              {/* Configurator Controls & Price Summary */}
              <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-8 p-5 rounded-lg border border-slate-200 bg-surface/50 space-y-4">
                  <div>
                    <h3 className="text-xs font-bold tracking-[0.14em] text-navy-900 uppercase mb-2.5">
                      Board Size (Modules)
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {Array.from({ length: 7 }, (_, i) => {
                        const modCount = i + 2;
                        const active = modules === modCount;
                        return (
                          <button
                            key={modCount}
                            type="button"
                            onClick={() => setModules(modCount)}
                            className={`px-3.5 py-2 rounded-md border text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                              active
                                ? 'bg-navy-900 border-navy-900 text-gold-200'
                                : 'bg-white border-slate-300 text-navy-900 hover:border-gold-500'
                            }`}
                          >
                            4 × {modCount * 4}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center gap-3">
                    <label
                      htmlFor="sheyavali-surface"
                      className="text-xs font-bold tracking-[0.1em] text-navy-900 uppercase"
                    >
                      Playing Surface
                    </label>
                    <select
                      id="sheyavali-surface"
                      value={face}
                      onChange={(e) => setFace(e.target.value as 'owela' | 'reverse')}
                      className="px-3 py-1.5 rounded-md border border-slate-300 bg-white text-xs font-medium text-navy-900 outline-none cursor-pointer"
                    >
                      <option value="owela">Owela (4-Row Pits)</option>
                      <option value="reverse">Reverse: Chess / Checkers &amp; 12 Men</option>
                    </select>
                  </div>
                </div>

                <div className="lg:col-span-4 p-5 rounded-lg border border-gold-400/70 bg-gradient-to-br from-surface to-gold-200/30 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold text-navy-800 uppercase tracking-wider">
                      Selected Configuration
                    </p>
                    <p className="mt-1 text-xs text-slate-700 tabular-nums">
                      {boardLabel} · {modules * 16} pits · {modules} magnetic modules · Golden wood
                    </p>
                    <p className="mt-2 font-serif text-4xl font-semibold text-navy-950 tabular-nums leading-none">
                      {formatNad(boardPrice)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(boardLabel, boardPrice)}
                    className="w-full py-2.5 px-4 rounded-md bg-navy-900 text-white text-xs font-bold hover:bg-navy-800 transition-colors cursor-pointer"
                  >
                    {justAdded === boardLabel
                      ? 'Added to Bag ✓'
                      : 'Add Board to Bag +'}
                  </button>
                </div>
              </div>
            </section>

            {/* 02 / REPLACEMENT SHOP & EXPANSION MODULES */}
            <section id="sheyavali-shop" className="scroll-mt-24 pt-6 border-t border-slate-200">
              <div className="mb-5">
                <p className="text-[10.5px] font-bold tracking-[0.2em] text-gold-700 uppercase">
                  02 / Modular Parts &amp; Wooden Pieces
                </p>
                <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-navy-950">
                  Never stop playing.
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Expand your board or replace individual wooden pieces anytime.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {SHEYAVALI_PRODUCTS.map((product) => (
                  <article
                    key={product.id}
                    className="flex flex-col justify-between p-4 rounded-lg border border-slate-200 bg-white hover:border-gold-500 transition-colors"
                  >
                    <div>
                      <ProductArt type={product.type} />
                      <h3 className="mt-3 text-sm font-semibold text-navy-950 leading-snug">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-[11.5px] text-slate-600 leading-snug">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <p className="font-serif text-2xl font-semibold text-navy-900 tabular-nums mb-2">
                        {formatNad(product.price)}
                      </p>
                      <button
                        type="button"
                        onClick={() => addToCart(product.name, product.price)}
                        className="w-full py-2 px-3 rounded-md bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition-colors cursor-pointer"
                      >
                        {justAdded === product.name ? 'Added ✓' : 'Add to bag +'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 03 / THE GAMES, RULES & 10 COLLECTION HIGHLIGHTS */}
            <section id="sheyavali-rules" className="scroll-mt-24 pt-6 border-t border-slate-200 space-y-8">
              <div>
                <p className="text-[10.5px] font-bold tracking-[0.2em] text-gold-700 uppercase">
                  03 / Heritage &amp; How To Play
                </p>
                <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-navy-950">
                  Games in the Collection
                </h2>

                <div className="mt-4 flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
                  {SHEYAVALI_GAME_RULES.map((rule) => {
                    const active = rule.id === activeRule.id;
                    return (
                      <button
                        key={rule.id}
                        type="button"
                        onClick={() => setActiveRuleId(rule.id)}
                        className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-navy-900 text-gold-200'
                            : 'bg-surface text-navy-900 hover:bg-gold-200/40'
                        }`}
                      >
                        {rule.name}
                      </button>
                    );
                  })}
                </div>

                <div
                  key={activeRule.id}
                  className="mt-4 p-5 sm:p-6 rounded-lg border border-slate-200 bg-surface/45 animate-page-reveal flex flex-col md:flex-row gap-6 items-start"
                >
                  <div className="flex-1 space-y-3">
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.14em] text-gold-700 uppercase">
                        {activeRule.players}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-navy-950">
                        {activeRule.name}
                      </h3>
                      <p className="text-xs font-medium text-navy-800">{activeRule.subtitle}</p>
                    </div>

                    <p className="text-[13.5px] leading-relaxed text-slate-700">
                      {activeRule.summary}
                    </p>

                    <ul className="space-y-1.5 text-[12.5px] text-slate-700 leading-snug pt-2 border-t border-slate-200/80">
                      {activeRule.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-gold-600 mt-0.5 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <p className="p-2.5 rounded bg-white border border-slate-200">
                        <span className="font-bold text-navy-900 block mb-0.5">
                          Winning Condition
                        </span>
                        <span className="text-slate-600">{activeRule.winCondition}</span>
                      </p>
                      <p className="p-2.5 rounded bg-white border border-slate-200">
                        <span className="font-bold text-navy-900 block mb-0.5">
                          Cognitive &amp; Cultural Value
                        </span>
                        <span className="text-slate-600">{activeRule.valueNote}</span>
                      </p>
                    </div>
                  </div>

                  {activeRule.id === 'twelve-men' && (
                    <div className="flex flex-col items-center gap-2 shrink-0">
                      <TwelveMenDiagram />
                      <span className="text-[10.5px] text-slate-500 font-medium text-center max-w-[176px]">
                        Four-square concentric grid supporting 3-mill &amp; 4-mill lines
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* 10 Key Product Highlights */}
              <div>
                <h3 className="text-[11px] font-bold tracking-[0.18em] text-navy-900 uppercase mb-3 border-b border-navy-900/20 pb-1.5">
                  Collection Overview — 10 Key Highlights
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-[13px] leading-relaxed text-slate-700">
                  {SHEYAVALI_HIGHLIGHTS.map((item) => (
                    <div key={item.number} className="flex items-start gap-2.5">
                      <span className="text-[11px] font-bold text-gold-700 tabular-nums mt-0.5 shrink-0">
                        {item.number}.
                      </span>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Heritage Note & Levels */}
              <div className="p-5 rounded-lg bg-gradient-to-r from-surface via-gold-200/25 to-surface border border-gold-400/50 space-y-2">
                <p className="text-[10.5px] font-bold tracking-[0.16em] text-gold-700 uppercase">
                  Namibian Heritage &amp; Tournament Vision
                </p>
                <p className="font-serif italic text-lg sm:text-xl text-navy-950 leading-snug">
                  “{SHEYAVALI_BOX_DETAILS.heritageNote}”
                </p>
                <p className="text-xs text-slate-600 pt-1">
                  <span className="font-semibold text-navy-900">Structured Play Levels:</span>{' '}
                  {SHEYAVALI_BOX_DETAILS.levels} ·{' '}
                  <span className="font-semibold text-navy-900">Craft:</span>{' '}
                  {SHEYAVALI_BOX_DETAILS.craftsmanship}
                </p>
              </div>
            </section>

            {/* Transparent Demo Disclaimer */}
            <p className="pt-4 border-t border-slate-200 text-[11px] text-slate-500 leading-relaxed">
              {SHEYAVALI_BOX_DETAILS.demoDisclaimer}
            </p>
          </div>

          {/* Footer Colophon */}
          <footer className="px-6 sm:px-10 py-5 bg-navy-950 text-white flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div>
              <p className="font-serif text-xl tracking-[0.08em] text-gold-300">
                SHEYAVALI’S
              </p>
              <p className="text-[11px] text-white/80">
                Preserving culture through play · {COMPANY_INFO.name} · Namibia
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onOpenContact}
                className="text-gold-200 hover:text-white font-semibold cursor-pointer"
              >
                Contact Goletti
              </button>
              <button
                type="button"
                onClick={onBackToCover}
                className="px-3.5 py-1.5 rounded bg-gold-400 text-navy-950 font-bold hover:bg-gold-300 cursor-pointer"
              >
                Back to Cover
              </button>
            </div>
          </footer>
        </div>
      </div>

      {/* Shopping Bag Modal */}
      {bagOpen && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sheyavali-bag-title"
          onClick={() => setBagOpen(false)}
        >
          <div
            className="w-full max-w-[540px] max-h-[88vh] overflow-y-auto rounded-lg bg-white border-2 border-navy-900 p-6 shadow-2xl animate-page-reveal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200">
              <h2
                id="sheyavali-bag-title"
                className="font-serif text-2xl font-semibold text-navy-950"
              >
                Your Shopping Bag
              </h2>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close shopping bag"
                className="p-1.5 rounded hover:bg-surface text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 divide-y divide-slate-200">
              {cart.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  Your bag is empty. Configure a board or add wooden pieces above.
                </p>
              ) : (
                cart.map((item, idx) => (
                  <div key={item.name} className="py-3 flex items-center gap-3 text-xs">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-navy-950 truncate">{item.name}</p>
                      <p className="text-slate-500 tabular-nums">
                        {formatNad(item.price)} × {item.q}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateQty(idx, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-7 h-7 rounded bg-surface border border-slate-200 font-bold text-navy-900 hover:bg-gold-200 cursor-pointer"
                      >
                        −
                      </button>
                      <button
                        type="button"
                        onClick={() => updateQty(idx, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-7 h-7 rounded bg-surface border border-slate-200 font-bold text-navy-900 hover:bg-gold-200 cursor-pointer"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCart((prev) => prev.filter((_, i) => i !== idx));
                          setOrderPreview('');
                        }}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-slate-400 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="font-bold text-navy-950 tabular-nums w-20 text-right shrink-0">
                      {formatNad(item.price * item.q)}
                    </span>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 pt-3 border-t-2 border-navy-900/15 flex items-baseline justify-between">
              <span className="text-xs font-bold tracking-wider uppercase text-slate-600">
                Subtotal
              </span>
              <span className="font-serif text-3xl font-semibold text-navy-950 tabular-nums">
                {formatNad(subtotal)}
              </span>
            </div>

            {cart.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={buildOrderMailto()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-gold-300" />
                  <span>Email Order Inquiry</span>
                </a>
                <button
                  type="button"
                  onClick={() => setOrderPreview(buildOrderText())}
                  className="px-3.5 py-2 rounded-md border border-slate-300 bg-white text-navy-900 text-xs font-semibold hover:bg-surface cursor-pointer"
                >
                  Review Order
                </button>
                <button
                  type="button"
                  onClick={handleCopyOrder}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-slate-300 bg-white text-navy-900 text-xs font-semibold hover:bg-surface cursor-pointer"
                >
                  {copiedOrder ? (
                    <Check className="w-3.5 h-3.5 text-gold-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedOrder ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            )}

            {orderPreview && (
              <pre className="mt-4 p-3 rounded bg-surface border border-slate-200 text-[11px] text-navy-950 whitespace-pre-wrap font-sans leading-relaxed">
                {orderPreview}
              </pre>
            )}

            <p className="mt-4 text-[10.5px] text-slate-500">
              Demo order bag only — no online payment is collected. Email inquiries draft
              directly to Goletti Investments via your preferred email app.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
