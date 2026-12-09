import React, { useState } from 'react';
import { ShoppingBag, X, ShieldCheck, Upload, CreditCard, Sparkles, Filter, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LocalizedText {
  DE: string;
  EN: string;
}

interface ProductItem {
  id: string;
  name: LocalizedText;
  category: 'prendas' | 'accesorios' | 'optica' | 'packaging';
  categoryLabel: LocalizedText;
  price: number; // in CHF
  unit: LocalizedText;
  imageUrl: string;
  techniques: { DE: string; EN: string }[];
  description: LocalizedText;
  sizes?: LocalizedText[];
  colors?: { name: LocalizedText; hex: string }[];
  minQuantity: number;
}

const PRODUCTS: ProductItem[] = [
  {
    id: 'p-1',
    name: {
      DE: 'Heavyweight Cotton T-Shirt 240g',
      EN: 'Heavyweight Cotton T-Shirt 240g'
    },
    category: 'prendas',
    categoryLabel: { DE: 'TEXTIL & STICKEREI', EN: 'APPAREL & EMBROIDERY' },
    price: 35,
    unit: { DE: 'Stk.', EN: 'pc' },
    imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop',
    techniques: [
      { DE: 'DTF HD Textildruck', EN: 'DTF HD Print' },
      { DE: 'Direktstickerei / 3D-Stick', EN: 'Direct / 3D Embroidery' },
      { DE: 'Textil-Transferfolie', EN: 'Textile Cut Vinyl' }
    ],
    description: {
      DE: '100% gekämmte Baumwolle mit hohem Flächengewicht (240g/m²). Editorial Boxy Fit, höchste Waschbeständigkeit für Druck und Stickerei.',
      EN: '100% combed heavyweight cotton (240gsm). Editorial boxy fit with superior softness and wash durability for print and embroidery.'
    },
    sizes: [
      { DE: 'S', EN: 'S' },
      { DE: 'M', EN: 'M' },
      { DE: 'L', EN: 'L' },
      { DE: 'XL', EN: 'XL' },
      { DE: 'XXL', EN: 'XXL' }
    ],
    colors: [
      { name: { DE: 'Kohlschwarz', EN: 'Carbon Black' }, hex: '#111111' },
      { name: { DE: 'Schneeweiss', EN: 'Snow White' }, hex: '#FFFFFF' },
      { name: { DE: 'Editorial Cream', EN: 'Editorial Cream' }, hex: '#F3EFE0' },
      { name: { DE: 'Washed Grey', EN: 'Washed Grey' }, hex: '#4A4A4A' }
    ],
    minQuantity: 1
  },
  {
    id: 'p-2',
    name: {
      DE: 'Oversized Hoodie 380g',
      EN: 'Oversized Hoodie 380g'
    },
    category: 'prendas',
    categoryLabel: { DE: 'TEXTIL & STICKEREI', EN: 'APPAREL & EMBROIDERY' },
    price: 65,
    unit: { DE: 'Stk.', EN: 'pc' },
    imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
    techniques: [
      { DE: 'Premium-Stickerei / 3D-Stick', EN: 'Premium / 3D Embroidery' },
      { DE: 'DTF Full Color HD', EN: 'DTF Full Color HD' },
      { DE: 'Flock-Samtfolie', EN: 'Velvet Flock Vinyl' }
    ],
    description: {
      DE: 'Schwerer Bio-Baumwoll-Fleece (380g/m²). Doppellagige Kapuze, perfekter Stand für Brust- und Rückenstickereien sowie DTF-Druck.',
      EN: 'Heavy brushed organic cotton fleece (380gsm). Double-layered hood engineered for crisp chest/back embroidery and full-color DTF prints.'
    },
    sizes: [
      { DE: 'S', EN: 'S' },
      { DE: 'M', EN: 'M' },
      { DE: 'L', EN: 'L' },
      { DE: 'XL', EN: 'XL' }
    ],
    colors: [
      { name: { DE: 'Kohlschwarz', EN: 'Carbon Black' }, hex: '#111111' },
      { name: { DE: 'Editorial Cream', EN: 'Editorial Cream' }, hex: '#F3EFE0' },
      { name: { DE: 'Botanisch Grün', EN: 'Botanic Green' }, hex: '#2A3B2C' }
    ],
    minQuantity: 1
  },
  {
    id: 'p-3',
    name: {
      DE: 'Eco Cotton Tote Bag 300g "Laura"',
      EN: 'Eco Cotton Tote Bag 300g "Laura"'
    },
    category: 'accesorios',
    categoryLabel: { DE: 'ACCESSOIRES', EN: 'ACCESSORIES' },
    price: 18,
    unit: { DE: 'Stk.', EN: 'pc' },
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1000&auto=format&fit=crop',
    techniques: [
      { DE: 'Besticktes Logo', EN: 'Embroidered Logo' },
      { DE: 'DTF HD Eco-Friendly', EN: 'DTF HD Eco-Friendly' },
      { DE: 'Textil-Transferfolie', EN: 'Textile Cut Vinyl' }
    ],
    description: {
      DE: 'Gekämmter 300g/m² Baumwoll-Canvas. Verstärkte 70cm-Henkel, großzügiges Format und langlebige Veredelung.',
      EN: 'Combed 300gsm organic cotton canvas. Reinforced 70cm handles, spacious editorial format, and durable print or embroidery.'
    },
    sizes: [{ DE: 'Einheitsgrösse (38x42cm)', EN: 'One Size (38x42cm)' }],
    colors: [
      { name: { DE: 'Natur Rohweiss', EN: 'Natural Ecru' }, hex: '#EAE6DF' },
      { name: { DE: 'Kohlschwarz', EN: 'Carbon Black' }, hex: '#111111' }
    ],
    minQuantity: 5
  },
  {
    id: 'p-4',
    name: {
      DE: 'Edelstahl-Thermosflasche 750ml',
      EN: 'Insulated Stainless Bottle 750ml'
    },
    category: 'accesorios',
    categoryLabel: { DE: 'ACCESSOIRES', EN: 'ACCESSORIES' },
    price: 28,
    unit: { DE: 'Stk.', EN: 'pc' },
    imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=1000&auto=format&fit=crop',
    techniques: [
      { DE: 'Präzisions-Lasergravur', EN: 'Precision Laser Engraving' },
      { DE: 'Thermofolie', EN: 'Thermal Adhesive Vinyl' }
    ],
    description: {
      DE: 'Doppelwandiger 18/8 Edelstahl mit Vakuumisolierung. Hält Getränke 24h kalt und 12h heiss.',
      EN: 'Double-wall 18/8 stainless steel with vacuum insulation. Keeps drinks cold for 24h and hot for 12h.'
    },
    sizes: [{ DE: '750ml', EN: '750ml' }],
    colors: [
      { name: { DE: 'Mattschwarz', EN: 'Matte Black' }, hex: '#1C1C1C' },
      { name: { DE: 'Gebürsteter Stahl', EN: 'Brushed Steel' }, hex: '#C0C0C0' },
      { name: { DE: 'Schneeweiss', EN: 'Snow White' }, hex: '#FFFFFF' }
    ],
    minQuantity: 1
  },
  {
    id: 'p-5',
    name: {
      DE: 'Autoren-Sonnenbrillen & Fassungen',
      EN: 'Signature Sunglasses & Frames'
    },
    category: 'optica',
    categoryLabel: { DE: 'OPTIK', EN: 'OPTICS' },
    price: 85,
    unit: { DE: 'Stk.', EN: 'pc' },
    imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop',
    techniques: [
      { DE: 'Bügel-Lasergravur', EN: 'Temple Laser Engraving' },
      { DE: 'Linsen-Branding & Etui', EN: 'Lens Branding & Case' }
    ],
    description: {
      DE: 'Handgefertigtes italienisches Zellulose-Acetat. UV400 Kategorie 3 Gläser mit personalisierter Gravur.',
      EN: 'Hand-assembled Italian cellulose acetate. UV400 Category 3 lenses with custom temple engraving.'
    },
    sizes: [{ DE: 'Unisex Standard', EN: 'Unisex Standard' }],
    colors: [
      { name: { DE: 'Klassisch Schildpatt', EN: 'Classic Tortoise' }, hex: '#4A2E16' },
      { name: { DE: 'Tiefschwarz', EN: 'Jet Black' }, hex: '#111111' },
      { name: { DE: 'Amber Transparent', EN: 'Transparent Amber' }, hex: '#D4A359' }
    ],
    minQuantity: 1
  },
  {
    id: 'p-6',
    name: {
      DE: 'Premium Packaging & Geschenkbox',
      EN: 'Premium Packaging & Presentation Box'
    },
    category: 'packaging',
    categoryLabel: { DE: 'PACKAGING', EN: 'PACKAGING' },
    price: 22,
    unit: { DE: 'Stk.', EN: 'pc' },
    imageUrl: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?q=80&w=1000&auto=format&fit=crop',
    techniques: [
      { DE: 'Gold-/Silber-Heissprägung', EN: 'Gold/Silver Foil Stamping' },
      { DE: 'HD Offsetdruck', EN: 'HD Offset Printing' }
    ],
    description: {
      DE: 'Fester Mikrowell-Kraftkarton mit Magnetverschluss und massgeschneidertem Markenlayout.',
      EN: 'Rigid micro-flute kraft board with magnetic closure and bespoke brand presentation.'
    },
    sizes: [
      { DE: 'Box Medium (30x20x10cm)', EN: 'Medium Box (30x20x10cm)' },
      { DE: 'Box Large (40x30x12cm)', EN: 'Large Box (40x30x12cm)' }
    ],
    colors: [
      { name: { DE: 'Mattschwarz Premium', EN: 'Premium Matte Black' }, hex: '#111111' },
      { name: { DE: 'Naturkraft', EN: 'Natural Kraft' }, hex: '#D2B48C' }
    ],
    minQuantity: 10
  }
];

interface MerchShowcaseProps {
  onOpenBooking: (type?: string) => void;
  onOpenLegal?: (tab?: 'IMPRESSUM' | 'PRIVACY' | 'COOKIES') => void;
}

export const MerchShowcase: React.FC<MerchShowcaseProps> = ({ onOpenBooking, onOpenLegal }) => {
  const { lang } = useLanguage();
  const isDe = lang === 'DE';

  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  // CONFIGURATOR STATE IN MODAL
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedTechnique, setSelectedTechnique] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [customText, setCustomText] = useState<string>('');
  const [placement, setPlacement] = useState<string>('chest');
  const [uploadedFileName, setUploadedFileName] = useState<string>('');

  // CHECKOUT MODAL STATE
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [paymentStep, setPaymentStep] = useState<'details' | 'success'>('details');
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'St. Gallen',
    notes: ''
  });

  const filteredProducts = activeCategory === 'todos'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  const handleOpenConfigurator = (product: ProductItem) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes ? product.sizes[0][lang] : '');
    setSelectedColor(product.colors ? product.colors[0].name[lang] : '');
    setSelectedTechnique(product.techniques[0][lang]);
    setQuantity(product.minQuantity);
    setCustomText('');
    setUploadedFileName('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
    }
  };

  const getTieredUnitPrice = (basePrice: number, qty: number) => {
    if (qty >= 100) return basePrice * 0.65;
    if (qty >= 50) return basePrice * 0.75;
    if (qty >= 20) return basePrice * 0.85;
    if (qty >= 10) return basePrice * 0.90;
    return basePrice;
  };

  const currentUnitPrice = selectedProduct ? getTieredUnitPrice(selectedProduct.price, quantity) : 0;
  const totalPrice = currentUnitPrice * quantity;

  const handleProceedToPayment = () => {
    setIsCheckoutOpen(true);
    setPaymentStep('details');
  };

  const handlePayOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentStep('success');
  };

  const placementLabels: Record<string, LocalizedText> = {
    chest: { DE: 'Linke Brust / Zentriert', EN: 'Left Chest / Centered' },
    back: { DE: 'Rücken Grossformat', EN: 'Full Back Print / Stitch' },
    double: { DE: 'Brust + Rücken (Beidseitig)', EN: 'Chest + Back (Double-sided)' },
    temple: { DE: 'Brillenbügel / Etui', EN: 'Temple / Lens Case' }
  };

  const categories = [
    { id: 'todos', label: isDe ? 'Alle Artikel' : 'All Items' },
    { id: 'prendas', label: isDe ? 'Textilien & Stickerei' : 'Apparel & Embroidery' },
    { id: 'accesorios', label: isDe ? 'Accessoires & Flaschen' : 'Accessories & Bottles' },
    { id: 'optica', label: isDe ? 'Autoren-Optik' : 'Signature Optics' },
    { id: 'packaging', label: isDe ? 'Packaging & Boxen' : 'Packaging & Boxes' }
  ];

  return (
    <section id="merch" className="pt-56 pb-24 bg-[#FAFAFC] w-full border-0 cursor-default relative">

      {/* AMBIENT BACKGROUND GLOW */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[radial-gradient(ellipse_at_center,rgba(165,148,249,0.12),transparent_70%)] pointer-events-none"></div>

      <div className="w-full max-w-[100vw] px-4 sm:px-8 md:px-12 lg:px-16 space-y-16 relative z-10">

        {/* HEADER & SHOP CATALOG TITLE */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200/80 pb-8">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center space-x-2 text-xs font-sans uppercase tracking-widest text-[#A594F9] font-bold">
              <ShoppingBag className="w-4 h-4" />
              <span>
                {isDe
                  ? 'matices Veredelung • Textildruck, Stickerei & Custom Merch'
                  : 'matices Atelier • Custom Print, Embroidery & Merch Store'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F0F12] font-outfit tracking-tight leading-tight">
              {isDe ? 'Textildruck, Stickerei &' : 'Custom Print, Embroidery &'} <br />
              <span className="font-editorial-italic font-normal text-3xl sm:text-5xl text-[#A594F9]">
                {isDe ? 'Veredelung nach Mass' : 'Bespoke Merch'}
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-[#666670] font-light leading-relaxed">
              {isDe
                ? 'Wählen Sie Ihr Produkt, bestimmen Sie die Technik (DTF HD-Druck, 3D-Stickerei, Textilfolie oder Lasergravur), konfigurieren Sie Grössen und bestellen Sie direkt in CHF.'
                : 'Select your garment or object, choose your finish technique (DTF HD print, 3D embroidery, vinyl transfer, or laser engraving), configure sizing, and order directly in CHF.'}
            </p>
          </div>

          {/* BULK DISCOUNTS BADGE */}
          <div className="p-4 bg-white border border-gray-200 shadow-sm rounded-none space-y-1 text-left shrink-0">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-[#0F0F12]">
              <Sparkles className="w-4 h-4 text-[#A594F9]" />
              <span>{isDe ? 'Mengenrabatte bis -35%' : 'Volume Discounts up to -35%'}</span>
            </div>
            <p className="text-[11px] font-sans text-gray-500 font-light">
              {isDe
                ? 'Automatische Staffelpreise ab 10, 20, 50 und 100 Stück.'
                : 'Automatic tiered pricing starting at 10, 20, 50, and 100 units.'}
            </p>
          </div>
        </div>

        {/* CATEGORY FILTER TABS */}
        <div className="flex items-center space-x-3 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-1 shrink-0 pr-2">
            <Filter className="w-3.5 h-3.5" />
            <span>{isDe ? 'Kategorien:' : 'Categories:'}</span>
          </span>

          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs font-sans font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer rounded-none border ${
                activeCategory === cat.id
                  ? 'bg-[#0F0F12] text-white border-[#0F0F12] shadow-md'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:text-[#0F0F12]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* SHOPPING CATALOG GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-200/80 rounded-none overflow-hidden group hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                {/* PRODUCT IMAGE CONTAINER */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100 relative">
                  <img
                    src={product.imageUrl}
                    alt={product.name[lang]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 rounded-none"
                  />

                  {/* CATEGORY & PRICE BADGE */}
                  <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-3 py-1 text-[10px] font-sans font-bold text-white uppercase tracking-widest">
                    {product.categoryLabel[lang]}
                  </div>

                  <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 text-xs font-bold text-[#0F0F12] font-outfit shadow-md">
                    CHF {product.price.toFixed(2)} <span className="text-[10px] font-normal text-gray-500">/{product.unit[lang]}</span>
                  </div>
                </div>

                {/* PRODUCT DETAILS */}
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold text-[#0F0F12] font-outfit group-hover:text-[#A594F9] transition-colors leading-snug">
                    {product.name[lang]}
                  </h3>

                  <p className="text-xs text-[#666670] font-light leading-relaxed line-clamp-2">
                    {product.description[lang]}
                  </p>

                  {/* TECHNIQUES TAGS */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {product.techniques.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 bg-gray-100 text-[#0F0F12] text-[10px] font-sans font-semibold uppercase tracking-wider"
                      >
                        {tech[lang]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* ACTION BUTTON */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => handleOpenConfigurator(product)}
                  className="w-full py-3.5 bg-[#0F0F12] hover:bg-[#A594F9] text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer rounded-none flex items-center justify-center space-x-2 font-outfit shadow-md"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isDe ? 'Personalisieren & Bestellen' : 'Customize & Order'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CUSTOM ORDER BUILDER BANNER FOR LARGE ORDERS */}
        <div className="p-8 sm:p-12 bg-white border border-gray-200 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold text-[#A594F9] uppercase tracking-widest block font-sans">
              {isDe
                ? 'Grössere Firmenauflagen gewünscht (+200 Stk.)?'
                : 'Need large corporate runs (+200 pcs)?'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F0F12] font-outfit">
              {isDe
                ? 'Technische Beratung & Produktionsmuster'
                : 'Technical Consulting & Production Samples'}
            </h3>
            <p className="text-xs text-gray-500 font-light max-w-xl">
              {isDe
                ? 'Wir erstellen unverbindliche 3D-Mockups für Stickerei und Druck und senden physische Stoff- sowie Druckmuster vor Serienstart in Ihr Unternehmen.'
                : 'We design no-obligation 3D embroidery and print mockups and ship physical samples to your company before full production.'}
            </p>
          </div>

          <button
            onClick={() => onOpenBooking(isDe ? 'Firmenanfrage Textildruck & Stickerei (+200 Stk.)' : 'Corporate Custom Print & Embroidery (+200 pcs)')}
            className="px-8 py-4 bg-[#0F0F12] hover:bg-[#A594F9] text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer rounded-none shrink-0 flex items-center space-x-2 font-outfit shadow-md whitespace-nowrap"
          >
            <span>{isDe ? 'Firmenofferte anfordern' : 'Request Corporate Quote'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* DIRECT LEGAL & CONTACT FOOTER BAR ON MERCH LANDING */}
        <div className="pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-gray-500 gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span>matices • St. Gallen, {isDe ? 'Schweiz' : 'Switzerland'}</span>
            <span>•</span>
            <a href="mailto:hallomatices@gmail.com" className="hover:text-[#0F0F12] transition-colors">
              hallomatices@gmail.com
            </a>
            <span>•</span>
            <a href="tel:+41762155203" className="hover:text-[#0F0F12] transition-colors">
              +41 76 215 52 03
            </a>
          </div>
          <div className="flex items-center space-x-5">
            <a
              href="/impressum"
              onClick={(e) => {
                if (onOpenLegal) {
                  e.preventDefault();
                  onOpenLegal('IMPRESSUM');
                }
              }}
              className="hover:text-[#0F0F12] transition-colors cursor-pointer"
            >
              Impressum
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                if (onOpenLegal) {
                  e.preventDefault();
                  onOpenLegal('PRIVACY');
                }
              }}
              className="hover:text-[#0F0F12] transition-colors cursor-pointer"
            >
              {isDe ? 'Datenschutz' : 'Privacy'}
            </a>
            <a
              href="/cookies"
              onClick={(e) => {
                if (onOpenLegal) {
                  e.preventDefault();
                  onOpenLegal('COOKIES');
                }
              }}
              className="hover:text-[#0F0F12] transition-colors cursor-pointer"
            >
              Cookies
            </a>
          </div>
        </div>

      </div>

      {/* INTERACTIVE PRODUCT CONFIGURATOR MODAL */}
      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto cursor-default"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-gray-200 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-10 animate-in fade-in duration-200"
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-[#0F0F12] transition-colors cursor-pointer"
              aria-label={isDe ? 'Schliessen' : 'Close'}
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

              {/* LEFT COLUMN: PRODUCT IMAGE & SPECS */}
              <div className="lg:col-span-5 space-y-4">
                <div className="aspect-square w-full bg-gray-100 overflow-hidden relative">
                  <img
                    src={selectedProduct.imageUrl}
                    alt={selectedProduct.name[lang]}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-black/80 text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">
                    {selectedProduct.categoryLabel[lang]}
                  </div>
                </div>

                <div className="p-4 bg-gray-50 border border-gray-100 space-y-2">
                  <h4 className="text-xs font-bold text-[#0F0F12] font-outfit">
                    {isDe ? 'Produktspezifikationen' : 'Product Specifications'}
                  </h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">
                    {selectedProduct.description[lang]}
                  </p>
                </div>
              </div>

              {/* RIGHT COLUMN: CONFIGURATOR FORM */}
              <div className="lg:col-span-7 space-y-6">

                <div className="border-b border-gray-100 pb-4">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#A594F9] block">
                    {isDe ? 'Personalisierungs-Konfigurator' : 'Customization Configurator'}
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#0F0F12] font-outfit">
                    {selectedProduct.name[lang]}
                  </h2>
                </div>

                {/* TECHNIQUE SELECTOR */}
                <div className="space-y-2">
                  <label className="text-[11px] font-sans font-bold uppercase tracking-wider text-gray-600 block">
                    {isDe ? '1. Druck-, Stick- oder Gravurtechnik *' : '1. Print, Embroidery or Engraving Technique *'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProduct.techniques.map((tech, idx) => {
                      const label = tech[lang];
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedTechnique(label)}
                          className={`p-3 text-left border text-xs font-sans transition-all cursor-pointer ${
                            selectedTechnique === label
                              ? 'border-[#A594F9] bg-[#A594F9]/10 font-bold text-[#0F0F12]'
                              : 'border-gray-200 text-gray-600 hover:border-gray-400'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* SIZES (IF APPLICABLE) */}
                {selectedProduct.sizes && (
                  <div className="space-y-2">
                    <label className="text-[11px] font-sans font-bold uppercase tracking-wider text-gray-600 block">
                      {isDe ? '2. Grösse / Abmessung *' : '2. Size / Dimensions *'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.sizes.map((sz) => {
                        const label = sz[lang];
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => setSelectedSize(label)}
                            className={`px-4 py-2 border text-xs font-sans font-bold transition-all cursor-pointer ${
                              selectedSize === label
                                ? 'bg-[#0F0F12] text-white border-[#0F0F12]'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* COLORS (IF APPLICABLE) */}
                {selectedProduct.colors && (
                  <div className="space-y-2">
                    <label className="text-[11px] font-sans font-bold uppercase tracking-wider text-gray-600 block">
                      {isDe ? '3. Grundfarbe *' : '3. Base Color *'}
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {selectedProduct.colors.map((col) => {
                        const colName = col.name[lang];
                        return (
                          <button
                            key={colName}
                            type="button"
                            onClick={() => setSelectedColor(colName)}
                            className={`flex items-center space-x-2 px-3 py-1.5 border text-xs font-sans transition-all cursor-pointer ${
                              selectedColor === colName
                                ? 'border-[#A594F9] bg-[#A594F9]/10 font-bold text-[#0F0F12]'
                                : 'border-gray-200 text-gray-600 hover:border-gray-400'
                            }`}
                          >
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-gray-300 shadow-inner"
                              style={{ backgroundColor: col.hex }}
                            ></span>
                            <span>{colName}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* CUSTOM TEXT / LOGO DETAILS & FILE UPLOAD */}
                <div className="space-y-3 pt-2 border-t border-gray-100">
                  <label className="text-[11px] font-sans font-bold uppercase tracking-wider text-gray-600 block">
                    {isDe ? '4. Logo- & Designangaben *' : '4. Logo & Design Details *'}
                  </label>

                  <input
                    type="text"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder={isDe ? 'Markentext oder Positionshinweise...' : 'Brand text or placement instructions...'}
                    className="w-full bg-white border border-gray-200 px-4 py-2.5 text-xs font-sans text-[#0F0F12] placeholder-gray-400 outline-none focus:border-[#A594F9]"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase block mb-1">
                        {isDe ? 'Positionierung' : 'Placement'}
                      </span>
                      <select
                        value={placement}
                        onChange={(e) => setPlacement(e.target.value)}
                        className="w-full bg-white border border-gray-200 px-3 py-2 text-xs font-sans outline-none focus:border-[#A594F9]"
                      >
                        <option value="chest">{placementLabels.chest[lang]}</option>
                        <option value="back">{placementLabels.back[lang]}</option>
                        <option value="double">{placementLabels.double[lang]}</option>
                        <option value="temple">{placementLabels.temple[lang]}</option>
                      </select>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase block mb-1">
                        {isDe ? 'Logo hochladen (PNG/SVG/PDF)' : 'Upload Logo File (PNG/SVG/PDF)'}
                      </span>
                      <label className="flex items-center justify-center space-x-2 border border-dashed border-gray-300 px-3 py-2 text-xs text-gray-600 hover:border-[#A594F9] cursor-pointer bg-gray-50">
                        <Upload className="w-3.5 h-3.5 text-[#A594F9]" />
                        <span className="truncate">{uploadedFileName || (isDe ? 'Vektor-Logo anhängen' : 'Attach Vector Logo')}</span>
                        <input type="file" accept="image/*,.pdf,.svg,.ai" onChange={handleFileUpload} className="hidden" />
                      </label>
                    </div>
                  </div>
                </div>

                {/* QUANTITY & PRICING SUMMARY */}
                <div className="p-4 bg-gray-50 border border-gray-200 space-y-3 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                      {isDe ? 'Menge (Stück):' : 'Quantity (Units):'}
                    </span>
                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(selectedProduct.minQuantity, quantity - 1))}
                        className="w-8 h-8 bg-white border border-gray-300 text-sm font-bold flex items-center justify-center hover:bg-gray-100 cursor-pointer"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min={selectedProduct.minQuantity}
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(selectedProduct.minQuantity, parseInt(e.target.value) || 1))}
                        className="w-14 text-center bg-white border border-gray-300 py-1 text-xs font-bold outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-8 h-8 bg-white border border-gray-300 text-sm font-bold flex items-center justify-center hover:bg-gray-100 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs border-t border-gray-200 pt-2">
                    <span className="text-gray-500 font-light">
                      {isDe ? 'Stückpreis (inkl. Mengenrabatt):' : 'Unit Price (with tier discount):'}
                    </span>
                    <span className="font-bold text-[#0F0F12]">CHF {currentUnitPrice.toFixed(2)} / {selectedProduct.unit[lang]}</span>
                  </div>

                  <div className="flex items-center justify-between text-base font-bold font-outfit border-t border-gray-200 pt-2 text-[#0F0F12]">
                    <span>{isDe ? 'Geschätzter Gesamtpreis:' : 'Estimated Total:'}</span>
                    <span className="text-[#A594F9] text-xl">CHF {totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                {/* PROCEED TO CHECKOUT BUTTON */}
                <button
                  type="button"
                  onClick={handleProceedToPayment}
                  className="w-full py-4 bg-[#0F0F12] hover:bg-[#A594F9] text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer rounded-none flex items-center justify-center space-x-2 font-outfit shadow-xl"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>{isDe ? 'Bestellung prüfen & anfragen' : 'Review Order & Checkout'}</span>
                </button>

              </div>

            </div>
          </div>
        </div>
      )}

      {/* CHECKOUT / DIRECT PAYMENT MODAL */}
      {isCheckoutOpen && selectedProduct && (
        <div
          onClick={() => setIsCheckoutOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto cursor-default"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-gray-200 max-w-xl w-full p-6 sm:p-10 shadow-2xl relative animate-in fade-in duration-200 space-y-6"
          >
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-[#0F0F12] cursor-pointer"
              aria-label={isDe ? 'Schliessen' : 'Close'}
            >
              <X className="w-6 h-6" />
            </button>

            {paymentStep === 'details' ? (
              <form onSubmit={handlePayOrder} className="space-y-6">
                <div className="border-b border-gray-100 pb-4">
                  <div className="flex items-center space-x-2 text-xs font-bold text-[#A594F9] uppercase tracking-widest">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{isDe ? 'Sichere Bestellung & Produktion' : 'Secure Order & Production'}</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0F0F12] font-outfit">
                    {isDe ? 'Zusammenfassung Personalisierung' : 'Customization Summary'}
                  </h3>
                </div>

                {/* SUMMARY OF CUSTOMIZATION */}
                <div className="p-4 bg-gray-50 border border-gray-200 space-y-1.5 text-xs font-sans text-gray-700">
                  <div className="flex justify-between font-bold text-[#0F0F12]">
                    <span>{selectedProduct.name[lang]} (x{quantity})</span>
                    <span>CHF {totalPrice.toFixed(2)}</span>
                  </div>
                  {selectedSize && <div>• {isDe ? 'Grösse' : 'Size'}: <strong>{selectedSize}</strong></div>}
                  {selectedColor && <div>• {isDe ? 'Farbe' : 'Color'}: <strong>{selectedColor}</strong></div>}
                  <div>• {isDe ? 'Technik' : 'Technique'}: <strong>{selectedTechnique}</strong></div>
                  <div>• {isDe ? 'Position' : 'Placement'}: <strong>{placementLabels[placement]?.[lang]}</strong></div>
                  {customText && <div>• {isDe ? 'Text/Marke' : 'Text/Brand'}: <strong>{customText}</strong></div>}
                  {uploadedFileName && <div>• {isDe ? 'Logo-Datei' : 'Logo File'}: <strong>{uploadedFileName}</strong></div>}
                </div>

                {/* CUSTOMER INFORMATION FIELDS */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F0F12]">
                    {isDe ? 'Liefer- & Rechnungsdaten' : 'Shipping & Billing Details'}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder={isDe ? 'Name / Firma *' : 'Full Name / Company *'}
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                      className="w-full bg-white border border-gray-200 px-3 py-2.5 text-xs outline-none focus:border-[#A594F9]"
                    />
                    <input
                      type="email"
                      required
                      placeholder={isDe ? 'Kontakt-E-Mail *' : 'Contact Email *'}
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      className="w-full bg-white border border-gray-200 px-3 py-2.5 text-xs outline-none focus:border-[#A594F9]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="tel"
                      required
                      placeholder={isDe ? 'Telefon / WhatsApp *' : 'Phone / WhatsApp *'}
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                      className="w-full bg-white border border-gray-200 px-3 py-2.5 text-xs outline-none focus:border-[#A594F9]"
                    />
                    <input
                      type="text"
                      required
                      placeholder={isDe ? 'Stadt (z.B. St. Gallen) *' : 'City (e.g. St. Gallen) *'}
                      value={customerInfo.city}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                      className="w-full bg-white border border-gray-200 px-3 py-2.5 text-xs outline-none focus:border-[#A594F9]"
                    />
                  </div>
                </div>

                {/* EXPRESS PAYMENT METHODS SIMULATION */}
                <div className="space-y-3 pt-2">
                  <span className="text-[10px] font-bold text-gray-500 uppercase block tracking-widest">
                    {isDe ? 'Gewünschte Zahlungsmethode:' : 'Preferred Payment Method:'}
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-3 border border-gray-300 text-center font-bold text-xs cursor-pointer hover:border-[#A594F9] bg-gray-50">
                      TWINT ({isDe ? 'Schweiz' : 'Switzerland'})
                    </div>
                    <div className="p-3 border border-gray-300 text-center font-bold text-xs cursor-pointer hover:border-[#A594F9] bg-gray-50">
                      {isDe ? 'Kreditkarte' : 'Credit Card'}
                    </div>
                    <div className="p-3 border border-gray-300 text-center font-bold text-xs cursor-pointer hover:border-[#A594F9] bg-gray-50">
                      Apple Pay
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#0F0F12] hover:bg-[#A594F9] text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer rounded-none font-outfit shadow-xl"
                >
                  {isDe
                    ? `Bestellung & 3D-Mockup bestätigen (CHF ${totalPrice.toFixed(2)})`
                    : `Confirm Order & 3D Mockup (CHF ${totalPrice.toFixed(2)})`}
                </button>

                <p className="text-[10px] text-gray-400 text-center font-sans">
                  {isDe ? 'Mit der Bestätigung akzeptieren Sie unsere ' : 'By confirming you agree to our '}
                  <button
                    type="button"
                    onClick={() => onOpenLegal && onOpenLegal('PRIVACY')}
                    className="underline hover:text-[#0F0F12] cursor-pointer"
                  >
                    {isDe ? 'Datenschutz- und Verkaufsbedingungen' : 'terms and privacy policy'}
                  </button>
                  .
                </p>
              </form>
            ) : (
              <div className="text-center space-y-4 py-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <h3 className="text-2xl font-extrabold font-outfit text-[#0F0F12]">
                  {isDe ? 'Bestellung erfolgreich registriert!' : 'Custom Order Registered!'}
                </h3>

                <p className="text-xs text-gray-600 font-light leading-relaxed max-w-md mx-auto">
                  {isDe ? (
                    <>
                      Wir haben Ihre Anfrage für <strong>{selectedProduct.name.DE}</strong> erhalten. Sie erhalten eine Bestätigung an <strong>{customerInfo.email}</strong> sowie innerhalb von 12h das digitale 3D-Mockup zur Freigabe.
                    </>
                  ) : (
                    <>
                      We received your order for <strong>{selectedProduct.name.EN}</strong>. Confirmation was sent to <strong>{customerInfo.email}</strong> and your digital 3D mockup will arrive within 12h before production starts.
                    </>
                  )}
                </p>

                <div className="p-3 bg-gray-50 border border-gray-200 text-xs font-mono text-gray-700">
                  {isDe ? 'Bestell-Nr.:' : 'Order Ref:'} #MAT-MERCH-2026
                </div>

                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setSelectedProduct(null);
                  }}
                  className="px-8 py-3 bg-[#0F0F12] text-white font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  {isDe ? 'Zurück zum Shop' : 'Back to Store'}
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </section>
  );
};
