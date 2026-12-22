import type { Category, Product, Testimonial } from '../types/store';

export const CATEGORIES: Array<'Tutti' | Category> = [
  'Tutti',
  'Corsa',
  'Ciclismo',
  'Allenamento',
  'Outdoor',
];

export const PRODUCTS: Product[] = [
  {
    id: 'strada-carbon-pro',
    sku: 'VS-RC-01',
    name: 'Scarpe Strada Carbon Pro',
    category: 'Corsa',
    price: 219.0,
    image: '/src/assets/images/product_running_shoes_1797971006308.jpg',
    imageAlt:
      'Scarpe tecniche da corsa bianche e blu cobalto con piastra in carbonio su basamento in pietra chiara',
    shortDescription: 'Intersuola a doppia densità con piastra integrale in fibra di carbonio.',
    description:
      'Progettate per maratone e lavori veloci su asfalto. La tomaia in mesh ingegnerizzato mantiene il piede stabile nei cambi di ritmo, mentre la piastra curva in fibra di carbonio restituisce spinta pulita chilometro dopo chilometro.',
    availability: 'Disponibile',
    variantLabel: 'Taglia EU',
    variants: ['39', '40', '41', '42', '43', '44', '45'],
    specs: [
      { label: 'Peso', value: '214 g (taglia 42)' },
      { label: 'Drop', value: '8 mm' },
      { label: 'Piastra', value: 'Fibra di carbonio T700' },
      { label: 'Suola', value: 'Mescola ad alto grip per bagnato' },
    ],
    note: 'Edizione stagione 2026',
  },
  {
    id: 'casco-aero-stelvio',
    sku: 'VS-CY-02',
    name: 'Casco Aero Stelvio',
    category: 'Ciclismo',
    price: 179.0,
    image: '/src/assets/images/product_cycling_helmet_1797971006321.jpg',
    imageAlt:
      'Casco aerodinamico da ciclismo su strada grigio grafite opaco con inserti blu cobalto su pietra chiara',
    shortDescription: 'Calotta ventilata in policarbonato con sistema di ritenzione micrometrico.',
    description:
      'Sviluppato per lunghe salite alpine e tappe veloci in pianura. I 18 canali interni guidano il flusso d’aria senza compromettere il profilo aerodinamico. Imbottitura interna traspirante e lavabile.',
    availability: 'Disponibile',
    variantLabel: 'Taglia',
    variants: ['S (52–55 cm)', 'M (55–58 cm)', 'L (58–61 cm)'],
    specs: [
      { label: 'Peso', value: '238 g (taglia M)' },
      { label: 'Ventilazione', value: '18 prese d’aria canalizzate' },
      { label: 'Chiusura', value: 'Rotore micrometrico posteriore' },
      { label: 'Omologazione', value: 'EN 1078 certificata' },
    ],
  },
  {
    id: 'guscio-alpino-3l',
    sku: 'VS-OT-03',
    name: 'Giacca Guscio Alpino 3L',
    category: 'Outdoor',
    price: 265.0,
    image: '/src/assets/images/product_trail_jacket_1797971006341.jpg',
    imageAlt:
      'Giacca tecnica impermeabile da montagna grigio ardesia con zip termonastrate blu cobalto',
    shortDescription: 'Membrana impermeabile a 3 strati con cuciture termonastrate e cappuccio sagomato.',
    description:
      'Protezione essenziale contro vento e pioggia battente in quota. Il tessuto ripstop a 3 strati resta comprimibile nello zaino da corsa o da trekking, con zip impermeabili e ventilazione sottoascella.',
    availability: 'Ultime disponibilità',
    variantLabel: 'Taglia',
    variants: ['XS', 'S', 'M', 'L', 'XL'],
    specs: [
      { label: 'Impermeabilità', value: '20.000 mm colonna d’acqua' },
      { label: 'Traspirabilità', value: '20.000 g/m²/24h' },
      { label: 'Peso', value: '295 g (taglia M)' },
      { label: 'Tessuto', value: 'Nylon ripstop riciclato 3 strati' },
    ],
    note: 'Ultime taglie in magazzino',
  },
  {
    id: 'kettlebell-precisione-16',
    sku: 'VS-TR-04',
    name: 'Kettlebell Competizione Ghisa',
    category: 'Allenamento',
    price: 89.0,
    image: '/src/assets/images/product_kettlebell_1797971006115.jpg',
    imageAlt:
      'Kettlebell da allenamento in ghisa nero opaco con impugnatura in acciaio spazzolato su pietra chiara',
    shortDescription: 'Corpo monoblocco in ghisa sabbiata con impugnatura in acciaio satinato.',
    description:
      'Costruito per garantire bilanciamento uniforme in swing, clean e turkish get-up. L’impugnatura da 35 mm in acciaio spazzolato trattiene la magnesite e riduce l’affaticamento della presa nelle serie lunghe.',
    availability: 'Disponibile',
    variantLabel: 'Peso',
    variants: ['8 kg', '12 kg', '16 kg', '20 kg', '24 kg'],
    specs: [
      { label: 'Materiale', value: 'Ghisa verniciata a polvere opaca' },
      { label: 'Maniglia', value: 'Acciaio inox spazzolato Ø 35 mm' },
      { label: 'Base', value: 'Fresata piatta antioscillazione' },
      { label: 'Tolleranza', value: '± 1% sul peso dichiarato' },
    ],
  },
  {
    id: 'zaino-quota-28',
    sku: 'VS-OT-05',
    name: 'Zaino Tecnico Quota 28L',
    category: 'Outdoor',
    price: 149.0,
    image: '/src/assets/images/product_alpine_pack_1797971006873.jpg',
    imageAlt:
      'Zaino tecnico alpino da 28 litri grigio pietra e nero opaco in nylon ripstop su blocco di cemento chiaro',
    shortDescription: 'Daypack alpino da 28 litri con schienale aerato e zip stagne laterali.',
    description:
      'Pensato per escursioni giornaliere veloci e trasferte tecniche. Accesso principale a conchiglia, scomparto dedicato alla sacca idrica, tasca laterale elasticizzata e cinghia sternale regolabile.',
    availability: 'Disponibile',
    variantLabel: 'Capacità',
    variants: ['22 L', '28 L', '34 L'],
    specs: [
      { label: 'Tessuto', value: 'Nylon Cordura ripstop 210D' },
      { label: 'Peso', value: '780 g' },
      { label: 'Schienale', value: 'Pannello sagomato ad alta ventilazione' },
      { label: 'Idratazione', value: 'Compatibile con sacca fino a 3 L' },
    ],
  },
  {
    id: 'occhiali-prisma-polar',
    sku: 'VS-CY-06',
    name: 'Occhiali Prisma Polarizzati',
    category: 'Ciclismo',
    price: 118.0,
    image: '/src/assets/images/product_sports_glasses_1797971007399.jpg',
    imageAlt:
      'Occhiali sportivi senza montatura con aste nero opaco e lente polarizzata blu cobalto su pietra chiara',
    shortDescription: 'Lente cilindrica polarizzata UV400 senza montatura per campo visivo ampio.',
    description:
      'Ottica ad alto contrasto per asfalto soleggiato, passi dolomitici e corsa all’aperto. Il nasello regolabile e i terminali gommati mantengono la calzata ferma anche con sudore o pioggia.',
    availability: 'Disponibile',
    variantLabel: 'Lente',
    variants: ['Blu Cobalto Cat. 3', 'Fumo Neutro Cat. 3', 'Fotocromatica Cat. 1–3'],
    specs: [
      { label: 'Peso', value: '24 g' },
      { label: 'Protezione', value: '100% UVA / UVB (UV400)' },
      { label: 'Trattamento', value: 'Idrofobico e anti-appannamento' },
      { label: 'Accessori', value: 'Custodia rigida e panno in microfibra' },
    ],
  },
];

export const CRAFTSMANSHIP_PILLARS = [
  {
    number: '01.',
    title: 'Materiali selezionati',
    body: 'Carbonio T700, membrane a tre strati senza PFC e acciaio satinato scelti per reggere carichi reali e stagioni intense senza cedere.',
  },
  {
    number: '02.',
    title: 'Test su campo alpino',
    body: 'Ogni prototipo viene provato per almeno sei mesi tra la Brianza, lo Stelvio e le Dolomiti prima di entrare nella linea di vendita.',
  },
  {
    number: '03.',
    title: 'Riparazione e ricambi',
    body: 'Zip, lenti, solette e sistemi di chiusura sono ordinabili e sostituibili presso il nostro laboratorio di Milano entro 5 giorni lavorativi.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Dopo 620 km di preparazione alla maratona di Milano, l’intersuola delle Strada Carbon Pro mantiene ancora una risposta netta e costante. Ho ridotto il personale di quattro minuti senza fastidi tendinei.',
    author: 'Matteo Ferretti',
    role: 'Maratoneta amatore · Podistica Lambro',
    location: 'Milano',
    productUsed: 'Scarpe Strada Carbon Pro',
  },
  {
    id: 't2',
    quote:
      'In una settimana di pioggia continua in Val Gardena il Guscio Alpino 3L è rimasto completamente asciutto all’interno e si ripiega nel taschino dello zaino in meno di venti secondi.',
    author: 'Chiara Bellini',
    role: 'Guida ambientale escursionistica',
    location: 'Trento',
    productUsed: 'Giacca Guscio Alpino 3L',
  },
];
