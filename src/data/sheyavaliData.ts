export type SheyavaliProductType = 'module' | 'piece' | 'counters' | 'discs' | 'chess';

export interface SheyavaliProduct {
  id: string;
  name: string;
  price: number;
  type: SheyavaliProductType;
  description: string;
}

export interface SheyavaliGameRule {
  id: string;
  name: string;
  subtitle: string;
  players: string;
  summary: string;
  highlights: string[];
  winCondition: string;
  valueNote: string;
}

export const OWELA_BOARD_PRICES: Record<number, number> = {
  2: 999,  // Owela 4 × 8 starter set
  3: 1999, // Owela 4 × 12
  4: 3999, // Owela 4 × 16
  5: 4999, // Owela 4 × 20
  6: 5999, // Owela 4 × 24
  7: 6999, // Owela 4 × 28
  8: 7999, // Owela 4 × 32
};

export function getOwelaBoardLabel(modules: number): string {
  return modules === 2 ? 'Owela 4 × 8 starter set' : `Owela 4 × ${modules * 4}`;
}

export function getOwelaBoardPrice(modules: number): number {
  return OWELA_BOARD_PRICES[modules] ?? OWELA_BOARD_PRICES[2];
}

export function formatNad(amount: number): string {
  return `N$${amount.toLocaleString('en-US')}`;
}

export const SHEYAVALI_HIGHLIGHTS: { number: string; text: string }[] = [
  {
    number: '01',
    text: 'Sheyavali’s Traditional Namibian Board Game Collection celebrates Namibia’s cultural heritage while bringing traditional and international games together.',
  },
  {
    number: '02',
    text: 'Features four board games—Owela, 12 Men, Chess, and Checkers—with Uma-Duwa included as a bonus traditional rope activity.',
  },
  {
    number: '03',
    text: 'Innovative modular design lets players expand the Owela board from 4 × 8 (32 pits) up to 4 × 32 (128 pits) to match skill level and group play.',
  },
  {
    number: '04',
    text: 'Concealed magnetic connections allow individual modules to attach and detach seamlessly without exposed hinges.',
  },
  {
    number: '05',
    text: 'Crafted from three layers of plywood with a polished golden-wood finish combining durability, portability, and visual appeal.',
  },
  {
    number: '06',
    text: 'Two outer modules feature reversible playing surfaces: Chess & Checkers on one module and Sheyavali’s unique four-square 12 Men on the other.',
  },
  {
    number: '07',
    text: 'All board-game playing pieces are wooden, with individual replacement pieces and expansion modules sold separately.',
  },
  {
    number: '08',
    text: 'Builds strategic thinking, mathematical reasoning, problem-solving, concentration, and intergenerational social interaction.',
  },
  {
    number: '09',
    text: 'Interactive CAD-style configurator lets customers customize, visualize, and prepare orders for their preferred board setup.',
  },
  {
    number: '10',
    text: 'Developed under Goletti Investments to preserve Namibian cultural heritage, promote learning through play, and share African games globally.',
  },
];

export const SHEYAVALI_PRODUCTS: SheyavaliProduct[] = [
  {
    id: 'module',
    name: 'Individual expansion module',
    price: 499,
    type: 'module',
    description: 'Single magnetic 4 × 4 plywood module (16 pits) to extend your Owela board.',
  },
  {
    id: 'piece',
    name: 'Individual wooden chess piece',
    price: 49,
    type: 'piece',
    description: 'Single turned wooden replacement piece for your Chess set.',
  },
  {
    id: 'counters',
    name: 'Wooden Owela counters (20)',
    price: 299,
    type: 'counters',
    description: 'Pack of 20 smooth wooden playing counters for Owela sowing and captures.',
  },
  {
    id: 'discs',
    name: 'Wooden checker discs (24)',
    price: 499,
    type: 'discs',
    description: 'Full 24-piece dual-tone wooden set for Checkers and 12 Men play.',
  },
  {
    id: 'chess',
    name: 'Wooden chess set (32)',
    price: 499,
    type: 'chess',
    description: 'Complete 32-piece wooden Chess set in golden-wood and dark heritage tones.',
  },
];

export const SHEYAVALI_GAME_RULES: SheyavaliGameRule[] = [
  {
    id: 'owela',
    name: 'Owela',
    subtitle: 'Traditional four-row strategy game (Womaghete)',
    players: '2 players (or 4 in teams, 2 per side)',
    summary:
      'Played on a four-row board where pits represent kraals (cattle enclosures) and counters symbolize bulls, calves, cattle, and cows. Expandable from 4 × 8 to 4 × 32 pits.',
    highlights: [
      'Always play anti-clockwise, starting from any pit on your side holding at least 2 counters.',
      'Sow counters one-by-one into consecutive holes along your row; landing your last counter in a pit with 2+ counters captures the opponent’s corresponding counters.',
      'Captured counters are replayed immediately until no further continuous move is possible.',
      'Timed play uses a 60-second turn limit (paired with our Namibian soil sand-timer concept).',
    ],
    winCondition:
      'Win when all opponent counters are transferred to your side or your opponent has no legal move remaining.',
    valueNote:
      'Sharpens mathematical reasoning, tactical planning, foresight, and mental arithmetic.',
  },
  {
    id: 'twelve-men',
    name: 'Sheyavali’s 12 Men',
    subtitle: 'Four concentric squares · 3-mill & 4-mill play',
    players: '2 to 4 players · 12 pieces each',
    summary:
      'An evolved Namibian adaptation inspired by Morabaraba and Nine Men’s Morris featuring an extra inner concentric square for deeper strategy and longer tactical battles.',
    highlights: [
      'Place one piece per turn on any vacant intersection to form straight lines (mills) of three or four pieces.',
      'Forming a mill lets you capture one opponent piece not currently locked inside an active mill.',
      'After placement, slide pieces to adjacent vacant points; when reduced to 4 pieces, a player may “fly” to any open intersection.',
      'Timed turns run on a 60-second limit per move.',
    ],
    winCondition:
      'Win when your opponent drops below 4 pieces or cannot make a legal move.',
    valueNote:
      'Teaches pattern recognition, spatial strategy, adaptability, and composure under time.',
  },
  {
    id: 'chess-checkers',
    name: 'Chess & Checkers',
    subtitle: 'Reversible outer module surface',
    players: '2 players',
    summary:
      'The outer reversible module brings classic international Chess and Checkers seamlessly onto the golden-wood magnetic board using full wooden piece sets.',
    highlights: [
      'Flip the outer left module from Owela pits to reveal the crisp dual-tone 8 × 8 playing grid.',
      'Compatible with both the 32-piece wooden Chess set and 24-piece wooden Checkers discs.',
      'Individual replacement chess pieces and full sets are sold separately in the shop below.',
    ],
    winCondition:
      'Standard international Chess checkmate or Checkers capture/blockade rules apply.',
    valueNote:
      'Bridges local heritage play with globally recognized tournament strategy games.',
  },
  {
    id: 'uma-duwa',
    name: 'Uma-Duwa (Bonus)',
    subtitle: 'Traditional Namibian rope jumping activity',
    players: '3+ players (optional 4th rotator/referee)',
    summary:
      'Included as a bonus active cultural game with flexible rope, turning family board-game sessions into energetic movement and coordination play.',
    highlights: [
      'Two holders stretch the rope steadily while the jumper completes a 10-count round using varied jump styles.',
      'Rope height rises progressively after each clean round: Ankles → Calves → Knees → Thighs → Waist → Chest → Neck.',
      'Touching the rope or losing balance rotates roles cleanly so every player stays involved.',
    ],
    winCondition:
      'Highest clean level (neck height) or longest fault-free streak wins.',
    valueNote:
      'Develops physical coordination, balance, rhythm, teamwork, and cultural pride.',
  },
  {
    id: 'odota',
    name: 'Odota (Heritage Edition)',
    subtitle: 'Traditional okatanga & scoop reflex game',
    players: '2 to 4 players (turn rotation)',
    summary:
      'Part of the broader Sheyavali’s heritage vision: traditionally played with small marbles or eenghete/marula seeds and a soft ball (okatanga) inside a central circular pit.',
    highlights: [
      'Toss the okatanga into the air with one hand while scooping stones out of the center pit with the same hand.',
      'Catch the ball before it touches down, return the scooped stones, and keep 1 stone per successful cycle.',
      'All actions use one hand only; dropping the ball immediately passes the turn.',
    ],
    winCondition:
      'First player to collect the agreed target count (typically 10 or 20 stones).',
    valueNote:
      'Strengthens hand-eye coordination, focus, timing, and risk-reward judgment.',
  },
];

export const SHEYAVALI_BOX_DETAILS = {
  ageRange: 'Ages 4 – 85',
  levels: 'School · Company · National · International',
  craftsmanship: '3-layer plywood · Polished golden-wood finish · Concealed magnets',
  features: 'Reversible outer surfaces · Glow-in-the-dark accents concept · Wooden pieces',
  heritageNote:
    'In July 2002, former Namibian President Dr. Samuel Daniel Shafiishuna Nujoma noted that the Pan African Centre of Namibia (PACON) was seeking sponsorships to organize national championships for Owela—a spirit Sheyavali’s carries forward through standardized, portable craftsmanship.',
  demoDisclaimer:
    'The interactive canvas is a projected CAD-style illustration, not engineering geometry. Product illustrations are schematic. Prices are supplied in Namibian Dollars (N$); checkout prepares an order summary and optional email inquiry—no online card payment is collected.',
};

export const SHEYAVALI_HERO_IMAGE =
  '/src/assets/images/sheyavali_owela_kids_1798232881735.jpg';
