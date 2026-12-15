export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  image?: string;
  imageAlt?: string;
  whatsappTopic: string;
  published: boolean;
  featuredCard?: boolean;
}

export interface InspirationStyle {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappTopic: string;
}

export type PortfolioCategory =
  | 'All'
  | 'Weddings'
  | 'Engagements'
  | 'Birthdays'
  | 'Baby Showers'
  | 'Bridal Showers'
  | 'Floral Styling'
  | 'Corporate Events'
  | 'Other Celebrations';

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'All'>;
  aspect: 'portrait' | 'landscape' | 'square';
  /**
   * Replace null with a verified Joy Events project photograph path or URL
   * once supplied by the business owner.
   */
  imageUrl: string | null;
  imageAlt: string;
  /**
   * Optional owner-supplied project description. Leave null until real project
   * details are provided.
   */
  description: string | null;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  occasion: string;
  suburb?: string;
  quote: string;
  dateFormatted?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const BusinessConfig = {
  businessName: 'Joy Events',
  businessCategory: 'Event Decorator & Event Styling',
  phoneDisplay: '+61 433 440 413',
  phoneHref: 'tel:+61433440413',
  whatsappNumber: '61433440413',
  whatsappBaseUrl: 'https://wa.me/61433440413',
  domain: 'https://joyeventdecor.au',
  country: 'Australia',
  city: 'Sydney',
  state: 'NSW',
  locationDisplay: 'Sydney, Australia',
  locationDetailed: 'Sydney, NSW, Australia',
  timezone: 'Australia/Sydney',
  currencyCode: 'AUD',
  currencySymbol: '$',

  // Unconfirmed details — kept null/empty until provided by the owner
  email: null as string | null,
  streetAddress: null as string | null,
  confirmedServiceSuburbs: [] as string[],
  abn: null as string | null,
  socialLinks: {
    instagram: null as string | null,
    facebook: null as string | null,
    tiktok: null as string | null,
  },

  seo: {
    title: 'Joy Events | Event Decorator & Event Styling in Sydney',
    description:
      'Discover Joy Events, an event decoration and styling business in Sydney, Australia. Explore beautiful event styling ideas and enquire about your next celebration.',
    canonicalUrl: 'https://joyeventdecor.au',
  },

  images: {
    hero: '/src/assets/images/hero_event_styling_1797336435797.jpg',
    about: '/src/assets/images/about_floral_table_1797336437605.jpg',
    timelessElegance: '/src/assets/images/style_timeless_elegance_1797336438635.jpg',
    modernMinimalism: '/src/assets/images/style_modern_minimalism_1797336435586.jpg',
    romanticFlorals: '/src/assets/images/style_romantic_florals_1797336435863.jpg',
    contemporaryCelebration: '/src/assets/images/style_contemporary_celebration_1797336439426.jpg',
  },

  services: [
    {
      id: 'wedding-decoration',
      name: 'Wedding Decoration',
      description:
        'Create a beautiful setting for your special day with elegant decorative details, thoughtful styling and a celebration atmosphere that reflects your vision.',
      image: '/src/assets/images/hero_event_styling_1797336435797.jpg',
      imageAlt: 'Styling inspiration showing an ivory and gold wedding reception space',
      whatsappTopic: 'Wedding Decoration',
      published: true,
      featuredCard: true,
    },
    {
      id: 'engagement-decoration',
      name: 'Engagement Decoration',
      description:
        'Celebrate a special milestone with a thoughtfully styled setting, beautiful backdrops and elegant decorative touches.',
      image: '/src/assets/images/style_romantic_florals_1797336435863.jpg',
      imageAlt: 'Styling inspiration showing an intimate floral engagement setup',
      whatsappTopic: 'Engagement Decoration',
      published: true,
      featuredCard: true,
    },
    {
      id: 'birthday-decoration',
      name: 'Birthday Decoration',
      description:
        'Bring your birthday celebration to life with creative styling, personalised decoration ideas and beautiful visual details.',
      image: '/src/assets/images/style_contemporary_celebration_1797336439426.jpg',
      imageAlt: 'Styling inspiration for a contemporary birthday celebration lounge',
      whatsappTopic: 'Birthday Decoration',
      published: true,
      featuredCard: true,
    },
    {
      id: 'baby-shower-decoration',
      name: 'Baby Shower Decoration',
      description:
        'Celebrate a new beginning with a warm and beautifully styled space designed around your preferred theme.',
      image: '/src/assets/images/style_modern_minimalism_1797336435586.jpg',
      imageAlt: 'Styling inspiration showing soft ivory minimalist backdrops and plinths',
      whatsappTopic: 'Baby Shower Decoration',
      published: true,
      featuredCard: true,
    },
    {
      id: 'floral-decoration',
      name: 'Floral Decoration',
      description:
        'Add natural beauty to your event with carefully styled floral arrangements and elegant decorative elements.',
      image: '/src/assets/images/about_floral_table_1797336437605.jpg',
      imageAlt: 'Styling inspiration featuring ivory roses, eucalyptus and candlelight',
      whatsappTopic: 'Floral Decoration',
      published: true,
      featuredCard: true,
    },
    {
      id: 'corporate-event-styling',
      name: 'Corporate Event Styling',
      description:
        'Create a polished event atmosphere with considered styling and decorative details suited to your occasion.',
      image: '/src/assets/images/style_timeless_elegance_1797336438635.jpg',
      imageAlt: 'Styling inspiration showing a refined symmetrical event backdrop',
      whatsappTopic: 'Corporate Event Styling',
      published: true,
      featuredCard: true,
    },
    // Additional proposed services — editable by the business owner
    {
      id: 'wedding-reception-styling',
      name: 'Wedding Reception Styling',
      description:
        'Coordinated table settings, backdrops and ambient details tailored to the flow and atmosphere of your reception.',
      whatsappTopic: 'Wedding Reception Styling',
      published: true,
      featuredCard: false,
    },
    {
      id: 'bridal-shower-decoration',
      name: 'Bridal Shower Decoration',
      description:
        'Romantic floral touches, soft textures and personalised table styling designed for an intimate gathering.',
      whatsappTopic: 'Bridal Shower Decoration',
      published: true,
      featuredCard: false,
    },
    {
      id: 'anniversary-decoration',
      name: 'Anniversary Decoration',
      description:
        'Refined celebratory styling crafted to honour shared milestones with warmth and quiet elegance.',
      whatsappTopic: 'Anniversary Decoration',
      published: true,
      featuredCard: false,
    },
    {
      id: 'event-backdrop-styling',
      name: 'Event Backdrop Styling',
      description:
        'Curated feature backdrops, draping and floral framing that anchor your celebration photographs.',
      whatsappTopic: 'Event Backdrop Styling',
      published: true,
      featuredCard: false,
    },
    {
      id: 'table-styling',
      name: 'Table Styling',
      description:
        'Layered linens, candlelight, florals and refined place settings arranged with care for every guest.',
      whatsappTopic: 'Table Styling',
      published: true,
      featuredCard: false,
    },
    {
      id: 'private-party-decoration',
      name: 'Private Party Decoration',
      description:
        'Make your gathering feel special with creative decoration and thoughtful styling for your celebration.',
      whatsappTopic: 'Private Party Decoration',
      published: true,
      featuredCard: false,
    },
    {
      id: 'custom-event-decoration',
      name: 'Custom Event Decoration',
      description:
        'Bespoke decoration concepts shaped around your occasion, venue layout and preferred colour palette.',
      whatsappTopic: 'Custom Event Decoration',
      published: true,
      featuredCard: false,
    },
  ] as ServiceItem[],

  inspirationStyles: [
    {
      id: 'timeless-elegance',
      title: 'Timeless Elegance',
      description:
        'Soft ivory drapery, balanced proportions and classic floral accents that bring enduring grace to weddings and milestone gatherings.',
      image: '/src/assets/images/style_timeless_elegance_1797336438635.jpg',
      imageAlt: 'Timeless Elegance styling concept with ivory drapery and floral arch',
      whatsappTopic: 'Timeless Elegance style inspiration',
    },
    {
      id: 'modern-minimalism',
      title: 'Modern Minimalism',
      description:
        'Clean architectural silhouettes, travertine textures and intentional negative space with understated champagne gold touches.',
      image: '/src/assets/images/style_modern_minimalism_1797336435586.jpg',
      imageAlt: 'Modern Minimalism styling concept with sculpted ivory backdrop and stone plinths',
      whatsappTopic: 'Modern Minimalism style inspiration',
    },
    {
      id: 'romantic-florals',
      title: 'Romantic Florals',
      description:
        'Abundant garden blooms, sheer chiffon textures and warm candlelight tailored for engagements, bridal showers and intimate dinners.',
      image: '/src/assets/images/style_romantic_florals_1797336435863.jpg',
      imageAlt: 'Romantic Florals styling concept with cream and blush garden roses',
      whatsappTopic: 'Romantic Florals style inspiration',
    },
    {
      id: 'contemporary-celebration',
      title: 'Contemporary Celebration',
      description:
        'Warm neutral palettes, sculptural centerpieces and welcoming lounge accents curated for birthdays and evening occasions.',
      image: '/src/assets/images/style_contemporary_celebration_1797336439426.jpg',
      imageAlt: 'Contemporary Celebration styling concept with brass pedestal and evening candlelight',
      whatsappTopic: 'Contemporary Celebration style inspiration',
    },
  ] as InspirationStyle[],

  portfolioCategories: [
    'All',
    'Weddings',
    'Engagements',
    'Birthdays',
    'Baby Showers',
    'Bridal Showers',
    'Floral Styling',
    'Corporate Events',
    'Other Celebrations',
  ] as PortfolioCategory[],

  /**
   * Portfolio slots are configured as clearly labelled owner placeholders until
   * genuine Joy Events project photographs are supplied. No project names,
   * dates, venues or client identities are invented.
   */
  portfolioItems: [
    {
      id: 'slot-weddings-1',
      category: 'Weddings',
      aspect: 'portrait',
      imageUrl: null,
      imageAlt: 'Joy Events Weddings portfolio slot awaiting genuine project photograph',
      description: null,
    },
    {
      id: 'slot-engagements-1',
      category: 'Engagements',
      aspect: 'landscape',
      imageUrl: null,
      imageAlt: 'Joy Events Engagements portfolio slot awaiting genuine project photograph',
      description: null,
    },
    {
      id: 'slot-floral-1',
      category: 'Floral Styling',
      aspect: 'square',
      imageUrl: null,
      imageAlt: 'Joy Events Floral Styling portfolio slot awaiting genuine project photograph',
      description: null,
    },
    {
      id: 'slot-birthdays-1',
      category: 'Birthdays',
      aspect: 'portrait',
      imageUrl: null,
      imageAlt: 'Joy Events Birthdays portfolio slot awaiting genuine project photograph',
      description: null,
    },
    {
      id: 'slot-baby-showers-1',
      category: 'Baby Showers',
      aspect: 'square',
      imageUrl: null,
      imageAlt: 'Joy Events Baby Showers portfolio slot awaiting genuine project photograph',
      description: null,
    },
    {
      id: 'slot-bridal-showers-1',
      category: 'Bridal Showers',
      aspect: 'landscape',
      imageUrl: null,
      imageAlt: 'Joy Events Bridal Showers portfolio slot awaiting genuine project photograph',
      description: null,
    },
    {
      id: 'slot-corporate-1',
      category: 'Corporate Events',
      aspect: 'landscape',
      imageUrl: null,
      imageAlt: 'Joy Events Corporate Events portfolio slot awaiting genuine project photograph',
      description: null,
    },
    {
      id: 'slot-other-1',
      category: 'Other Celebrations',
      aspect: 'square',
      imageUrl: null,
      imageAlt: 'Joy Events Other Celebrations portfolio slot awaiting genuine project photograph',
      description: null,
    },
  ] as PortfolioItem[],

  values: [
    {
      number: '01',
      title: 'Personalised Decoration Ideas',
      description:
        'Every celebration is approached individually, shaping colours, textures and decorative elements around your occasion.',
    },
    {
      number: '02',
      title: 'Creative Styling',
      description:
        'Thoughtful visual concepts that bring warmth, balance and cohesion to intimate gatherings and larger venues alike.',
    },
    {
      number: '03',
      title: 'Attention to Detail',
      description:
        'From backdrop proportions to table placement, every detail is considered so the finished space feels effortless.',
    },
    {
      number: '04',
      title: 'Elegant Presentation',
      description:
        'A refined aesthetic built on warm neutrals, clean lines and curated florals that photograph naturally from every angle.',
    },
    {
      number: '05',
      title: 'Customer-Focused Communication',
      description:
        'Direct, responsive conversations from your first WhatsApp enquiry through to discussing your event arrangements.',
    },
    {
      number: '06',
      title: 'Decoration Tailored to Your Occasion',
      description:
        'Flexible styling concepts adapted to your venue, guest setting and personal celebration style.',
    },
  ],

  enquirySteps: [
    {
      step: 'STEP 01',
      title: 'TELL US ABOUT YOUR EVENT',
      description: 'Share the occasion you are planning and your preferred event date.',
    },
    {
      step: 'STEP 02',
      title: 'SHARE YOUR IDEAS',
      description: 'Tell us about your preferred theme, colours and decoration inspiration.',
    },
    {
      step: 'STEP 03',
      title: 'DISCUSS THE DETAILS',
      description: 'Discuss your requirements and arrangements directly with Joy Events.',
    },
    {
      step: 'STEP 04',
      title: 'PREPARE TO CELEBRATE',
      description: 'Get ready for your special occasion.',
    },
  ],

  /**
   * Populate only with verified customer reviews provided by Joy Events.
   * When this array is empty, the Testimonials section stays hidden.
   */
  testimonials: [] as TestimonialItem[],

  faqs: [
    {
      id: 'faq-1',
      question: 'What types of events does Joy Events decorate?',
      answer:
        'Joy Events focuses on event decoration and styling for special occasions such as weddings, engagements, birthdays, baby showers, bridal showers, anniversaries, private parties and corporate gatherings. Please get in touch directly so we can confirm styling suitability for your specific event.',
    },
    {
      id: 'faq-2',
      question: 'Do you provide wedding decoration?',
      answer:
        'Yes, wedding decoration and reception styling are among the event types you can enquire about with Joy Events. Reach out via WhatsApp or the enquiry form with your wedding date, venue suburb and styling vision to discuss availability and arrangements.',
    },
    {
      id: 'faq-3',
      question: 'Can I request a personalised decoration theme?',
      answer:
        'Yes. Personalised decoration ideas are central to our approach. You are welcome to share your preferred colour palette, theme and atmosphere so we can discuss concepts tailored to your celebration.',
    },
    {
      id: 'faq-4',
      question: 'Can I share inspiration photographs?',
      answer:
        'Absolutely. Sharing inspiration photographs on WhatsApp is one of the easiest ways to communicate the look and mood you have in mind for your event.',
    },
    {
      id: 'faq-5',
      question: 'Do you decorate birthday celebrations?',
      answer:
        'Yes, you can enquire about birthday decoration and milestone celebration styling. Send us a message with your preferred date, suburb and styling ideas to start the conversation.',
    },
    {
      id: 'faq-6',
      question: 'How can I enquire about your services?',
      answer:
        'You can enquire directly on WhatsApp (+61 433 440 413), call us on +61 433 440 413, or complete the Event Enquiry Form on this page to send your formatted event details straight to WhatsApp.',
    },
    {
      id: 'faq-7',
      question: 'Which areas do you service?',
      answer:
        'Joy Events is based in Sydney, NSW, Australia. Please share your event suburb or venue location when enquiring so we can confirm coverage for your area.',
    },
    {
      id: 'faq-8',
      question: 'How far in advance should I enquire?',
      answer:
        'We encourage reaching out as soon as you have your event date and venue in mind so we can check availability and discuss your styling details comfortably. We are also happy to check availability for upcoming dates upon enquiry.',
    },
    {
      id: 'faq-9',
      question: 'How can I check availability for my event date?',
      answer:
        'Simply message Joy Events on WhatsApp or call +61 433 440 413 with your event date (DD/MM/YYYY), event type and Sydney suburb, and we will confirm availability with you directly.',
    },
    {
      id: 'faq-10',
      question: 'How can I contact Joy Events?',
      answer:
        'You can contact Joy Events by phone or WhatsApp on +61 433 440 413. Submitting an enquiry starts a conversation and does not automatically confirm a booking.',
    },
  ] as FAQItem[],
};

/**
 * Formats an ISO YYYY-MM-DD date string into Australian DD/MM/YYYY format.
 */
export function formatAustralianDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

/**
 * Returns the current year in Australia/Sydney local time.
 */
export function getSydneyYear(): number {
  try {
    const formatted = new Intl.DateTimeFormat('en-AU', {
      timeZone: BusinessConfig.timezone,
      year: 'numeric',
    }).format(new Date());
    const parsed = parseInt(formatted, 10);
    return Number.isNaN(parsed) ? new Date().getFullYear() : parsed;
  } catch {
    return new Date().getFullYear();
  }
}

/**
 * Returns today's date in YYYY-MM-DD using Australia/Sydney local time.
 */
export function getSydneyTodayIso(): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: BusinessConfig.timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
    return parts;
  } catch {
    return new Date().toISOString().split('T')[0];
  }
}

export interface WhatsAppEnquiryPayload {
  customerName?: string;
  email?: string;
  contactNumber?: string;
  eventType?: string;
  eventDateIso?: string;
  location?: string;
  guestCount?: string;
  preferredStyle?: string;
  requirements?: string;
  serviceTopic?: string;
}

export function buildWhatsAppMessage(payload?: WhatsAppEnquiryPayload): string {
  if (payload?.serviceTopic && !payload.customerName) {
    return [
      'Hello Joy Events!',
      `I am interested in enquiring about ${payload.serviceTopic}.`,
      'Event date: [Event Date]',
      'Event location/suburb: [Location]',
      'Decoration ideas or requirements: [Requirements]',
      'Could you please let me know the next steps?',
      'Thank you.',
    ].join('\n');
  }

  if (payload && (payload.customerName || payload.eventType || payload.requirements)) {
    const formattedDate = payload.eventDateIso
      ? formatAustralianDate(payload.eventDateIso)
      : '[Event Date]';

    const lines = [
      'Hello Joy Events!',
      'I am interested in enquiring about your event decoration services.',
      `My name: ${payload.customerName || '[Customer Name]'}`,
    ];

    if (payload.contactNumber) {
      lines.push(`Contact number: ${payload.contactNumber}`);
    }
    if (payload.email) {
      lines.push(`Email: ${payload.email}`);
    }
    lines.push(`Event type: ${payload.eventType || '[Event Type]'}`);
    lines.push(`Event date: ${formattedDate}`);
    lines.push(`Event location/suburb: ${payload.location || '[Location]'}`);

    if (payload.guestCount) {
      lines.push(`Estimated guest count: ${payload.guestCount}`);
    }
    if (payload.preferredStyle) {
      lines.push(`Preferred decoration style: ${payload.preferredStyle}`);
    }

    lines.push(
      `Decoration requirements: ${payload.requirements || '[Requirements]'}`,
      'Could you please let me know the next steps?',
      'Thank you.',
    );
    return lines.join('\n');
  }

  return [
    'Hello Joy Events!',
    'I am interested in enquiring about your event decoration services.',
    'My name: [Customer Name]',
    'Event type: [Event Type]',
    'Event date: [Event Date]',
    'Event location/suburb: [Location]',
    'Decoration requirements: [Requirements]',
    'Could you please let me know the next steps?',
    'Thank you.',
  ].join('\n');
}

export function buildWhatsAppUrl(payload?: WhatsAppEnquiryPayload): string {
  const message = buildWhatsAppMessage(payload);
  return `${BusinessConfig.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
