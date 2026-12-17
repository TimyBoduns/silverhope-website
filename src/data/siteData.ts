import type {
  ContactMethod,
  PageRoute,
  PillarItem,
  PortfolioFilter,
  ProcessStep,
  ProjectItem,
  ServiceItem,
  Testimonial,
} from '../types';

export const BUSINESS = {
  name: 'SilverHope',
  tagline: 'Crafting Strength. Building Trust.',
  structure: 'Individually owned welding and metal fabrication business',
  locationShort: 'Ijede, Ikorodu, Lagos State',
  locationFull: 'Ijede, Ikorodu, Lagos State, Nigeria',
  phoneDisplay: '0802 235 5917',
  phoneRaw: '08022355917',
  phoneIntl: '+2348022355917',
  whatsappDisplay: '+234 802 235 5917',
  whatsappDigits: '2348022355917',
  email: 'silverhope123@gmail.com',
  telHref: 'tel:+2348022355917',
  emailHref: 'mailto:silverhope123@gmail.com',
  whatsappBaseHref: 'https://wa.me/2348022355917',
} as const;

export const HERO_MEDIA = {
  src: '/assets/aistudio/IMG-20261216-WA0045_69df3ded.jpg',
  alt: 'Custom bronze-finished double entrance gate with curved embossed panels and louvered slats fabricated by SilverHope',
  width: 1080,
  height: 810,
} as const;

export const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'SilverHope | Welding & Metal Fabrication in Ikorodu, Lagos',
    description:
      'SilverHope delivers custom security doors, iron entrance gates, railings, and welding services in Ijede, Ikorodu, Lagos. Request a quote via WhatsApp.',
  },
  about: {
    title: 'About SilverHope | Welding Services in Ijede, Ikorodu',
    description:
      'Learn about SilverHope, an individually owned welding and metal fabrication brand serving homes and businesses in Ijede, Ikorodu, and Lagos State.',
  },
  services: {
    title: 'Welding & Metal Fabrication Services | SilverHope Lagos',
    description:
      'Explore iron gates, security doors, window burglar-proofing, staircase railings, roofing structures, industrial welding, repairs, and custom metalwork.',
  },
  projects: {
    title: 'Completed Projects Gallery | SilverHope Iron Gates & Doors',
    description:
      'Browse real photographs of SilverHope security doors, entrance gates, decorative gates, custom steel frames, and welded metalwork in Lagos.',
  },
  contact: {
    title: 'Contact & Request a Quote | SilverHope Ikorodu, Lagos',
    description:
      'Contact SilverHope in Ijede, Ikorodu, Lagos via WhatsApp, phone, or email, or prepare a quotation request for your welding or fabrication project.',
  },
};

export const NAV_ITEMS: { route: PageRoute; label: string; href: string }[] = [
  { route: 'home', label: 'Home', href: '#/' },
  { route: 'about', label: 'About', href: '#/about' },
  { route: 'services', label: 'Services', href: '#/services' },
  { route: 'projects', label: 'Projects', href: '#/projects' },
  { route: 'contact', label: 'Contact', href: '#/contact' },
];

export const PORTFOLIO_FILTERS: PortfolioFilter[] = [
  'All',
  'Security Doors',
  'Entrance Gates',
  'Decorative Gates',
  'Custom Metal Fabrication',
  'Welding Projects',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'textured-black-embossed-gate',
    title: 'Textured Black Embossed Double Gate',
    primaryCategory: 'Entrance Gates',
    categories: ['Entrance Gates', 'Decorative Gates'],
    image: '/assets/aistudio/IMG-20261216-WA0044_eee24fd9.jpg',
    alt: 'Installed heavy-duty textured charcoal-black double entrance gate with floral diamond embossed steel, gold rosettes, and spear finials',
    width: 810,
    height: 1080,
    orientation: 'portrait',
    finish: 'Textured charcoal-black with gold-painted accents',
    summary:
      'Installed double-leaf residential compound gate built with embossed diamond-pattern sheeting, recessed twin center panels, upper ventilation grilles, integrated pedestrian access, gold-tipped pull handles, and spear-top finials.',
    relatedService: 'Iron Gates and Security Doors',
    featured: true,
  },
  {
    id: 'silver-double-entrance-gate',
    title: 'Metallic Silver Double Entrance Gate',
    primaryCategory: 'Entrance Gates',
    categories: ['Entrance Gates'],
    image: '/assets/aistudio/IMG-20261216-WA0032_a9f7c1f8.jpg',
    alt: 'Textured metallic silver double entrance gate with dark charcoal ribbed panels, gold handles, and gold top finials',
    width: 1080,
    height: 810,
    orientation: 'landscape',
    finish: 'Hammered silver-grey with charcoal panels and gold handles',
    summary:
      'Double entrance gate featuring a textured silver-grey finish, contrasting dark stepped-panel inserts, horizontal slatted upper vents, an integrated side pedestrian door, and ornamental top finials.',
    relatedService: 'Iron Gates and Security Doors',
    featured: true,
  },
  {
    id: 'bronze-louvered-double-gate',
    title: 'Bronze Louvered Double Entrance Gate',
    primaryCategory: 'Entrance Gates',
    categories: ['Entrance Gates', 'Decorative Gates'],
    image: '/assets/aistudio/IMG-20261216-WA0035_bc3649ef.jpg',
    alt: 'Bronze-finished double entrance gate with curved embossed diamond-weave panels, louvered slats, and brass-toned medallions',
    width: 1080,
    height: 810,
    orientation: 'landscape',
    finish: 'Warm bronze-brown with gold-highlighted slats and medallions',
    summary:
      'Wide double compound gate combining curved embossed diamond-weave inserts, horizontal louvered bars, raised circular decorative medallions, upper transom vents, and a built-in pedestrian gate leaf.',
    relatedService: 'Iron Gates and Security Doors',
    featured: true,
  },
  {
    id: 'charcoal-copper-security-door',
    title: 'Charcoal & Copper-Tone Security Door',
    primaryCategory: 'Security Doors',
    categories: ['Security Doors'],
    image: '/assets/aistudio/IMG-20261216-WA0030_ee96c03d.jpg',
    alt: 'Dark charcoal steel security door with five curved copper-toned horizontal recessed panels',
    width: 810,
    height: 1080,
    orientation: 'portrait',
    finish: 'Matte charcoal frame with warm copper-toned panel highlights',
    summary:
      'Single-leaf reinforced steel security door featuring a stepped outer perimeter frame, five recessed curved horizontal panels finished in warm copper tones, and pre-cut lock mortise points.',
    relatedService: 'Iron Gates and Security Doors',
    featured: true,
  },
  {
    id: 'arched-scrollwork-compound-gate',
    title: 'Arched Scrollwork Compound Gate',
    primaryCategory: 'Decorative Gates',
    categories: ['Decorative Gates', 'Entrance Gates'],
    image: '/assets/aistudio/IMG-20261216-WA0039_76c758e7.jpg',
    alt: 'Installed dark brown and black double iron gate with arched scrollwork crest, vertical security bars, and gold spiral motifs',
    width: 1080,
    height: 810,
    orientation: 'landscape',
    finish: 'Deep espresso-black with gold spiral accents',
    summary:
      'Installed double entrance gate pairing solid lower steel plates and embossed side panels with open vertical viewing bars, horizontal top transoms, gold-painted spiral details, and a curved scrollwork crest.',
    relatedService: 'Iron Gates and Security Doors',
    featured: true,
  },
  {
    id: 'brushed-silver-security-door',
    title: 'Brushed Steel Security Door',
    primaryCategory: 'Security Doors',
    categories: ['Security Doors', 'Custom Metal Fabrication', 'Welding Projects'],
    image: '/assets/aistudio/IMG-20261216-WA0031_d38444f7.jpg',
    alt: 'Unpainted brushed metallic silver steel security door with stepped horizontal recessed panels in the workshop',
    width: 810,
    height: 1080,
    orientation: 'portrait',
    finish: 'Brushed metallic steel (pre-paint / raw finish)',
    summary:
      'Heavy-gauge fabricated steel door with a clean stepped border and concave horizontal panel sections, photographed after grinding and surface preparation.',
    relatedService: 'Metal Fabrication',
    featured: true,
  },
  {
    id: 'hammered-green-scrollwork-gate',
    title: 'Hammered Green Scrollwork Gate',
    primaryCategory: 'Decorative Gates',
    categories: ['Decorative Gates'],
    image: '/assets/aistudio/IMG-20261216-WA0034_4d4e8431.jpg',
    alt: 'Double iron gate in hammered forest-green finish with diamond-plate lower panels and ornate upper scrollwork grille',
    width: 1080,
    height: 810,
    orientation: 'landscape',
    finish: 'Hammered forest-green',
    summary:
      'Ornamental double gate constructed with textured diamond-plate lower privacy sheets and framed upper sections filled with symmetrical wrought-iron scrollwork, complete with a matching side pedestrian entrance.',
    relatedService: 'Custom Metalwork',
  },
  {
    id: 'welded-steel-railing-panel',
    title: 'Welded Steel Fence & Railing Panel',
    primaryCategory: 'Custom Metal Fabrication',
    categories: ['Custom Metal Fabrication', 'Welding Projects'],
    image: '/assets/aistudio/IMG-20261216-WA0043_c873545c.jpg',
    alt: 'Raw welded steel fence and railing section with vertical rectangular bars, decorative scroll inserts, and multi-point top spikes',
    width: 1080,
    height: 810,
    orientation: 'landscape',
    finish: 'Raw welded mild steel (prior to priming and painting)',
    summary:
      'Fabricated security railing and perimeter fence panel combining evenly spaced vertical hollow-section bars, hand-fitted decorative scroll inserts, and multi-point top security spikes.',
    relatedService: 'Custom Metalwork',
  },
  {
    id: 'tubular-steel-tank-stand',
    title: 'Tubular Steel Tank Stand Frame',
    primaryCategory: 'Welding Projects',
    categories: ['Welding Projects', 'Custom Metal Fabrication'],
    image: '/assets/aistudio/IMG-20261216-WA0041_2cc52bd5.jpg',
    alt: 'Welded silver-coated tubular steel water tank stand and structural support frame in the workshop yard',
    width: 810,
    height: 1080,
    orientation: 'portrait',
    finish: 'Grey-primed / silver-coated tubular steel',
    summary:
      'Welded structural pipe frame engineered with a cross-braced top grid and long support legs for elevated storage and utility installation.',
    relatedService: 'Metal Fabrication',
  },
  {
    id: 'hammered-gate-lock-detail',
    title: 'Gate Lock, Bolt & Scrollwork Detail',
    primaryCategory: 'Welding Projects',
    categories: ['Welding Projects', 'Decorative Gates'],
    image: '/assets/aistudio/IMG-20261216-WA0033_beaf8555.jpg',
    alt: 'Close-up of hammered green iron gate showing welded scrollwork, enclosed lock housing, sliding barrel bolt, and angled steel handle',
    width: 810,
    height: 1080,
    orientation: 'portrait',
    finish: 'Hammered forest-green',
    summary:
      'Close-up view highlighting clean weld seams, custom-fitted lock housing, sliding barrel bolt with padlock loop, angled pull handle, and curved scrollwork joins.',
    relatedService: 'Custom Metalwork',
  },
  {
    id: 'embossed-scroll-security-door',
    title: 'Embossed Scroll Security Door',
    primaryCategory: 'Security Doors',
    categories: ['Security Doors'],
    image: '/assets/aistudio/IMG-20261216-WA0042_365e30d3.jpg',
    alt: 'Tan-finished embossed steel security door with curved swirl relief pattern, heavy hinges, and sliding latch',
    width: 810,
    height: 1080,
    orientation: 'portrait',
    finish: 'Warm tan / light bronze metallic coat',
    summary:
      'Steel entrance door pressed with a sweeping ornamental scroll and textured crescent motif, fitted with weld-on hinges, mounting lugs, and a top sliding barrel bolt.',
    relatedService: 'Iron Gates and Security Doors',
  },
  {
    id: 'diamond-quilt-security-door',
    title: 'Diamond-Quilt Embossed Security Door',
    primaryCategory: 'Security Doors',
    categories: ['Security Doors'],
    image: '/assets/aistudio/IMG-20261216-WA0040_f87d258e.jpg',
    alt: 'Close-up of brown-finished steel security door featuring an arched diamond-quilt embossed center panel and top bolt',
    width: 810,
    height: 1080,
    orientation: 'portrait',
    finish: 'Satin brown paint finish',
    summary:
      'Reinforced steel door panel embossed with a raised arched diamond-quilt pattern and decorative floral scrollwork across the upper and lower borders, fitted with a top security bolt.',
    relatedService: 'Iron Gates and Security Doors',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'metal-fabrication',
    index: '01',
    name: 'Metal Fabrication',
    shortDescription:
      'Cutting, shaping, bending, and assembling mild and tubular steel into dependable residential, commercial, and utility structures.',
    fullDescription:
      'From overhead water tank stands to heavy support frames and custom steel enclosures, we fabricate metal components cut and aligned to the exact measurements of your site.',
    applications: ['Water tank stands', 'Steel frames & brackets', 'Generator cages', 'Support structures'],
    image: '/assets/aistudio/IMG-20261216-WA0041_2cc52bd5.jpg',
    imageAlt: 'Welded tubular steel structural tank stand frame fabricated by SilverHope',
    relatedCategory: 'Custom Metal Fabrication',
  },
  {
    id: 'iron-gates-security-doors',
    index: '02',
    name: 'Iron Gates and Security Doors',
    shortDescription:
      'Solid and decorative entrance gates, pedestrian gates, and reinforced steel security doors built for lasting protection and curb appeal.',
    fullDescription:
      'We construct single and double-leaf compound gates, sliding or swinging entrances, and embossed or modern panelled steel doors finished with protective primers and your preferred paint style.',
    applications: ['Double compound gates', 'Pedestrian wicket doors', 'Reinforced steel doors', 'Lock boxes & bolts'],
    image: '/assets/aistudio/IMG-20261216-WA0044_eee24fd9.jpg',
    imageAlt: 'Installed textured charcoal-black double entrance gate with gold accents by SilverHope',
    relatedCategory: 'Entrance Gates',
  },
  {
    id: 'window-burglar-proofing',
    index: '03',
    name: 'Window Burglar-Proofing',
    shortDescription:
      'Fitted steel window guards and protective grilles fabricated in straightforward grid or decorative patterns to suit your building.',
    fullDescription:
      'Every window opening is measured directly so grilles sit square, anchor cleanly into masonry or frames, and reinforce home and shop security without obstructing natural airflow.',
    applications: ['Residential window grilles', 'Shopfront security bars', 'Doorway protector frames', 'Custom bar spacing'],
  },
  {
    id: 'staircase-railings',
    index: '04',
    name: 'Staircase Railings',
    shortDescription:
      'Interior and exterior metal handrails, balustrades, and balcony railings welded for steady support and clean visual lines.',
    fullDescription:
      'We fabricate straight and angled staircase railings, landing guards, and balcony balustrades with neat welded joints, smooth-ground touchpoints, and optional decorative scrollwork.',
    applications: ['Interior stair handrails', 'Exterior stair balustrades', 'Balcony guardrails', 'Veranda railings'],
  },
  {
    id: 'roofing-structures',
    index: '05',
    name: 'Roofing Structures',
    shortDescription:
      'Welded steel roof trusses, carport canopies, and walkway framing fabricated for reliable overhead support and drainage.',
    fullDescription:
      'Whether covering a residential parking bay, shop extension, courtyard shed, or commercial structure, we weld braced steel trusses and framing ready for roofing sheets.',
    applications: ['Steel roof trusses', 'Carport frames', 'Shed & extension framing', 'Walkway canopy supports'],
  },
  {
    id: 'industrial-welding',
    index: '06',
    name: 'Industrial Welding',
    shortDescription:
      'Heavy-duty arc welding and structural steel joining for workshops, commercial premises, warehouses, and site equipment.',
    fullDescription:
      'We handle practical, load-bearing welding work for businesses and contractors—fabricating and reinforcing heavy frames, platforms, racks, and durable metal fixtures.',
    applications: ['Heavy-duty shelving & racks', 'Structural steel joining', 'Workshop frames & stands', 'Commercial metal fixtures'],
  },
  {
    id: 'general-welding-repairs',
    index: '07',
    name: 'General Welding Repairs',
    shortDescription:
      'Practical restoration and reinforcement for sagging gates, broken hinges, cracked welds, damaged locks, and worn metalwork.',
    fullDescription:
      'Extend the useful life of existing ironwork without full replacement. We re-weld failed joints, replace worn hinges and sliding bolts, straighten bent bars, and patch rusted sections.',
    applications: ['Gate hinge replacement', 'Lock & bolt refitting', 'Cracked weld repair', 'Steel frame reinforcement'],
  },
  {
    id: 'custom-metalwork',
    index: '08',
    name: 'Custom Metalwork',
    shortDescription:
      'Bespoke decorative scrollwork, spiked perimeter fence panels, signage frames, and made-to-order steel pieces crafted to your brief.',
    fullDescription:
      'Share a sketch, reference photo, or practical need—we collaborate directly with you to turn custom metal ideas into solid, cleanly finished pieces tailored to your space.',
    applications: ['Fence & wall-top railings', 'Decorative scroll inserts', 'Custom signage frames', 'One-off steel builds'],
    image: '/assets/aistudio/IMG-20261216-WA0043_c873545c.jpg',
    imageAlt: 'Raw welded steel fence and railing panel with decorative scroll inserts and top spikes',
    relatedCategory: 'Welding Projects',
  },
];

export const WHY_CHOOSE_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Attention to Detail',
    description:
      'From square frames and aligned hinges to clean weld dressing and neatly fitted lock housings, small details shape how a gate or door performs every day.',
  },
  {
    index: '02',
    title: 'Custom Metal Designs',
    description:
      'Whether you prefer restrained modern lines or ornate scrollwork and embossed panels, designs are sized and styled to match your property.',
  },
  {
    index: '03',
    title: 'Professional Workmanship',
    description:
      'Every piece is cut, fitted, and welded with practical strength and clean presentation in mind—built to hold up to daily use.',
  },
  {
    index: '04',
    title: 'Customer-Focused Service',
    description:
      'As an individually owned business, you deal directly with the craftsperson responsible for your job—no middlemen or confusing handoffs.',
  },
  {
    index: '05',
    title: 'Reliable Communication',
    description:
      'Clear discussions on design, measurements, finishing options, and scheduling from your first WhatsApp message through completion.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Share Your Idea',
    description:
      'Send your service need, rough size, location, or a reference design via WhatsApp, phone call, or email.',
  },
  {
    index: '02',
    title: 'Measurement & Quote',
    description:
      'We confirm dimensions, steel style, lock fittings, and paint finish, then provide a clear quotation.',
  },
  {
    index: '03',
    title: 'Workshop Fabrication',
    description:
      'Your piece is measured, cut, welded, fitted with hardware, and prepared with your agreed protective finish.',
  },
  {
    index: '04',
    title: 'Delivery & Fitting',
    description:
      'Completed metalwork is delivered and fitted cleanly, checking alignment, latches, and smooth opening.',
  },
];

/**
 * Genuine customer reviews only.
 * Leave empty until verified feedback is received from real SilverHope clients.
 * Example entry:
 * {
 *   id: 'rev-1',
 *   clientName: 'Full Name',
 *   location: 'Ijede, Ikorodu',
 *   service: 'Iron Gates and Security Doors',
 *   quote: 'Exact words provided by the customer.',
 *   date: 'Month Year',
 * }
 */
export const TESTIMONIALS: Testimonial[] = [];

export const SERVICE_OPTIONS: string[] = [
  ...SERVICES.map((s) => s.name),
  'Other / Multiple Services',
];

export const SERVICE_AREAS: string[] = [
  'Ijede',
  'Ikorodu Town',
  'Igbogbo',
  'Egbin & Surrounding Communities',
  'Imota & Gberigbe',
  'Greater Lagos State (on enquiry)',
];

export function buildQuoteMessage(params: {
  name: string;
  phone: string;
  service: string;
  description: string;
  contactMethod: ContactMethod;
}): string {
  return [
    'Hello SilverHope,',
    '',
    'I would like to request a quote for a welding/metal fabrication project.',
    '',
    `Name: ${params.name.trim() || '[Not provided]'}`,
    `Phone: ${params.phone.trim() || '[Not provided]'}`,
    `Service Required: ${params.service || '[Not selected]'}`,
    `Preferred Contact Method: ${params.contactMethod}`,
    '',
    'Project Description:',
    params.description.trim() || '[Not provided]',
    '',
    'Sent via the SilverHope website.',
  ].join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS.whatsappBaseHref}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `${BUSINESS.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function isValidPhone(value: string): boolean {
  const cleaned = value.replace(/[\s\-().]/g, '');
  return /^\+?\d{7,15}$/.test(cleaned);
}
