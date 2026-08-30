import { PrintProduct, ReviewItem, GallerySample } from '../types';
import heroPressImg from '../assets/images/hero_digital_press_1788081492156.jpg';
import printSampleFanImg from '../assets/images/print_sample_fan_1788081510982.jpg';
import proofingStationImg from '../assets/images/proofing_station_1788081527301.jpg';
import bookStacksImg from '../assets/images/book_stacks_print_1788082915787.jpg';

export const PRINT_PRODUCTS: PrintProduct[] = [
  {
    id: 'magazines',
    name: 'Magazines & Booklets',
    category: 'publishing',
    spec: 'A4 / A5 Multi-page Saddle-Stitched or Perfect Bound',
    stocks: ['130gsm - 170gsm Silk Gloss Text', '250gsm - 300gsm Art Card Cover'],
    finishes: ['Matte / Gloss Cover Lamination', 'Spot UV Varnish', 'Square Spine Saddle Stitch'],
    typicalTurnaround: 'Same day for proofs, 24-48h for full press runs',
    description: 'School magazines, corporate reports, newsletters, bulletin issues, and event brochures printed with high-density toner saturation and razor-sharp text registration.',
    popularQty: '50 - 5,000 copies',
    badge: 'Popular for Schools'
  },
  {
    id: 'flyers',
    name: 'Flyers & Handbills',
    category: 'commercial',
    spec: 'A6, A5, A4, DL single or double sided',
    stocks: ['115gsm, 135gsm, 150gsm Gloss/Silk', '250gsm Art Card'],
    finishes: ['Full bleed precision trim', 'UV gloss coating', 'Creasing/Folding'],
    typicalTurnaround: 'Walk-in & ready within 2-4 hours',
    description: 'High-impact marketing flyers and promotional handouts calibrated for punchy CMYK color accuracy on coated gloss stock.',
    popularQty: '100 - 10,000 pcs'
  },
  {
    id: 'brochures',
    name: 'Brochures & Company Profiles',
    category: 'commercial',
    spec: 'Bi-fold, Tri-fold, Z-fold, Gatefold on A4/A3 spreads',
    stocks: ['170gsm Silk', '250gsm - 300gsm Art Board'],
    finishes: ['Matte thermal lamination', 'Soft-touch velvet', 'Precision score lines'],
    typicalTurnaround: 'Same day to 24h',
    description: 'Multi-panel corporate overviews with calibrated scoring that prevents toner cracking along fold lines.',
    popularQty: '50 - 1,000 copies'
  },
  {
    id: 'eulogies',
    name: 'Eulogies & Funeral Programs',
    category: 'events',
    spec: '4-page, 8-page, 12-page, 16-page stapled or folded booklets',
    stocks: ['150gsm Silk interior', '250gsm - 300gsm Art Card cover'],
    finishes: ['Gloss lamination', 'Silver / Gold foil trim accent', 'Corner staple'],
    typicalTurnaround: 'Urgent priority handling (ready in 2-4 hours)',
    description: 'Respectful, beautifully color-matched memorial service programs with immediate proofing review at our counter.',
    popularQty: '100 - 1,000 copies',
    badge: 'Express Service'
  },
  {
    id: 'certificates',
    name: 'Certificates & Awards',
    category: 'events',
    spec: 'A4 Heavyweight single sheet with micro-trim edges',
    stocks: ['250gsm - 350gsm Ivory Board', 'Conqueror Textured', 'Parchment Bond'],
    finishes: ['Metallic Foil Stamping (Gold/Silver)', 'Embossing', 'Serial Numbering'],
    typicalTurnaround: 'Same day',
    description: 'High school graduation certificates, training course awards, academic diplomas, and institutional recognition sheets with rich black toner and vivid seal replication.',
    popularQty: '25 - 2,500 pcs',
    badge: 'Institutional Grade'
  },
  {
    id: 'book-covers',
    name: 'Book Covers & Course Texts',
    category: 'publishing',
    spec: 'Wrap-around covers with calculated spine width & 5mm hinge score',
    stocks: ['300gsm - 350gsm Art Card', 'One-sided Coated Board (C1S)'],
    finishes: ['Heavy thermal matte or gloss lamination', 'Spot gloss on title'],
    typicalTurnaround: '24 hours',
    description: 'KCSE revision guides, poetry anthologies, novels, and educational course books engineered for tough spine adhesion and long shelf life.',
    popularQty: '50 - 3,000 books'
  },
  {
    id: 'vouchers',
    name: 'Vouchers & Gift Coupons',
    category: 'commercial',
    spec: 'DL or custom size with tear-off perforated stubs',
    stocks: ['150gsm Bond', '250gsm Art Card', 'Textured Linen'],
    finishes: ['Sequential numbering', 'Micro-perforation line', 'Security tinting'],
    typicalTurnaround: 'Same day',
    description: 'Retail discount vouchers, raffle ticket books, meal coupons, and entry passes bound in handy pads with counterfoils.',
    popularQty: '100 - 5,000 pcs'
  },
  {
    id: 'stickers',
    name: 'Stickers & Product Labels',
    category: 'commercial',
    spec: 'Kiss-cut sheets, individual die-cuts, round, square, or custom shape',
    stocks: ['Gloss Vinyl', 'Matte Paper Adhesive', 'Water-resistant Polypropylene'],
    finishes: ['UV coat protection', 'Split-back liner for easy peel'],
    typicalTurnaround: 'Same day to 24h',
    description: 'Packaging labels for food jars, cosmetic bottles, shipping cartons, and branded seal stickers with crisp micro-type legibility.',
    popularQty: '100 - 10,000 pcs'
  },
  {
    id: 'envelopes',
    name: 'Branded Envelopes',
    category: 'stationery',
    spec: 'DL (Office), C5 (A5), C4 (A4) pocket or wallet flap',
    stocks: ['90gsm - 120gsm Executive White Bond', 'Manila Kraft'],
    finishes: ['Full bleed face print', 'Peel & seal strip', 'Window / Non-window'],
    typicalTurnaround: '24 hours',
    description: 'Formal corporate correspondence envelopes with crisp logo placement and edge-to-edge return address branding.',
    popularQty: '250 - 5,000 pcs'
  },
  {
    id: 'letterhead',
    name: 'Official Letterhead',
    category: 'stationery',
    spec: 'Standard A4 (210 x 297mm) single sided',
    stocks: ['80gsm Bond', '100gsm Conqueror High-White', '120gsm Executive Bond'],
    finishes: ['Laser/Inkjet printer compatible inks', 'Watermark simulation'],
    typicalTurnaround: 'Same day',
    description: 'Laser-safe letterhead papers that feed seamlessly through office desktop printers without toner ghosting or curling.',
    popularQty: '250 - 5,000 sheets'
  },
  {
    id: 'menus',
    name: 'Restaurant & Bar Menus',
    category: 'commercial',
    spec: 'A4, A3, Tri-fold, or Multi-page Table Tent cards',
    stocks: ['300gsm - 350gsm Heavy Art Board', 'Synthetic Tear-Proof Paper'],
    finishes: ['Heavy-duty encapsulated waterproof lamination (125 mic)', 'Creased hinge'],
    typicalTurnaround: 'Same day',
    description: 'Spill-resistant, wipe-clean dining menus and beverage price lists crafted for daily high-traffic hospitality use.',
    popularQty: '10 - 200 copies'
  },
  {
    id: 'calendars',
    name: 'Calendars (Wall & Desk)',
    category: 'stationery',
    spec: 'A2/A3 Wall hanging with tin rimming / Wire-O; A5 Tent Desk Calendars',
    stocks: ['150gsm - 200gsm Gloss/Silk Art Paper', 'Rigid 700gsm Chipboard Tent Base'],
    finishes: ['Wire-O binding with thumb-cut hanger', 'Full gloss lamination'],
    typicalTurnaround: '24 - 48 hours',
    description: '12-month corporate gift calendars, church yearbooks, and commercial desk planners with accurate date grids and high-vibrancy brand photos.',
    popularQty: '50 - 2,000 units'
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Metrine Nyongesa',
    role: 'School Administrator',
    rating: 5,
    date: 'Verified Google Review',
    text: 'A sure place to Design and Print Certificates for your school or organization. Fast turnaround, crisp font sharpness, and the stock weight they suggested was sturdy and premium.',
    verified: true,
    projectType: 'Academic Certificates & Awards'
  },
  {
    id: 'rev-2',
    author: 'Samuel Agonda',
    role: 'Educational Author & Publisher',
    rating: 5,
    date: 'Verified Google Review',
    text: 'Printed our KCSE revision guides and English study bulletins here. Having the press right in the room means you inspect the color proof before the entire batch runs. Zero misalignment.',
    verified: true,
    projectType: 'Book Publishing & Course Textbooks'
  },
  {
    id: 'rev-3',
    author: 'David Mwangi',
    role: 'Corporate Communications Director',
    rating: 5,
    date: 'Verified Google Review',
    text: 'Dropped off our annual report files in the morning on USB stick after walking in from Khoja roundabout. Proof was signed off by 11 AM and 300 saddle-stitched booklets were boxed by 4 PM.',
    verified: true,
    projectType: 'Annual Reports & Booklets'
  },
  {
    id: 'rev-4',
    author: 'Faith Chebet',
    role: 'Events Coordinator',
    rating: 5,
    date: 'Verified Google Review',
    text: 'Handled our memorial funeral programs on urgent notice with absolute care. The photo color calibration was vibrant, no banding, and the team at Globe View Plaza stayed late to finish.',
    verified: true,
    projectType: 'Express Eulogy Booklets'
  }
];

export const GALLERY_SAMPLES: GallerySample[] = [
  {
    id: 'gal-1',
    title: 'School Bulletin & Annual Magazine',
    category: 'Publishing',
    specs: 'A4, 150gsm Silk Interior, 300gsm Gloss Laminated Cover, Saddle-Stitch',
    rotation: -2.5,
    imageUrl: printSampleFanImg,
    caption: 'Clean page imposition, sharp photo saturation, zero bleed offset.'
  },
  {
    id: 'gal-2',
    title: 'Production Digital Press in Action',
    category: 'Shop Floor',
    specs: 'Heavy paper feed trays, inline booklet finisher, CMYK toner calibration',
    rotation: 1.5,
    imageUrl: heroPressImg,
    caption: 'Our in-house production press at Globe View Plaza Room F3.'
  },
  {
    id: 'gal-3',
    title: 'Hand Proofing & Collation Station',
    category: 'Quality Control',
    specs: '100% manual sheet inspection under balanced 5000K illumination',
    rotation: -1,
    imageUrl: proofingStationImg,
    caption: 'Every job is proofed before volume press run to verify registration and trim.'
  },
  {
    id: 'gal-4',
    title: 'KCSE Revision Series & Book Stacks',
    category: 'Educational',
    specs: '300gsm C1S Art Card Cover, Gloss Laminate, Perfect Bound Spines',
    rotation: 2,
    imageUrl: bookStacksImg,
    caption: 'Palletized book orders packaged for distribution across Kenya.'
  }
];
