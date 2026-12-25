import { BookItem } from '../types';

export const BOOKS: BookItem[] = [
  {
    id: 'indian-polity',
    title: 'Indian Polity',
    authorLine: 'M. Laxmikanth · 7th Ed.',
    categoryLabel: 'UPSC · STATE',
    metaLine: 'Ch. 12 · Offline',
    exam: 'upsc',
    coverUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDAgNKe3TIHLgpPhJWuJmSWKQDXPuRSro_uwPD7tv7lNFT37hj9q1wbEg5Kq9MJz2kgTl4rtPJ0GIWN0Q1VShwjo8XN6ExRNoI0aA-4S0H_nkUjZ05RGea7O7LOTbzhUsHf8IHfoAHyiQesrwfbwheAdlZrT80bNBPHz3JvdZ-Si3AHaB_tJqpsGleLyUq5SUDXlvbUHbS2-D03srxG49IKByyET5KE2cE1YzUjfrUdchmL0Qzg',
    coverAlt: 'Indian Polity textbook cover',
    coverAccent: '#1B4332',
    coverBg: '#DCE8DF',
    coverEdition: '7th Edition',
    editionYear: '2024',
    description:
      'Comprehensive constitutional framework reference covering Fundamental Rights, Parliament, Judiciary, Federalism, and Constitutional Bodies.',
    chapters: [
      {
        number: 1,
        title: 'Historical Background',
        summary:
          'Traces the constitutional evolution of India from the Regulating Act of 1773 through the Government of India Act 1935 and the Indian Independence Act of 1947.',
        keyPoints: [
          'Regulating Act 1773 designated the Governor of Bengal as Governor-General of Bengal.',
          'Charter Act 1833 made the Governor-General of India and introduced legislative centralisation.',
          'Government of India Act 1935 introduced provincial autonomy and federal scheme.',
        ],
        readMinutes: 14,
      },
      {
        number: 12,
        title: 'Parliamentary System & Federalism',
        summary:
          'Contrasts the Indian parliamentary model with the presidential system and outlines cooperative federal institutions including the Finance Commission and Inter-State Council.',
        keyPoints: [
          'Collective responsibility of the Council of Ministers to the Lok Sabha (Article 75).',
          'Single Constitution and integrated judiciary give India a quasi-federal balance.',
          'Finance Commission under Article 280 recommends vertical and horizontal tax devolution.',
        ],
        readMinutes: 18,
      },
      {
        number: 22,
        title: 'Parliament & Legislative Procedure',
        summary:
          'Detailed guide to Ordinary Bills, Money Bills (Article 110), Financial Bills, and Parliamentary Committees.',
        keyPoints: [
          'Speaker of Lok Sabha holds final authority to certify a Money Bill.',
          'Joint sitting (Article 108) cannot be summoned for Money or Constitutional Amendment Bills.',
          'Rajya Sabha must return a Money Bill within 14 days.',
        ],
        readMinutes: 22,
      },
    ],
  },
  {
    id: 'ncert-physics-12',
    title: 'NCERT Physics XII',
    authorLine: 'Part I & II · Optics',
    categoryLabel: 'JEE · NEET',
    metaLine: '14 Chapters · PDF',
    exam: 'jee',
    coverUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCxeHFigaWySD2u_SdR9-RazX46YIVO6NOrAwiCmlszEtEbVbkurNFR30JOgR8HMT2y3jopfUU1BftIOT-4u4pQkCpfHY3xeQkmHv4V4OP3f2ctBpFNIOP1WXIk3lOv4Rbw_dhe33OvBy2tNw0yCkBv7Hk4OX-BABEVqplJwsxzNoia_eJffR32VW3nxOkusEOKQsL1kUP_msw53RuKbuUR8fannXKMY6jwEYrRvUdTCZX39HJQpw',
    coverAlt: 'NCERT Class 12 Physics textbook cover',
    coverAccent: '#234E70',
    coverBg: '#E1EAF0',
    coverEdition: 'NCERT Official',
    editionYear: '2025',
    description:
      'Core Class XII textbook covering Electrostatics, Magnetism, Ray & Wave Optics, Dual Nature of Radiation, and Semiconductor Electronics.',
    chapters: [
      {
        number: 1,
        title: 'Electric Charges and Fields',
        summary:
          'Coulomb’s law, electric field lines, dipoles, and Gauss’s theorem applied to symmetrical charge distributions.',
        keyPoints: [
          'Net electric flux through a closed surface equals q_enclosed / ε₀.',
          'Field inside a hollow charged conductor is identically zero.',
          'Electric dipole experiences zero net force in a uniform electric field.',
        ],
        readMinutes: 16,
      },
      {
        number: 9,
        title: 'Ray Optics and Optical Instruments',
        summary:
          'Reflection, refraction, total internal reflection, lens-maker’s formula, prisms, and resolving power of microscopes and telescopes.',
        keyPoints: [
          'Lens-maker’s formula: 1/f = (n − 1)(1/R₁ − 1/R₂).',
          'For thin lenses in contact: 1/F = 1/f₁ + 1/f₂.',
          'Critical angle satisfies sin(i_c) = n₂ / n₁ for denser to rarer medium.',
        ],
        readMinutes: 20,
      },
      {
        number: 11,
        title: 'Dual Nature of Radiation & Matter',
        summary:
          'Einstein’s photoelectric equation, threshold frequency, stopping potential, and de Broglie matter waves.',
        keyPoints: [
          'K_max = hν − Φ₀; stopping potential depends on frequency, not intensity.',
          'de Broglie wavelength λ = h / p = h / √(2mK).',
          'Wave-particle duality confirmed experimentally via electron diffraction.',
        ],
        readMinutes: 15,
      },
    ],
  },
  {
    id: 'quant-reasoning',
    title: 'Quant & Reasoning',
    authorLine: 'R.S. Aggarwal · Solved',
    categoryLabel: 'SSC · BANKING',
    metaLine: '42 Topics · Notes',
    exam: 'ssc',
    coverUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCzYICWWbi-3iQyLK12nf5ITOB-bJOgk3gv2HJTJCBvpXWH9oIQr3HM7IZTHbpb9uT2CfQcDYsDhKwyBLJlmVhZ_OR7cGJ6tRa2TnHXIauvwRh1bsamUF_MU_GKhPgT7ODCWJFlX2XQYkEmiW8ywMa4w7R3y33-NccBHK19z2gN9g95b0CzacP6O6TjWnfaofsos7So12_MpHNlYy8kT5szbhM42pDIiQGOOLm38pqcfDM0Hr0',
    coverAlt: 'Quantitative Aptitude textbook cover',
    coverAccent: '#B45309',
    coverBg: '#F4E8DC',
    coverEdition: 'Solved Edition',
    editionYear: '2025',
    description:
      'High-speed shortcut techniques and solved examples across Percentages, Profit & Loss, Time & Work, Number Series, and Syllogisms.',
    chapters: [
      {
        number: 4,
        title: 'Percentage & Consumption Ratios',
        summary:
          'Rapid mental conversions between fractions and percentages plus constant-expenditure reduction formulas.',
        keyPoints: [
          'When price rises by r%, consumption cut = r / (100 + r) × 100%.',
          'Successive changes of a% and b% yield net change = a + b + (ab/100)%.',
          'Memorise fraction equivalents from 1/2 down to 1/16 for Tier-1 speed.',
        ],
        readMinutes: 12,
      },
      {
        number: 15,
        title: 'Time, Work & Pipes',
        summary:
          'LCM efficiency method to solve multi-worker, alternating-day, and cistern problems without fractions.',
        keyPoints: [
          'Assume total work = LCM of individual day counts.',
          'Efficiency is inversely proportional to time taken for fixed work.',
          'Combined rate = sum of individual rates (negative for outlet pipes).',
        ],
        readMinutes: 14,
      },
    ],
  },
  {
    id: 'spectrum-modern-history',
    title: 'Modern India Brief',
    authorLine: 'Rajiv Ahir · Spectrum',
    categoryLabel: 'UPSC · STATE',
    metaLine: '39 Chapters · Notes',
    exam: 'upsc',
    coverAlt: 'A Brief History of Modern India cover',
    coverAccent: '#7C2D12',
    coverBg: '#EFE3D8',
    coverEdition: 'Revised Ed.',
    editionYear: '2024',
    description:
      'Chronological revision compendium covering socio-religious reform movements, the 1857 revolt, and the Gandhian national movement.',
    chapters: [
      {
        number: 1,
        title: 'Socio-Religious Reform Movements',
        summary:
          'Key institutions led by Raja Ram Mohan Roy, Jyotiba Phule, Swami Vivekananda, and Sir Syed Ahmad Khan.',
        keyPoints: [
          'Brahmo Samaj founded in 1828 to promote monotheism and social reform.',
          'Satyashodhak Samaj (1873) pioneered anti-caste education in Maharashtra.',
          'Aligarh Movement championed modern scientific education.',
        ],
        readMinutes: 16,
      },
      {
        number: 14,
        title: 'Cabinet Mission & Transfer of Power',
        summary:
          'Analysis of the Cripps Mission, Quit India Movement, Shimla Conference, and Cabinet Mission Plan of 1946.',
        keyPoints: [
          'Quit India resolution passed at Gowalia Tank, Bombay on 8 August 1942.',
          'Cabinet Mission rejected immediate partition and proposed a three-tier union.',
          'Constituent Assembly held its first sitting on 9 December 1946.',
        ],
        readMinutes: 19,
      },
    ],
  },
  {
    id: 'indian-economy-ncert',
    title: 'Macroeconomics XII',
    authorLine: 'NCERT · Banking & GDP',
    categoryLabel: 'UPSC · SSC',
    metaLine: '6 Chapters · PDF',
    exam: 'ssc',
    coverAlt: 'NCERT Introductory Macroeconomics cover',
    coverAccent: '#15803D',
    coverBg: '#DFEBE2',
    coverEdition: 'NCERT XI–XII',
    editionYear: '2025',
    description:
      'Foundational guide to National Income accounting, Money & Banking (SLR, CRR, Repo), Government Budget, and Balance of Payments.',
    chapters: [
      {
        number: 3,
        title: 'Money and Banking Tools',
        summary:
          'Quantitative and qualitative instruments used by the Reserve Bank of India to manage inflation and credit liquidity.',
        keyPoints: [
          'CRR is held as cash reserves exclusively with the RBI.',
          'SLR is maintained by banks in cash, gold, or government securities.',
          'Repo rate is the short-term repurchase lending rate for banks.',
        ],
        readMinutes: 14,
      },
    ],
  },
  {
    id: 'up-bihar-gk',
    title: 'UP & Bihar State GK',
    authorLine: 'State PCS Compendium',
    categoryLabel: 'STATE PSC',
    metaLine: '24 Units · Bilingual',
    exam: 'state',
    coverAlt: 'UP and Bihar State GK Compendium cover',
    coverAccent: '#9A3412',
    coverBg: '#F2E5DC',
    coverEdition: '2025 Special',
    editionYear: '2025',
    description:
      'District-wise geography, ancient Magadha heritage, GI-tagged crafts, rivers, dams, and constitutional facts for UPPSC & BPSC.',
    chapters: [
      {
        number: 1,
        title: 'Ancient Magadha & Buddhist Councils',
        summary:
          'High-yield chronology of Rajagriha, Vaishali, Pataliputra, and Kundalvana councils with presiding monks and royal patrons.',
        keyPoints: [
          '1st Council: Rajagriha, Ajatashatru, Mahakassapa.',
          '2nd Council: Vaishali, Kalashoka, Sabakami.',
          '3rd Council: Pataliputra, Ashoka, Moggaliputta Tissa.',
        ],
        readMinutes: 11,
      },
    ],
  },
];
