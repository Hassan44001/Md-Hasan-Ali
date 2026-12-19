import studioPortraitImg from '../assets/images/hassan_studio_portrait_1796118252452.jpg';
import galleryPortraitImg from '../assets/images/hassan_gallery_portrait_1796118252376.jpg';
import fieldPortraitImg from '../assets/images/hassan_field_portrait_1796118252413.jpg';
import brutalistPavilionImg from '../assets/images/work_brutalist_pavilion_1796118023255.jpg';
import tactileAudioImg from '../assets/images/work_tactile_audio_1796118024239.jpg';
import monographEditorialImg from '../assets/images/work_monograph_editorial_1796118024776.jpg';
import tokyoRainStudyImg from '../assets/images/work_tokyo_rain_study_1796118025211.jpg';

export type WorkCategory = 'All Works' | 'Digital Systems' | 'Editorial' | 'Photography';

export interface ProjectWork {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<WorkCategory, 'All Works'>;
  year: string;
  client: string;
  location: string;
  featuredSpan: 'wide' | 'standard';
  imageUrl?: string;
  imageAlt: string;
  svgType?: 'grid-specimen' | 'acoustic-diagram';
  summary: string;
  challenge: string;
  outcome: string;
  deliverables: string[];
  specs: { label: string; value: string }[];
}

export interface PracticeArea {
  number: string;
  title: string;
  summary: string;
  detail: string;
  capabilities: string[];
}

export interface JournalEssay {
  id: string;
  number: string;
  title: string;
  topic: string;
  date: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
}

export interface HeroPortraitOption {
  id: string;
  label: string;
  src: string;
  alt: string;
}

export const HERO_PORTRAITS: HeroPortraitOption[] = [
  {
    id: 'studio',
    label: 'Studio Desk',
    src: studioPortraitImg,
    alt: 'Hassan seated at a warm oak architectural studio desk surrounded by monographs and a black rangefinder camera',
  },
  {
    id: 'gallery',
    label: 'Concrete Gallery',
    src: galleryPortraitImg,
    alt: 'Hassan standing beside a smooth cast concrete gallery wall in soft natural sidelight',
  },
  {
    id: 'field',
    label: 'Twilight Terrace',
    src: fieldPortraitImg,
    alt: 'Hassan holding a black 35mm rangefinder camera on a stone terrace at twilight',
  },
];

export const HERO_IMAGE = HERO_PORTRAITS[0].src;

export const PORTFOLIO_METRICS = [
  { value: '12+', label: 'Years in Independent Practice' },
  { value: '48', label: 'Shipped Digital & Spatial Works' },
  { value: '14', label: 'International Design Citations' },
  { value: '04', label: 'Printed Monograph Editions' },
];

export const PROJECTS: ProjectWork[] = [
  {
    id: 'kuro-pavilion',
    index: '01',
    title: 'Kuro Coastal Pavilion',
    subtitle: 'Spatial wayfinding, architectural monograph, and digital exhibition archive.',
    category: 'Digital Systems',
    year: '2026',
    client: 'Setouchi Architecture Trust',
    location: 'Naoshima, Japan',
    featuredSpan: 'wide',
    imageUrl: brutalistPavilionImg,
    imageAlt: 'Cast concrete coastal architectural pavilion illuminated softly at dusk overlooking calm water',
    summary:
      'A unified spatial identity and web archive built for a cliffside gallery pavilion, translating raw board-formed concrete proportions into responsive editorial typography and ambient exhibition guides.',
    challenge:
      'Visitors needed an unhurried digital companion that echoed the quiet light transitions inside the pavilion without distracting glowing screens or cluttered tour navigation.',
    outcome:
      'Launched an offline-resilient spatial guide and permanent web archive that increased curated exhibition dwell time by 38% across the opening two seasons.',
    deliverables: ['Art Direction', 'Web Exhibition System', 'Physical Wayfinding', 'Exhibition Monograph'],
    specs: [
      { label: 'Format', value: 'Web Archive & Print' },
      { label: 'Grid System', value: '12-Column Swiss Ratio' },
      { label: 'Optics Used', value: '28mm f/2.8 Tilt-Shift' },
    ],
  },
  {
    id: 'resonator-01',
    index: '02',
    title: 'Resonator 01 Instrument',
    subtitle: 'Industrial interface design and tactile synthesis companion.',
    category: 'Digital Systems',
    year: '2025',
    client: 'Audiometric Acoustics',
    location: 'Berlin, Germany',
    featuredSpan: 'standard',
    imageUrl: tactileAudioImg,
    imageAlt: 'Brushed aluminum and matte charcoal minimalist desktop acoustic synthesizer on pale limestone',
    summary:
      'Hardware-software alignment for a machined aluminum desktop synthesizer, uniting rotary encoder detents, OLED waveform micro-typography, and a zero-latency desktop patch librarian.',
    challenge:
      'Compact hardware screens often suffer from illegible parameter abbreviations and disjointed desktop companion apps.',
    outcome:
      'Established a deterministic 1:1 display-to-desktop design language shipped across 6,400 first-edition units worldwide.',
    deliverables: ['Hardware UI System', 'Desktop Companion App', 'Packaging Direction', 'Studio Photography'],
    specs: [
      { label: 'Chassis', value: 'Bead-Blasted 6061 Aluminum' },
      { label: 'Display', value: '128x64 Monochrome OLED' },
      { label: 'Typography', value: 'Tabular Monospace Grid' },
    ],
  },
  {
    id: 'structured-vernacular',
    index: '03',
    title: 'The Structured Vernacular',
    subtitle: '240-page linen-bound architectural monograph and essay series.',
    category: 'Editorial',
    year: '2025',
    client: 'Zurich Architectural Press',
    location: 'Zurich, Switzerland',
    featuredSpan: 'standard',
    imageUrl: monographEditorialImg,
    imageAlt: 'Open linen-bound architectural monograph resting on pale travertine under crisp window shadows',
    summary:
      'Editorial direction, baseline grid architecture, and archival plate sequencing for a hardcover volume examining timber and cast-stone alpine dwellings.',
    challenge:
      'Balancing technical floor plans, elevation drawings, and full-bleed documentary photography across an asymmetrical bilingual layout.',
    outcome:
      'First print run of 3,000 numbered copies sold out within eleven weeks and received a Swiss Federal Design shortlisting.',
    deliverables: ['Book Architecture', 'Typography & Grid', 'Print Production', 'Digital Reader Preview'],
    specs: [
      { label: 'Binding', value: 'Exposed Smyth-Sewn Linen' },
      { label: 'Paper Stock', value: 'Munken Polar Rough 120gsm' },
      { label: 'Edition', value: '3,000 Numbered Copies' },
    ],
  },
  {
    id: 'rain-geometry-tokyo',
    index: '04',
    title: 'Tokyo Rain Studies',
    subtitle: 'Nocturnal architectural street photography series on 35mm.',
    category: 'Photography',
    year: '2024',
    client: 'Independent Commission',
    location: 'Tokyo, Japan',
    featuredSpan: 'standard',
    imageUrl: tokyoRainStudyImg,
    imageAlt: 'Rain-slicked concrete Tokyo alleyway at twilight illuminated by warm paper lantern light',
    summary:
      'An ongoing nocturnal photographic study capturing wet concrete reflections, quiet pedestrian silhouettes, and warm storefront thresholds across residential Tokyo wards.',
    challenge:
      'Preserving natural shadow depth and tungsten warmth in low-light handheld exposures without artificial digital over-sharpening.',
    outcome:
      'Exhibited as 16 archival pigment prints at Nakameguro Gallery and published as a limited silver-gelatin portfolio box.',
    deliverables: ['35mm Documentary Series', 'Darkroom Color Grading', 'Exhibition Curation'],
    specs: [
      { label: 'Camera', value: 'Leica M6 · Summilux 35mm' },
      { label: 'Exposure', value: '1/30s · f/1.4 · ISO 800' },
      { label: 'Print Medium', value: 'Hahnemuhle Photo Rag Baryta' },
    ],
  },
  {
    id: 'swiss-proportion-atlas',
    index: '05',
    title: 'Modular Proportion Atlas',
    subtitle: 'Interactive typographic scale & structural grid specification system.',
    category: 'Editorial',
    year: '2024',
    client: 'Atelier Hassan Internal Research',
    location: 'London, United Kingdom',
    featuredSpan: 'standard',
    svgType: 'grid-specimen',
    imageAlt: 'Architectural proportion and Swiss modular grid study diagram',
    summary:
      'An open design-engineering specification translating classical book-page canons into fluid viewport CSS clamp tokens and balanced multi-column interfaces.',
    challenge:
      'Design systems often drift between static print ratios and responsive web breakpoints, resulting in orphan headlines and inconsistent spatial rhythm.',
    outcome:
      'Adopted by 18 product and editorial teams to standardize typographic hierarchy across web, print, and exhibition surfaces.',
    deliverables: ['Design Tokens', 'Editorial Specification', 'Interactive Type Calculator'],
    specs: [
      { label: 'Ratio Base', value: '1.250 Major Third' },
      { label: 'Measure', value: '65ch Optimal Prose' },
      { label: 'License', value: 'Open Studio Reference' },
    ],
  },
  {
    id: 'meridian-wayfinding',
    index: '06',
    title: 'Meridian Acoustic Telemetry',
    subtitle: 'Architectural soundscape calibration console for cultural halls.',
    category: 'Digital Systems',
    year: '2024',
    client: 'Barbican Acoustic Lab',
    location: 'London, United Kingdom',
    featuredSpan: 'wide',
    svgType: 'acoustic-diagram',
    imageAlt: 'Minimalist acoustic wave resonance and architectural hall calibration schematic',
    summary:
      'A high-clarity spatial calibration interface enabling sound engineers to measure reverberation decay across timber and concrete auditorium surfaces in real time.',
    challenge:
      'Legacy acoustic measurement software buried critical octave-band decay curves beneath dense 1990s dialog windows.',
    outcome:
      'Reduced pre-concert room calibration time from 45 minutes to 14 minutes with zero visual fatigue in darkened control booths.',
    deliverables: ['Product Architecture', 'Data Visualization System', 'Frontend Engineering'],
    specs: [
      { label: 'Resolution', value: '1/3 Octave Real-Time' },
      { label: 'Contrast Mode', value: 'WCAG AA Low-Glare' },
      { label: 'Latency Budget', value: 'Under 16ms Frame Time' },
    ],
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    number: '01.',
    title: 'Product & Spatial Systems',
    summary: 'Structuring complex software, hardware companions, and architectural interfaces with calm precision.',
    detail:
      'Every system begins by stripping away decorative noise until only legible hierarchy, spatial rhythm, and responsive state remain. From industrial instrument displays to multi-screen cultural platforms, architecture dictates every pixel.',
    capabilities: ['Design Systems & Token Architecture', 'Hardware-Software Interfaces', 'Interactive Prototyping', 'Accessibility Audits'],
  },
  {
    number: '02.',
    title: 'Editorial Art Direction',
    summary: 'Printed monographs, digital essays, and visual identities rooted in Swiss typographic discipline.',
    detail:
      'Working closely with architectural practices, museums, and independent publishers to sequence photography, long-form prose, and technical drawings into enduring books and reading environments.',
    capabilities: ['Monograph & Book Design', 'Identity Systems', 'Custom Grid Frameworks', 'Print Production Supervision'],
  },
  {
    number: '03.',
    title: 'Frontend Architecture',
    summary: 'Production-grade TypeScript and React engineering built with strict motion and latency budgets.',
    detail:
      'Design intent survives only when engineered with care. I build full-stack web experiences directly in code—prioritizing compositor-only motion, semantic markup, and fast, resilient delivery.',
    capabilities: ['React & TypeScript Engineering', 'Micro-Interaction Choreography', 'SVG Data Visualization', 'Performance Optimization'],
  },
  {
    number: '04.',
    title: 'Documentary Photography',
    summary: 'Medium-format and 35mm visual studies of light, material texture, and quiet urban geometry.',
    detail:
      'Commissioned architectural documentation and personal visual essays capturing spaces during transitional hours—when concrete, timber, and rain reveal honest surface character.',
    capabilities: ['Architectural Documentation', 'Editorial Portraits', 'Exhibition Curation', 'Archival Pigment Printing'],
  },
];

export const JOURNAL_ESSAYS: JournalEssay[] = [
  {
    id: 'quiet-interfaces',
    number: 'Note 01',
    title: 'Against Decorative Clutter in Digital Craft',
    topic: 'Systems',
    date: 'November 2026',
    readTime: '4 min read',
    excerpt:
      'Why removing synthetic status indicators, pill enclosures, and ornament restores trust between tool and practitioner.',
    paragraphs: [
      'Most modern software arrives loud. Before a user reads a single sentence or completes a core action, interfaces compete for attention with pulsing indicators, rounded category capsules, and superfluous dashboards pretending to measure craft.',
      'In physical architecture, silence is not the absence of detail—it is the result of resolved joints. When a timber beam meets cast concrete without an unnecessary trim piece, the room feels calmer because every visible line performs structural work.',
      'Digital systems deserve the same discipline. When we replace decorative borders with deliberate whitespace and reserve high-contrast accent color strictly for primary intent, users navigate faster and retain what matters.',
    ],
  },
  {
    id: 'light-and-concrete',
    number: 'Note 02',
    title: 'Measuring Daylight on Board-Formed Concrete',
    topic: 'Photography',
    date: 'September 2026',
    readTime: '5 min read',
    excerpt:
      'Field observations from three mornings photographing coastal pavilions across the Seto Inland Sea.',
    paragraphs: [
      'Board-formed concrete behaves differently from hour to hour. Under flat midday overcast, the grain of the cedar formwork flattens into an even cool grey; twenty minutes before sunset, grazing blue-hour light turns every timber knot into subtle topography.',
      'Shooting with a manual 35mm prime forces patience. Rather than chasing dramatic wide-angle distortion, standing back and letting vertical mullions align with the frame edge preserves the quiet stillness of the building.',
      'The resulting photographs serve as more than documentation—they become the tonal palette for every digital exhibition surface built afterward.',
    ],
  },
  {
    id: 'typography-as-architecture',
    number: 'Note 03',
    title: 'Typographic Proportions Across Print and Screen',
    topic: 'Editorial',
    date: 'July 2026',
    readTime: '6 min read',
    excerpt:
      'Translating classic book-page margins and tabular numeral alignment into fluid browser viewports.',
    paragraphs: [
      'Print designers spent centuries refining line measure—roughly sixty-five characters per line—because the human eye fatigues when scanning excessively wide columns or jumping rapidly across narrow ones.',
      'On the web, fluid layouts often abandon measure entirely in favor of edge-to-edge card grids. Treating the browser canvas like an architectural plan—anchoring prose columns while letting photography breathe to full structural width—creates immediate editorial clarity.',
      'Pairing an expressive geometric display face with restrained sans-serif prose and strict tabular numerals ensures that headlines carry presence while data remains effortlessly scannable.',
    ],
  },
];
