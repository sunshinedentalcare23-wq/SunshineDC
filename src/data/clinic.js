/** Sunshine Dental Care — real clinic details (site + Google Maps) */
export const clinic = {
  /** Short public brand (nav, compact UI) */
  brand: 'Sunshine Dental Care',
  /** Full legal / Maps name */
  clinicName: 'Sunshine Dental Care & Surgery',
  /** Chat widget name */
  assistantName: 'Sunshine Assistant',
  consultationFee: 'Rs. 2,500',
  doctor: {
    name: 'Dr. Rahul M. Andani',
    title: 'BDS - Dental Surgeon · Former Lecturer',
    specialization: 'Endodontics · Implant · Orthodontics',
    experience: 'Since 2017',
    credentials: [
      { short: 'B.D.S.', label: 'Bachelor of Dental Surgery (UK)' },
      { short: 'R.D.S.', label: 'Registered Dental Surgeon (Pak)' },
      { short: 'FJDC', label: 'Former Lecturer — Fatima Jinnah Dental College' },
    ],
    focus: ['Endodontics', 'C-Implant', 'C-Ortho'],
    bio: 'As a Bachelor of Dental Surgery (UK) and Registered Dental Surgeon (Pak), Dr. Rahul M. Andani brings clinic-grade precision to everyday family dentistry. A former lecturer at Fatima Jinnah Dental College, he focuses on endodontics, implants and orthodontics — pairing clear explanations with calm, pain-aware care at Sunshine Dental Care in Clifton.',
    rating: '4.9',
    reviews: '26',
    image: '/images/dentist_pic.webp',
  },
  googleReviewsUrl:
    'https://www.google.com/maps/place/Sunshine+dental+care+and+surgery/@24.8266936,67.0339292,17z/data=!3m1!4b1!4m6!3m5!1s0x3eb33dd96f15c585:0x386cbc0c8bc6ea81!8m2!3d24.8266936!4d67.0339292!16s%2Fg%2F11vlk48txn',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Sunshine+dental+care+and+surgery+Clifton+Centre+Karachi&ll=24.8266936,67.0339292&z=17&output=embed',
  /** Production site origin — used for canonical / Open Graph (update when domain is live) */
  siteUrl: 'https://sunshinedentalcare.pk',
  phoneDisplay: '',
  phoneTel: '+923048292940',
  phoneAltDisplay: '0331-3887118',
  phoneAltTel: '+923313887118',
  whatsapp: '923048292940',
  get whatsappUrl() {
    return `https://wa.me/${this.whatsapp}`
  },
  email: 'ziashah098@gmail.com',
  /** Shown for AEO/GEO trust signals */
  contentUpdated: 'August 2026',
  addressLines: [
    'Shop # 73, Clifton Centre',
    'Opposite Mottas Super Store, Schon Circle',
    'Block 5 Clifton, Karachi 75600',
  ],
  locatedIn: 'Clifton Centre · Boat Basin',
  plusCode: 'R2GM+MH Clifton, Karachi',
  hours: {
    weekdays: 'Monday – Saturday: 10:00 AM – 9:00 PM',
    sunday: 'Sunday: Closed',
    short: 'Mon–Sat: 10AM – 9PM',
  },
  social: {
    facebook: 'https://www.facebook.com/share/1E8MvPDSqz/',
    instagram: 'https://www.instagram.com/sunshine.dentalcare95?knvt=MWViNXNrM29wejdlNA==',
    tiktok: 'https://www.tiktok.com/@drrahullohana?_r=1&_t=ZS-9CHQQXEvClB',
  },
  /** Highlights pulled from Google review topics */
  mapHighlights: [
    {
      label: 'Tidy clinic',
      count: '6 mentions',
      image: '/images/clinic/tidy_clinic.webp',
      position: 'center center',
    },
    {
      label: 'Competent dentist',
      count: '5 mentions',
      image: '/images/clinic/Competent-dentist.webp',
      position: 'center 30%',
    },
    {
      label: 'Painless care',
      count: '5 mentions',
      image: '/images/clinic/Painless-care.webp',
      position: 'center 40%',
    },
    {
      label: 'Scaling expertise',
      count: '3 mentions',
      image: '/images/clinic/Scaling-expertise.webp',
      position: 'center 35%',
    },
  ],
  gallery: [
    {
      src: '/images/clinic/clinic-4.webp',
      alt: 'Bright treatment room with modern dental chair',
      caption: 'Natural light · modern chair',
      position: 'center 42%',
      shape: 'portrait',
    },
    {
      src: '/images/clinic/clinic-1.webp',
      alt: 'Fully equipped dental operatory',
      caption: 'Operatory ready for care',
      position: 'center 38%',
      shape: 'portrait',
    },
    {
      src: '/images/clinic/clinic-5.webp',
      alt: 'Dental team treating a patient',
      caption: 'Gentle, focused treatment',
      position: 'center 28%',
      shape: 'portrait',
    },
    {
      src: '/images/maps-all/map-03.webp',
      alt: 'Sunshine Dental Care & Surgery clinic signboard',
      caption: 'Find us at Clifton Centre',
      position: 'center 40%',
      shape: 'wide',
    },
  ],
  /** Real Google Maps result photos — Before & After carousel (map-12 → map-16) */
  beforeAfter: [
    {
      id: 'rebuild-collage',
      src: '/images/maps-all/map-12.webp',
      title: 'Full smile rebuild',
      tag: 'Case story',
      note: 'From missing upper teeth to a complete, bright smile — step by step.',
      detail:
        'We rebuilt the upper arch with a planned bridge/crown sequence — missing teeth replaced, bite restored, and a brighter finished smile.',
      fit: 'contain',
      position: 'center center',
    },
    {
      id: 'crown-front',
      src: '/images/maps-all/map-13.webp',
      title: 'Front tooth crown',
      tag: 'Restorative',
      note: 'A broken front tooth rebuilt with a natural-looking crown.',
      detail:
        'The damaged front tooth was prepared and capped with a natural-looking crown so shape, colour and bite match the rest of the smile.',
      fit: 'cover',
      position: 'center 35%',
    },
    {
      id: 'gap-restore',
      src: '/images/maps-all/map-14.webp',
      title: 'Missing tooth restored',
      tag: 'Bridge / Crown',
      note: 'Gap closed and the smile made whole again.',
      detail:
        'A missing front tooth was replaced and neighbouring decay cleaned up — closing the gap for a complete, even upper line.',
      fit: 'cover',
      position: 'center 40%',
    },
    {
      id: 'after-smile',
      src: '/images/maps-all/map-15.webp',
      title: 'Confident after care',
      tag: 'Finished smile',
      note: 'A restored smile patients are happy to show.',
      detail:
        'After treatment, the patient left with a clean, confident smile — the result of careful restorative work and finishing.',
      fit: 'cover',
      position: 'center 72%',
    },
    {
      id: 'complex-before',
      src: '/images/maps-all/map-16.webp',
      title: 'Complex cases welcome',
      tag: 'Assessment',
      note: 'Decay, staining and damage — assessed, then treated with a clear plan.',
      detail:
        'Heavy staining and decay are assessed first — then we map a clear treatment plan so complex cases are handled step by step.',
      fit: 'cover',
      position: 'center 45%',
    },
  ],
  services: [
    {
      id: 'scaling',
      name: 'Scaling',
      price: 'Rs. 10,000',
      note: 'Deep cleaning that removes plaque and tartar, so gums feel fresher and teeth look cleaner.',
      detail:
        'We gently remove plaque and hardened tartar above and below the gum line, polish the enamel, and leave your mouth feeling fresher — ideal for everyday oral health.',
      includes: ['Plaque & tartar removal', 'Gum-line clean', 'Polish finish'],
      icon: 'sparkle',
      image: '/images/services/Scaling.webp',
    },
    {
      id: 'whitening',
      name: 'Teeth Whitening',
      price: 'Rs. 30,000',
      note: 'Clinic whitening to safely lift stains and give your smile a brighter, more even look.',
      detail:
        'In-clinic whitening lifts surface stains from tea, coffee and everyday wear — carefully controlled so results look bright without harsh DIY damage.',
      includes: ['Chairside whitening', 'Stain assessment', 'Shade guidance'],
      icon: 'smile',
      image: '/images/services/Teeth-Whitening.webp',
    },
    {
      id: 'braces',
      name: 'Braces',
      price: 'Rs. 2 – 3 Lac',
      note: 'Straightens crowded or uneven teeth over time. Final cost depends on your bite and treatment plan.',
      detail:
        'We assess your bite, then plan braces to gradually straighten crowded or uneven teeth. Final cost and duration depend on your case after a chairside review.',
      includes: ['Bite assessment', 'Custom treatment plan', 'Progress reviews'],
      icon: 'braces',
      image: '/images/services/Braces.webp',
    },
    {
      id: 'implant',
      name: 'Dental Implant',
      price: 'Rs. 150K – 300K',
      note: 'A fixed replacement for a missing tooth. Flexible / slow payment options are available after assessment.',
      detail:
        'A titanium implant is placed in the bone, then topped with a custom crown — a fixed replacement that looks and feels like a natural tooth. Payment plans discussed after assessment.',
      includes: ['Bone assessment', 'Implant placement', 'Custom crown finish'],
      icon: 'implant',
      image: '/images/services/Dental-Implant.webp',
    },
    {
      id: 'home-visit',
      name: 'Home Dental Visit',
      price: 'On request',
      note: 'Professional dental care at your doorstep in Karachi — ideal if you cannot visit the clinic.',
      detail:
        'We bring portable equipment and clinic-grade care to your home for check-ups and suitable treatments. Perfect for elderly patients, kids, mobility limits, or busy schedules. Availability confirmed after a short call.',
      includes: ['At-home check-up', 'Portable equipment', 'Safe & hygienic setup'],
      icon: 'home',
      image: '/images/clinic/Competent-dentist.webp',
    },
    {
      id: 'rct',
      name: 'Root Canal (RCT)',
      price: 'Rs. 15,000',
      note: 'Treats infection inside the tooth, eases pain, and helps you keep your natural tooth.',
      detail:
        'When infection reaches the tooth nerve, we clean and seal the canals to stop pain and save your natural tooth — often completed with a protective crown after.',
      includes: ['Infection cleanup', 'Canal sealing', 'Pain relief focus'],
      icon: 'rct',
      image: '/images/services/Root-Canal-RCT.webp',
    },
    {
      id: 'crown-pfm',
      name: 'Crown — PFM',
      price: 'Rs. 15,000',
      note: 'A strong porcelain-on-metal cap that covers a damaged tooth and restores chewing strength.',
      detail:
        'A porcelain-fused-to-metal crown covers a cracked or heavily filled tooth — strong for chewing, with a tooth-coloured outer layer for a natural look.',
      includes: ['Tooth preparation', 'Lab-made crown', 'Fit & bite check'],
      icon: 'crown',
      image: '/images/services/Crown-PFM.webp',
    },
    {
      id: 'crown-zirconia',
      name: 'Crown — Zirconia',
      price: 'Rs. 30,000',
      note: 'A durable, tooth-coloured zirconia crown that looks natural and holds up well for daily use.',
      detail:
        'Full zirconia crowns are metal-free, highly durable and tooth-coloured end-to-end — great when you want strength without a dark metal base showing.',
      includes: ['Metal-free zirconia', 'Natural shade match', 'Strong daily wear'],
      icon: 'crown',
      image: '/images/services/Crown-Zirconia.webp',
    },
  ],
  /** Home dental service highlight (patients who cannot visit clinic) */
  homeService: {
    badge: 'Now offering',
    title: 'Home dental service in Karachi',
    subtitle: 'Quality dental care, now at your doorstep.',
    lead: 'Cannot come to the clinic — mobility, age, kids, or a busy schedule? Sunshine Dental Care brings professional care to your home.',
    highlight:
      'Professional dental care in the comfort of your home — expert services right to your doorstep.',
    image: '/images/home-service-banner.webp',
    benefits: [
      {
        title: 'Complete check-up',
        text: 'Full dental assessment at your home',
        icon: 'check',
      },
      {
        title: 'Safe & hygienic',
        text: 'Professional standards — your safety first',
        icon: 'shield',
      },
      {
        title: 'Saves time',
        text: 'No travel, no waiting room',
        icon: 'clock',
      },
      {
        title: 'For every family',
        text: 'Ideal for elderly, kids & busy people',
        icon: 'users',
      },
    ],
    footers: [
      'Expert care by Dr. Rahul M. Andani',
      'Modern portable equipment',
      'Trusted dental care at home',
    ],
  },
}

export const serviceNames = clinic.services.map((s) => s.name)
