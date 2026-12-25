import { ExamTrack, MockTest } from '../types';

export const EXAM_TRACKS: { id: ExamTrack; label: string }[] = [
  { id: 'all', label: 'All Exams' },
  { id: 'upsc', label: 'UPSC CSE' },
  { id: 'ssc', label: 'SSC & Banking' },
  { id: 'jee', label: 'JEE & NEET' },
  { id: 'state', label: 'State PSC' },
];

export const MOCK_TESTS: MockTest[] = [
  {
    id: 'daily-polity-ca',
    title: 'Daily Current Affairs & Polity Sprint',
    shortTitle: 'Daily Polity & CA Sprint',
    exam: 'upsc',
    examLabel: 'UPSC · STATE PSC',
    badgeLabel: 'ALL-INDIA LIVE MOCK',
    description:
      'Bilingual test covering Union Budget highlights, Article 280 Finance Commission, and ISRO missions.',
    totalQuestionsLabel: 10,
    durationMinutes: 20,
    positiveMarks: 2.0,
    negativeMarks: 0.66,
    markingLabel: '+2 / -0.66',
    languageLabel: 'EN / हिंदी',
    featured: true,
    startIndex: 3, // Opens on Q 04 (Finance Commission Art. 280) to mirror the Stitch Live Quiz screen
    questions: [
      {
        id: 'dp-1',
        subjectTag: 'UNION BUDGET · CA 2025',
        exam: 'upsc',
        avgTimeSec: 38,
        correctOption: 'A',
        en: {
          intro: 'With reference to the Union Budget of India, consider the following statements:',
          statements: [
            'The Annual Financial Statement is laid before Parliament under Article 112 of the Constitution.',
            'Demand for Grants can be introduced in either House of Parliament.',
          ],
          ask: 'Which of the statements given above is/are correct?',
          options: {
            A: '1 only',
            B: '2 only',
            C: 'Both 1 and 2',
            D: 'Neither 1 nor 2',
          },
          explanation:
            'Article 112 mandates the Annual Financial Statement before both Houses. However, under Article 113, Demands for Grants are submitted solely to the Lok Sabha and cannot be voted on in the Rajya Sabha.',
        },
        hi: {
          intro: 'भारत के केंद्रीय बजट के संदर्भ में निम्नलिखित कथनों पर विचार कीजिए:',
          statements: [
            'संविधान के अनुच्छेद 112 के तहत वार्षिक वित्तीय विवरण संसद के समक्ष रखा जाता है।',
            'अनुदान की मांगें संसद के किसी भी सदन में पेश की जा सकती हैं।',
          ],
          ask: 'उपर्युक्त में से कौन-सा/से कथन सही है/हैं?',
          options: {
            A: 'केवल 1',
            B: 'केवल 2',
            C: '1 और 2 दोनों',
            D: 'न तो 1, न ही 2',
          },
          explanation:
            'अनुच्छेद 112 दोनों सदनों के समक्ष वार्षिक वित्तीय विवरण रखने का प्रावधान करता है। परंतु अनुच्छेद 113 के अनुसार अनुदान की मांगें केवल लोक सभा में प्रस्तुत और पारित की जाती हैं।',
        },
      },
      {
        id: 'dp-2',
        subjectTag: 'SPACE & SCIENCE · ISRO',
        exam: 'upsc',
        avgTimeSec: 44,
        correctOption: 'C',
        en: {
          intro: 'Consider the following statements about India’s Aditya-L1 solar mission:',
          statements: [
            'It is positioned in a halo orbit around the Sun-Earth Lagrange Point 1 (L1).',
            'It allows continuous observation of the Sun without occultation or eclipses.',
          ],
          ask: 'Which of the statements given above is/are correct?',
          options: {
            A: '1 only',
            B: '2 only',
            C: 'Both 1 and 2',
            D: 'Neither 1 nor 2',
          },
          explanation:
            'Aditya-L1 operates in a halo orbit around Lagrange Point 1 (approx. 1.5 million km from Earth), giving its seven payloads an uninterrupted view of the solar photosphere, chromosphere, and corona.',
        },
        hi: {
          intro: 'भारत के आदित्य-L1 सौर मिशन के संदर्भ में निम्नलिखित कथनों पर विचार कीजिए:',
          statements: [
            'इसे सूर्य-पृथ्वी लैग्रेंज बिंदु 1 (L1) के चारों ओर हेलो कक्षा में स्थापित किया गया है।',
            'यह बिना किसी ग्रहण या अवरोध के सूर्य का निरंतर अवलोकन करने की अनुमति देता है।',
          ],
          ask: 'उपर्युक्त में से कौन-सा/से कथन सही है/हैं?',
          options: {
            A: 'केवल 1',
            B: 'केवल 2',
            C: '1 और 2 दोनों',
            D: 'न तो 1, न ही 2',
          },
          explanation:
            'आदित्य-L1 पृथ्वी से लगभग 15 लाख किलोमीटर दूर लैग्रेंज बिंदु 1 (L1) की हेलो कक्षा में स्थित है, जिससे यह ग्रहणों के प्रभाव के बिना सूर्य का लगातार अध्ययन कर सकता है।',
        },
      },
      {
        id: 'dp-3',
        subjectTag: 'INDIAN POLITY · FUNDAMENTAL RIGHTS',
        exam: 'upsc',
        avgTimeSec: 36,
        correctOption: 'B',
        en: {
          intro:
            'Which writ is issued by a higher court to a lower court or tribunal to prevent it from exceeding its jurisdiction?',
          ask: 'Select the most accurate option:',
          options: {
            A: 'Mandamus',
            B: 'Prohibition',
            C: 'Quo Warranto',
            D: 'Habeas Corpus',
          },
          explanation:
            'Prohibition ("to forbid") is issued to prevent a lower court or tribunal from exceeding its lawful jurisdiction while proceedings are pending. Certiorari is issued after an order is passed.',
        },
        hi: {
          intro:
            'किसी उच्च न्यायालय द्वारा निचली अदालत या अधिकरण को अपने अधिकार क्षेत्र से बाहर जाने से रोकने के लिए कौन-सी रिट जारी की जाती है?',
          ask: 'सही विकल्प का चयन कीजिए:',
          options: {
            A: 'परमादेश (Mandamus)',
            B: 'प्रतिषेध (Prohibition)',
            C: 'अधिकार-पृच्छा (Quo Warranto)',
            D: 'बंदी प्रत्यक्षीकरण (Habeas Corpus)',
          },
          explanation:
            'प्रतिषेध रिट ("रोकना") किसी अधीनस्थ न्यायालय या अधिकरण को कार्यवाही के दौरान उसके अधिकार क्षेत्र से बाहर जाने से रोकने के लिए जारी की जाती है।',
        },
      },
      {
        id: 'dp-4',
        subjectTag: 'INDIAN POLITY · PYQ 2023',
        exam: 'upsc',
        avgTimeSec: 42,
        correctOption: 'A',
        en: {
          intro:
            'Consider the following statements regarding the Finance Commission of India:',
          statements: [
            'It is a quasi-judicial body constituted under Article 280 of the Constitution.',
            'Its recommendations are strictly binding on the Union Government.',
          ],
          ask: 'Which of the statements given above is/are correct?',
          options: {
            A: '1 only',
            B: '2 only',
            C: 'Both 1 and 2',
            D: 'Neither 1 nor 2',
          },
          explanation:
            'Statement 1 is correct: Article 280 empowers the President to constitute a Finance Commission every five years as a quasi-judicial body. Statement 2 is incorrect: its recommendations are purely advisory, not strictly binding on the Union Government.',
        },
        hi: {
          intro:
            'भारत के वित्त आयोग के संबंध में निम्नलिखित कथनों पर विचार कीजिए:',
          statements: [
            'यह संविधान के अनुच्छेद 280 के तहत गठित एक अर्ध-न्यायिक निकाय है।',
            'इसकी सिफारिशें केंद्र सरकार पर पूरी तरह बाध्यकारी होती हैं।',
          ],
          ask: 'उपर्युक्त में से कौन-सा/से कथन सही है/हैं?',
          options: {
            A: 'केवल 1',
            B: 'केवल 2',
            C: '1 और 2 दोनों',
            D: 'न तो 1, न ही 2',
          },
          explanation:
            'कथन 1 सही है: अनुच्छेद 280 के अंतर्गत राष्ट्रपति प्रत्येक पाँच वर्ष में एक अर्ध-न्यायिक वित्त आयोग का गठन करते हैं। कथन 2 गलत है: आयोग की सिफारिशें केवल सलाहकारी होती हैं, सरकार पर बाध्यकारी नहीं।',
        },
      },
      {
        id: 'dp-5',
        subjectTag: 'INDIAN ECONOMY · RBI POLICY',
        exam: 'upsc',
        avgTimeSec: 40,
        correctOption: 'B',
        en: {
          intro: 'In the context of Indian banking, what is the "Statutory Liquidity Ratio" (SLR)?',
          ask: 'Choose the correct definition:',
          options: {
            A: 'Cash reserves banks must park exclusively with the RBI.',
            B: 'Minimum percentage of net demand and time liabilities banks must keep in liquid assets.',
            C: 'The interest rate at which RBI lends overnight funds to commercial banks.',
            D: 'Maximum share of foreign exchange a bank may hold in treasury bills.',
          },
          explanation:
            'SLR is the fraction of Net Demand and Time Liabilities (NDTL) that scheduled commercial banks must maintain with themselves in cash, gold, or approved government securities. Cash kept with RBI is CRR.',
        },
        hi: {
          intro: 'भारतीय बैंकिंग के संदर्भ में "वैधानिक तरलता अनुपात" (SLR) क्या है?',
          ask: 'सही परिभाषा का चयन कीजिए:',
          options: {
            A: 'वह नकद आरक्षित निधि जो बैंकों को केवल आरबीआई के पास रखनी होती है।',
            B: 'निवल मांग और सावधि देयताओं का न्यूनतम प्रतिशत जिसे बैंकों को तरल परिसंपत्तियों में रखना होता है।',
            C: 'वह ब्याज दर जिस पर आरबीआई वाणिज्यिक बैंकों को अल्पकालिक ऋण देता है।',
            D: 'किसी बैंक द्वारा ट्रेजरी बिल में रखी जा सकने वाली विदेशी मुद्रा की अधिकतम सीमा।',
          },
          explanation:
            'SLR बैंकों की NDTL का वह न्यूनतम हिस्सा है जिसे वे स्वयं के पास नकद, सोना या सरकारी प्रतिभूतियों के रूप में रखते हैं। आरबीआई के पास रखी जाने वाली नकदी को CRR कहते हैं।',
        },
      },
      {
        id: 'dp-6',
        subjectTag: 'CONSTITUTION · AMENDMENTS',
        exam: 'upsc',
        avgTimeSec: 34,
        correctOption: 'C',
        en: {
          intro:
            'Which Constitutional Amendment introduced the Tenth Schedule (Anti-Defection Law) in India?',
          ask: 'Select the correct amendment:',
          options: {
            A: '42nd Amendment Act, 1976',
            B: '44th Amendment Act, 1978',
            C: '52nd Amendment Act, 1985',
            D: '73rd Amendment Act, 1992',
          },
          explanation:
            'The 52nd Constitutional Amendment Act of 1985 added the Tenth Schedule, laying down the grounds for disqualification of legislators on account of defection.',
        },
        hi: {
          intro:
            'किस संविधान संशोधन द्वारा भारत में दसवीं अनुसूची (दल-बदल विरोधी कानून) जोड़ी गई?',
          ask: 'सही संशोधन चुनिए:',
          options: {
            A: '42वाँ संशोधन अधिनियम, 1976',
            B: '44वाँ संशोधन अधिनियम, 1978',
            C: '52वाँ संशोधन अधिनियम, 1985',
            D: '73वाँ संशोधन अधिनियम, 1992',
          },
          explanation:
            '1985 के 52वें संविधान संशोधन अधिनियम ने दसवीं अनुसूची को जोड़ा, जिसमें दल-बदल के आधार पर सांसदों और विधायकों की अयोग्यता का प्रावधान है।',
        },
      },
      {
        id: 'dp-7',
        subjectTag: 'ENVIRONMENT · CA 2025',
        exam: 'upsc',
        avgTimeSec: 41,
        correctOption: 'D',
        en: {
          intro:
            'Which of the following wetlands is correctly paired with its state in India?',
          options: {
            A: 'Loktak Lake — Assam',
            B: 'Chilika Lake — Andhra Pradesh',
            C: 'Keoladeo National Park — Gujarat',
            D: 'Vembanad-Kol Wetland — Kerala',
          },
          explanation:
            'Vembanad-Kol is the largest Ramsar wetland in Kerala. Loktak is in Manipur, Chilika in Odisha, and Keoladeo National Park in Rajasthan.',
        },
        hi: {
          intro:
            'निम्नलिखित में से कौन-सी आर्द्रभूमि अपने राज्य के साथ सही सुमेलित है?',
          options: {
            A: 'लोकतक झील — असम',
            B: 'चिल्का झील — आंध्र प्रदेश',
            C: 'केवलादेव राष्ट्रीय उद्यान — गुजरात',
            D: 'वेम्बनाड-कोल आर्द्रभूमि — केरल',
          },
          explanation:
            'वेम्बनाड-कोल केरल की सबसे बड़ी रामसर आर्द्रभूमि है। लोकतक मणिपुर में, चिल्का ओडिशा में और केवलादेव राजस्थान में स्थित है।',
        },
      },
      {
        id: 'dp-8',
        subjectTag: 'POLITY · PARLIAMENT',
        exam: 'upsc',
        avgTimeSec: 45,
        correctOption: 'B',
        en: {
          intro: 'With reference to a Money Bill under Article 110, consider the following statements:',
          statements: [
            'The decision of the Chairman of the Rajya Sabha is final on whether a bill is a Money Bill.',
            'The Rajya Sabha cannot reject or amend a Money Bill; it can only return it with recommendations within 14 days.',
          ],
          ask: 'Which of the statements given above is/are correct?',
          options: {
            A: '1 only',
            B: '2 only',
            C: 'Both 1 and 2',
            D: 'Neither 1 nor 2',
          },
          explanation:
            'Under Article 110(3), the Speaker of the Lok Sabha—not the Rajya Sabha Chairman—decides whether a bill is a Money Bill. Rajya Sabha can only make recommendations within 14 days.',
        },
        hi: {
          intro: 'अनुच्छेद 110 के तहत धन विधेयक के संदर्भ में निम्नलिखित कथनों पर विचार कीजिए:',
          statements: [
            'कोई विधेयक धन विधेयक है या नहीं, इस पर राज्य सभा के सभापति का निर्णय अंतिम होता है।',
            'राज्य सभा धन विधेयक को अस्वीकार या संशोधित नहीं कर सकती; वह 14 दिनों में केवल सिफारिशें भेज सकती है।',
          ],
          ask: 'उपर्युक्त में से कौन-सा/से कथन सही है/हैं?',
          options: {
            A: 'केवल 1',
            B: 'केवल 2',
            C: '1 और 2 दोनों',
            D: 'न तो 1, न ही 2',
          },
          explanation:
            'अनुच्छेद 110(3) के अनुसार लोक सभा अध्यक्ष का निर्णय अंतिम होता है कि कोई विधेयक धन विधेयक है या नहीं। राज्य सभा इसे 14 दिनों के भीतर केवल सिफारिशों सहित लौटा सकती है।',
        },
      },
      {
        id: 'dp-9',
        subjectTag: 'MODERN HISTORY · PYQ',
        exam: 'upsc',
        avgTimeSec: 39,
        correctOption: 'A',
        en: {
          intro:
            'The "Cabinet Mission Plan" of 1946 proposed which of the following structures for India?',
          options: {
            A: 'A loose three-tier federation with grouped provinces and a weak Centre.',
            B: 'Immediate partition into two sovereign dominions with separate currencies.',
            C: 'A unitary parliamentary republic directly ruled from Whitehall.',
            D: 'A confederation excluding princely states from the Constituent Assembly.',
          },
          explanation:
            'The Cabinet Mission Plan rejected full partition and proposed a three-tier union comprising British Indian provinces grouped into A, B, and C sections plus princely states, with the Centre handling defence, foreign affairs, and communications.',
        },
        hi: {
          intro:
            '1946 के "कैबिनेट मिशन योजना" ने भारत के लिए निम्नलिखित में से किस ढाँचे का प्रस्ताव रखा था?',
          options: {
            A: 'समूहीकृत प्रांतों और सीमित शक्तियों वाले केंद्र के साथ एक त्रि-स्तरीय संघ।',
            B: 'अलग-अलग मुद्राओं वाले दो संप्रभु राज्यों में तत्काल विभाजन।',
            C: 'सीधे लंदन से शासित एक एकात्मक संसदीय गणतंत्र।',
            D: 'रियासतों को संविधान सभा से बाहर रखने वाला महासंघ।',
          },
          explanation:
            'कैबिनेट मिशन ने पूर्ण विभाजन को अस्वीकार करते हुए प्रांतों के तीन समूहों (A, B, C) और रियासतों वाले त्रि-स्तरीय संघ का प्रस्ताव दिया था, जिसमें केंद्र के पास रक्षा, विदेश मामले और संचार थे।',
        },
      },
      {
        id: 'dp-10',
        subjectTag: 'CURRENT AFFAIRS · SCIENCE',
        exam: 'upsc',
        avgTimeSec: 35,
        correctOption: 'D',
        en: {
          intro:
            'Which Indian mission successfully executed a soft landing near the lunar south polar region?',
          options: {
            A: 'Chandrayaan-1',
            B: 'Mangalyaan (MOM)',
            C: 'Chandrayaan-2',
            D: 'Chandrayaan-3',
          },
          explanation:
            'On 23 August 2023, Chandrayaan-3’s Vikram lander achieved a historic soft landing at Shiv Shakti Point near the Moon’s south pole, making India the first country to do so.',
        },
        hi: {
          intro:
            'किस भारतीय मिशन ने चंद्रमा के दक्षिणी ध्रुवीय क्षेत्र के पास सफलतापूर्वक सॉफ्ट लैंडिंग की?',
          options: {
            A: 'चंद्रयान-1',
            B: 'मंगलयान (MOM)',
            C: 'चंद्रयान-2',
            D: 'चंद्रयान-3',
          },
          explanation:
            '23 अगस्त 2023 को चंद्रयान-3 के विक्रम लैंडर ने चंद्रमा के दक्षिणी ध्रुव के निकट "शिव शक्ति प्वाइंट" पर ऐतिहासिक सॉफ्ट लैंडिंग की।',
        },
      },
    ],
  },
  {
    id: 'ssc-cgl-14',
    title: 'SSC CGL Tier-1 Full Mock #14',
    shortTitle: 'SSC CGL Mock #14',
    exam: 'ssc',
    examLabel: 'SSC · BANKING',
    badgeLabel: 'TIER-1 FULL MOCK',
    description:
      'High-yield Quantitative Aptitude, General Awareness, Reasoning, and English comprehension set.',
    totalQuestionsLabel: 6,
    durationMinutes: 15,
    positiveMarks: 2.0,
    negativeMarks: 0.5,
    markingLabel: '+2 / -0.5',
    languageLabel: 'Bilingual',
    questions: [
      {
        id: 'ssc-1',
        subjectTag: 'QUANTITATIVE APTITUDE · PERCENTAGE',
        exam: 'ssc',
        avgTimeSec: 32,
        correctOption: 'B',
        en: {
          intro:
            'If the price of sugar increases by 25%, by what percentage must a household reduce its consumption so that expenditure remains unchanged?',
          options: {
            A: '15%',
            B: '20%',
            C: '22.5%',
            D: '25%',
          },
          explanation:
            'Reduction % = [r / (100 + r)] × 100 = (25 / 125) × 100 = 20%.',
        },
        hi: {
          intro:
            'यदि चीनी की कीमत में 25% की वृद्धि हो जाती है, तो व्यय को समान रखने के लिए एक परिवार को इसकी खपत कितने प्रतिशत कम करनी होगी?',
          options: {
            A: '15%',
            B: '20%',
            C: '22.5%',
            D: '25%',
          },
          explanation:
            'खपत में कमी % = [r / (100 + r)] × 100 = (25 / 125) × 100 = 20%।',
        },
      },
      {
        id: 'ssc-2',
        subjectTag: 'REASONING · NUMBER SERIES',
        exam: 'ssc',
        avgTimeSec: 28,
        correctOption: 'C',
        en: {
          intro: 'Find the next number in the series:',
          ask: '6, 13, 27, 55, ?',
          options: {
            A: '107',
            B: '109',
            C: '111',
            D: '113',
          },
          explanation:
            'Each term follows the rule ×2 + 1: 6×2+1=13, 13×2+1=27, 27×2+1=55, 55×2+1=111.',
        },
        hi: {
          intro: 'श्रृंखला में अगली संख्या ज्ञात कीजिए:',
          ask: '6, 13, 27, 55, ?',
          options: {
            A: '107',
            B: '109',
            C: '111',
            D: '113',
          },
          explanation:
            'प्रत्येक पद ×2 + 1 के नियम का पालन करता है: 6×2+1=13, 13×2+1=27, 27×2+1=55, 55×2+1=111।',
        },
      },
      {
        id: 'ssc-3',
        subjectTag: 'QUANT · TIME & WORK',
        exam: 'ssc',
        avgTimeSec: 40,
        correctOption: 'A',
        en: {
          intro:
            'A can complete a piece of work in 12 days and B in 18 days. Working together, in how many days will they finish the work?',
          options: {
            A: '7.2 days',
            B: '6.8 days',
            C: '8.0 days',
            D: '7.5 days',
          },
          explanation:
            'Combined 1-day work = 1/12 + 1/18 = 5/36. Total time = 36/5 = 7.2 days.',
        },
        hi: {
          intro:
            'A किसी कार्य को 12 दिनों में और B उसे 18 दिनों में पूरा कर सकता है। दोनों मिलकर कार्य कितने दिनों में पूरा करेंगे?',
          options: {
            A: '7.2 दिन',
            B: '6.8 दिन',
            C: '8.0 दिन',
            D: '7.5 दिन',
          },
          explanation:
            'दोनों का 1 दिन का कार्य = 1/12 + 1/18 = 5/36। कुल समय = 36/5 = 7.2 दिन।',
        },
      },
      {
        id: 'ssc-4',
        subjectTag: 'GENERAL AWARENESS · GEOGRAPHY',
        exam: 'ssc',
        avgTimeSec: 25,
        correctOption: 'D',
        en: {
          intro: 'Which river is known as the "Sorrow of Bihar" due to its frequent shifting of course and floods?',
          options: {
            A: 'Gandak',
            B: 'Son',
            C: 'Ghaghara',
            D: 'Kosi',
          },
          explanation:
            'The Kosi River frequently shifts its channel across the northern Bihar plains, carrying heavy silt and causing recurring floods.',
        },
        hi: {
          intro: 'अपने मार्ग में बार-बार परिवर्तन और बाढ़ के कारण किस नदी को "बिहार का शोक" कहा जाता है?',
          options: {
            A: 'गंडक',
            B: 'सोन',
            C: 'घाघरा',
            D: 'कोसी',
          },
          explanation:
            'कोसी नदी अत्यधिक गाद लाने और मार्ग बदलने के कारण उत्तरी बिहार में बार-बार बाढ़ उत्पन्न करती है, इसलिए इसे बिहार का शोक कहा जाता है।',
        },
      },
      {
        id: 'ssc-5',
        subjectTag: 'GENERAL AWARENESS · POLITY',
        exam: 'ssc',
        avgTimeSec: 26,
        correctOption: 'B',
        en: {
          intro: 'Who administers the oath of office to the President of India?',
          options: {
            A: 'Prime Minister of India',
            B: 'Chief Justice of India',
            C: 'Speaker of the Lok Sabha',
            D: 'Vice President of India',
          },
          explanation:
            'Under Article 60, the President takes the oath in the presence of the Chief Justice of India, or in their absence, the senior-most Judge of the Supreme Court.',
        },
        hi: {
          intro: 'भारत के राष्ट्रपति को पद की शपथ कौन दिलाता है?',
          options: {
            A: 'भारत के प्रधानमंत्री',
            B: 'भारत के मुख्य न्यायाधीश',
            C: 'लोक सभा अध्यक्ष',
            D: 'भारत के उपराष्ट्रपति',
          },
          explanation:
            'अनुच्छेद 60 के अनुसार राष्ट्रपति को भारत के मुख्य न्यायाधीश (या उनकी अनुपस्थिति में सर्वोच्च न्यायालय के वरिष्ठतम न्यायाधीश) शपथ दिलाते हैं।',
        },
      },
      {
        id: 'ssc-6',
        subjectTag: 'ENGLISH COMPREHENSION · SYNONYM',
        exam: 'ssc',
        avgTimeSec: 22,
        correctOption: 'A',
        en: {
          intro: 'Choose the word closest in meaning to "PRAGMATIC":',
          options: {
            A: 'Practical',
            B: 'Idealistic',
            C: 'Hesitant',
            D: 'Verbose',
          },
          explanation:
            '"Pragmatic" means dealing with things sensibly and realistically, making "Practical" the closest synonym.',
        },
        hi: {
          intro: '"PRAGMATIC" शब्द का सबसे उपयुक्त समानार्थी शब्द चुनिए:',
          options: {
            A: 'Practical (व्यावहारिक)',
            B: 'Idealistic (आदर्शवादी)',
            C: 'Hesitant (संकोची)',
            D: 'Verbose (वाचाल)',
          },
          explanation:
            '"Pragmatic" का अर्थ व्यावहारिक और यथार्थवादी दृष्टिकोण अपनाने वाला होता है, अतः "Practical" सही विकल्प है।',
        },
      },
    ],
  },
  {
    id: 'jee-physics-2025',
    title: 'JEE Main 2025 Shift-1 Physics PYQ',
    shortTitle: 'JEE Physics PYQ',
    exam: 'jee',
    examLabel: 'JEE · NEET',
    badgeLabel: 'SHIFT-1 PYQ SET',
    description:
      'Electrostatics, Optics, Modern Physics, and Mechanics questions modeled directly on recent Shift-1 papers.',
    totalQuestionsLabel: 6,
    durationMinutes: 18,
    positiveMarks: 4.0,
    negativeMarks: 1.0,
    markingLabel: '+4 / -1',
    languageLabel: 'EN / हिंदी',
    questions: [
      {
        id: 'jee-1',
        subjectTag: 'PHYSICS · RAY OPTICS',
        exam: 'jee',
        avgTimeSec: 54,
        correctOption: 'B',
        en: {
          intro:
            'A convex lens of focal length 20 cm is placed in contact with a concave lens of focal length 40 cm. What is the focal length of the combination?',
          options: {
            A: '+20 cm',
            B: '+40 cm',
            C: '-40 cm',
            D: '+60 cm',
          },
          explanation:
            '1/F = 1/f₁ + 1/f₂ = 1/20 - 1/40 = 1/40. Therefore F = +40 cm (converging combination).',
        },
        hi: {
          intro:
            '20 सेमी फोकस दूरी का एक उत्तल लेंस, 40 सेमी फोकस दूरी के अवतल लेंस के संपर्क में रखा गया है। संयोजन की फोकस दूरी क्या होगी?',
          options: {
            A: '+20 सेमी',
            B: '+40 सेमी',
            C: '-40 सेमी',
            D: '+60 सेमी',
          },
          explanation:
            '1/F = 1/f₁ + 1/f₂ = 1/20 - 1/40 = 1/40। अतः F = +40 सेमी (अभिसारी संयोजन)।',
        },
      },
      {
        id: 'jee-2',
        subjectTag: 'PHYSICS · MODERN PHYSICS',
        exam: 'jee',
        avgTimeSec: 48,
        correctOption: 'C',
        en: {
          intro:
            'If the kinetic energy of a free electron is doubled, by what factor does its de Broglie wavelength change?',
          options: {
            A: 'Increases by √2',
            B: 'Decreases by 2',
            C: 'Decreases by a factor of √2',
            D: 'Remains unchanged',
          },
          explanation:
            'Since λ = h / √(2mK), λ is inversely proportional to √K. Doubling K divides λ by √2.',
        },
        hi: {
          intro:
            'यदि किसी मुक्त इलेक्ट्रॉन की गतिज ऊर्जा दोगुनी कर दी जाए, तो उसकी डी-ब्रोगली तरंगदैर्ध्य किस अनुपात में बदलेगी?',
          options: {
            A: '√2 गुना बढ़ जाएगी',
            B: '2 गुना घट जाएगी',
            C: '√2 गुना घट जाएगी',
            D: 'अपरिवर्तित रहेगी',
          },
          explanation:
            'चूँकि λ = h / √(2mK), अतः λ ∝ 1/√K। गतिज ऊर्जा दोगुनी करने पर तरंगदैर्ध्य 1/√2 गुना हो जाती है।',
        },
      },
      {
        id: 'jee-3',
        subjectTag: 'PHYSICS · ELECTROSTATICS',
        exam: 'jee',
        avgTimeSec: 45,
        correctOption: 'A',
        en: {
          intro:
            'The electric field inside a uniformly charged hollow conducting sphere in electrostatic equilibrium is:',
          options: {
            A: 'Zero everywhere inside',
            B: 'Proportional to distance r from the center',
            C: 'Inversely proportional to r²',
            D: 'Maximum at the center',
          },
          explanation:
            'By Gauss’s law, a Gaussian surface drawn inside the hollow conducting shell encloses zero net charge, so E = 0 everywhere inside.',
        },
        hi: {
          intro:
            'स्थिरवैद्युत साम्यावस्था में एक समान रूप से आवेशित खोखले चालक गोले के भीतर विद्युत क्षेत्र होता है:',
          options: {
            A: 'अंदर हर जगह शून्य',
            B: 'केंद्र से दूरी r के समानुपाती',
            C: 'r² के व्युत्क्रमानुपाती',
            D: 'केंद्र पर अधिकतम',
          },
          explanation:
            'गॉस के नियम के अनुसार, खोखले चालक गोले के भीतर किसी गाउसीय पृष्ठ में परिबद्ध कुल आवेश शून्य होता है, अतः विद्युत क्षेत्र E = 0 होता है।',
        },
      },
      {
        id: 'jee-4',
        subjectTag: 'PHYSICS · KINEMATICS',
        exam: 'jee',
        avgTimeSec: 50,
        correctOption: 'D',
        en: {
          intro:
            'A projectile is launched with speed u at angle θ to the horizontal. At the highest point of its trajectory, its speed is:',
          options: {
            A: 'u',
            B: '0',
            C: 'u sin θ',
            D: 'u cos θ',
          },
          explanation:
            'At peak height the vertical velocity component vanishes (vᵧ = 0), while horizontal velocity remains constant at u cos θ.',
        },
        hi: {
          intro:
            'एक प्रक्षेप्य को क्षैतिज से θ कोण पर u वेग से प्रक्षेपित किया जाता है। इसके पथ के उच्चतम बिंदु पर इसकी चाल होती है:',
          options: {
            A: 'u',
            B: '0',
            C: 'u sin θ',
            D: 'u cos θ',
          },
          explanation:
            'उच्चतम बिंदु पर ऊर्ध्वाधर वेग घटक शून्य हो जाता है, जबकि क्षैतिज वेग u cos θ नियत बना रहता है।',
        },
      },
      {
        id: 'jee-5',
        subjectTag: 'PHYSICS · THERMODYNAMICS',
        exam: 'jee',
        avgTimeSec: 52,
        correctOption: 'B',
        en: {
          intro:
            'In an isothermal expansion of an ideal gas, which of the following quantities remains constant?',
          options: {
            A: 'Pressure',
            B: 'Internal energy',
            C: 'Volume',
            D: 'Entropy',
          },
          explanation:
            'For an ideal gas, internal energy depends solely on absolute temperature (U = f/2 nRT). Since T is constant in an isothermal process, ΔU = 0.',
        },
        hi: {
          intro:
            'किसी आदर्श गैस के समतापीय प्रसार में निम्नलिखित में से कौन-सी राशि नियत रहती है?',
          options: {
            A: 'दाब',
            B: 'आंतरिक ऊर्जा',
            C: 'आयतन',
            D: 'एन्ट्रॉपी',
          },
          explanation:
            'आदर्श गैस की आंतरिक ऊर्जा केवल उसके ताप पर निर्भर करती है। समतापीय प्रक्रम में ताप नियत रहता है, अतः आंतरिक ऊर्जा भी नियत रहती है।',
        },
      },
      {
        id: 'jee-6',
        subjectTag: 'PHYSICS · CURRENT ELECTRICITY',
        exam: 'jee',
        avgTimeSec: 46,
        correctOption: 'C',
        en: {
          intro:
            'Two identical resistors of resistance R each are connected in parallel. Their equivalent resistance is:',
          options: {
            A: '2R',
            B: 'R',
            C: 'R / 2',
            D: 'R / 4',
          },
          explanation:
            'In parallel, 1/Rₑq = 1/R + 1/R = 2/R, which gives Rₑq = R/2.',
        },
        hi: {
          intro:
            'प्रत्येक R प्रतिरोध वाले दो समान प्रतिरोधक समांतर क्रम में जुड़े हैं। उनका तुल्य प्रतिरोध होगा:',
          options: {
            A: '2R',
            B: 'R',
            C: 'R / 2',
            D: 'R / 4',
          },
          explanation:
            'समांतर क्रम में 1/Rₑq = 1/R + 1/R = 2/R, जिससे Rₑq = R/2 प्राप्त होता है।',
        },
      },
    ],
  },
  {
    id: 'state-gk-paper-1',
    title: 'UPPSC & BPSC State GK Paper-I',
    shortTitle: 'State GK Paper-I',
    exam: 'state',
    examLabel: 'STATE PSC',
    badgeLabel: 'STATE GK SPECIAL',
    description:
      'Targeted history, geography, heritage, and administrative facts for Uttar Pradesh and Bihar PCS.',
    totalQuestionsLabel: 5,
    durationMinutes: 12,
    positiveMarks: 2.0,
    negativeMarks: 0.66,
    markingLabel: '+2 / -0.66',
    languageLabel: 'Hindi & EN',
    questions: [
      {
        id: 'st-1',
        subjectTag: 'BIHAR HISTORY · ANCIENT',
        exam: 'state',
        avgTimeSec: 30,
        correctOption: 'A',
        en: {
          intro: 'Where was the First Buddhist Council convened shortly after the Mahaparinirvana of Gautama Buddha?',
          options: {
            A: 'Rajagriha (Sattapanni Cave)',
            B: 'Vaishali',
            C: 'Pataliputra',
            D: 'Kundalvana (Kashmir)',
          },
          explanation:
            'The First Buddhist Council was held at Rajagriha under the patronage of King Ajatashatru and presided over by Mahakassapa.',
        },
        hi: {
          intro: 'गौतम बुद्ध के महापरिनिर्वाण के बाद प्रथम बौद्ध संगीति कहाँ आयोजित की गई थी?',
          options: {
            A: 'राजगृह (सप्तपर्णी गुफा)',
            B: 'वैशाली',
            C: 'पाटलिपुत्र',
            D: 'कुंडलवन (कश्मीर)',
          },
          explanation:
            'प्रथम बौद्ध संगीति मगध शासक अजातशत्रु के संरक्षण में तथा महाकश्यप की अध्यक्षता में राजगृह में हुई थी।',
        },
      },
      {
        id: 'st-2',
        subjectTag: 'UP GEOGRAPHY · DAMS',
        exam: 'state',
        avgTimeSec: 32,
        correctOption: 'C',
        en: {
          intro: 'The Rihand Dam (Govind Ballabh Pant Sagar) is situated in which district of Uttar Pradesh?',
          options: {
            A: 'Varanasi',
            B: 'Prayagraj',
            C: 'Sonbhadra',
            D: 'Mirzapur',
          },
          explanation:
            'Located at Pipri in Sonbhadra district on the Rihand River, its reservoir Govind Ballabh Pant Sagar is India’s largest artificial lake by volume.',
        },
        hi: {
          intro: 'रिहंद बाँध (गोविंद बल्लभ पंत सागर) उत्तर प्रदेश के किस जिले में स्थित है?',
          options: {
            A: 'वाराणसी',
            B: 'प्रयागराज',
            C: 'सोनभद्र',
            D: 'मिर्जापुर',
          },
          explanation:
            'रिहंद नदी पर सोनभद्र जिले के पिपरी में स्थित गोविंद बल्लभ पंत सागर आयतन के अनुसार भारत की सबसे बड़ी कृत्रिम झील है।',
        },
      },
      {
        id: 'st-3',
        subjectTag: 'MODERN HISTORY · 1917',
        exam: 'state',
        avgTimeSec: 28,
        correctOption: 'B',
        en: {
          intro: 'Who invited Mahatma Gandhi to Champaran in 1917 to address the plight of indigo cultivators?',
          options: {
            A: 'Dr. Rajendra Prasad',
            B: 'Raj Kumar Shukla',
            C: 'Anugrah Narayan Sinha',
            D: 'Swami Sahajanand',
          },
          explanation:
            'Peasant leader Raj Kumar Shukla persistently persuaded Gandhi at the 1916 Lucknow session to visit Champaran and investigate the Tinkathia system.',
        },
        hi: {
          intro: '1917 में नील किसानों की समस्या को देखने के लिए महात्मा गांधी को चंपारण आने का निमंत्रण किसने दिया था?',
          options: {
            A: 'डॉ. राजेंद्र प्रसाद',
            B: 'राजकुमार शुक्ल',
            C: 'अनुग्रह नारायण सिन्हा',
            D: 'स्वामी सहजानंद',
          },
          explanation:
            '1916 के लखनऊ अधिवेशन में किसान नेता राजकुमार शुक्ल ने गांधीजी को तिनकठिया प्रथा की जाँच हेतु चंपारण आने के लिए प्रेरित किया।',
        },
      },
      {
        id: 'st-4',
        subjectTag: 'UP HERITAGE · ART',
        exam: 'state',
        avgTimeSec: 27,
        correctOption: 'D',
        en: {
          intro: 'Which traditional craft of Lucknow is famous for delicate hand-embroidery on muslin and cotton fabrics?',
          options: {
            A: 'Phulkari',
            B: 'Kantha',
            C: 'Zardozi of Surat',
            D: 'Chikankari',
          },
          explanation:
            'Lucknow Chikankari is a GI-tagged shadow-work embroidery heritage celebrated across India.',
        },
        hi: {
          intro: 'लखनऊ का कौन-सा पारंपरिक शिल्प मलमल और सूती कपड़ों पर महीन हाथ की कढ़ाई के लिए प्रसिद्ध है?',
          options: {
            A: 'फुलकारी',
            B: 'कांथा',
            C: 'सूरत की जरदोजी',
            D: 'चिकनकारी',
          },
          explanation:
            'लखनऊ की चिकनकारी को भौगोलिक संकेतक (GI टैग) प्राप्त है और यह अपनी नाजुक कढ़ाई शैली के लिए विश्व प्रसिद्ध है।',
        },
      },
      {
        id: 'st-5',
        subjectTag: 'STATE POLITY · LEGISLATURE',
        exam: 'state',
        avgTimeSec: 34,
        correctOption: 'A',
        en: {
          intro: 'Which pair of states BOTH have a bicameral legislature (Vidhan Sabha and Vidhan Parishad)?',
          options: {
            A: 'Uttar Pradesh and Bihar',
            B: 'Uttar Pradesh and Madhya Pradesh',
            C: 'Bihar and Jharkhand',
            D: 'Rajasthan and Bihar',
          },
          explanation:
            'Only six Indian states currently have a bicameral legislature: Andhra Pradesh, Bihar, Karnataka, Maharashtra, Telangana, and Uttar Pradesh.',
        },
        hi: {
          intro: 'निम्नलिखित में से किस राज्य युग्म के दोनों राज्यों में द्विसदनीय विधानमंडल (विधानसभा और विधानपरिषद) है?',
          options: {
            A: 'उत्तर प्रदेश और बिहार',
            B: 'उत्तर प्रदेश और मध्य प्रदेश',
            C: 'बिहार और झारखंड',
            D: 'राजस्थान और बिहार',
          },
          explanation:
            'वर्तमान में केवल छह राज्यों में विधानपरिषद है: आंध्र प्रदेश, बिहार, कर्नाटक, महाराष्ट्र, तेलंगाना और उत्तर प्रदेश।',
        },
      },
    ],
  },
  {
    id: 'upsc-csat-reasoning',
    title: 'UPSC Prelims CSAT Reasoning Set',
    shortTitle: 'CSAT Reasoning Set',
    exam: 'upsc',
    examLabel: 'UPSC · CSAT',
    badgeLabel: 'PAPER-II PRACTICE',
    description:
      'Logical deduction, number systems, seating arrangements, and data sufficiency drills for CSAT.',
    totalQuestionsLabel: 5,
    durationMinutes: 15,
    positiveMarks: 2.5,
    negativeMarks: 0.83,
    markingLabel: '+2.5 / -0.83',
    languageLabel: 'EN / हिंदी',
    questions: [
      {
        id: 'csat-1',
        subjectTag: 'CSAT · NUMBER SYSTEM',
        exam: 'upsc',
        avgTimeSec: 55,
        correctOption: 'C',
        en: {
          intro: 'What is the unit digit of 7⁴³?',
          options: {
            A: '1',
            B: '7',
            C: '3',
            D: '9',
          },
          explanation:
            'Powers of 7 repeat in a cycle of 4: 7¹→7, 7²→9, 7³→3, 7⁴→1. Since 43 mod 4 = 3, the unit digit equals that of 7³, which is 3.',
        },
        hi: {
          intro: '7⁴³ का इकाई का अंक क्या है?',
          options: {
            A: '1',
            B: '7',
            C: '3',
            D: '9',
          },
          explanation:
            '7 की घातों का इकाई अंक हर 4 के चक्र में दोहराता है: 7, 9, 3, 1। चूँकि 43 को 4 से भाग देने पर शेषफल 3 बचता है, अतः इकाई अंक 7³ का इकाई अंक अर्थात् 3 होगा।',
        },
      },
      {
        id: 'csat-2',
        subjectTag: 'CSAT · CLOCKS',
        exam: 'upsc',
        avgTimeSec: 48,
        correctOption: 'B',
        en: {
          intro: 'At 3:30 PM, what is the smaller angle between the hour hand and minute hand of a clock?',
          options: {
            A: '90°',
            B: '75°',
            C: '82.5°',
            D: '60°',
          },
          explanation:
            'Angle = |30H − 5.5M| = |30(3) − 5.5(30)| = |90 − 165| = 75°.',
        },
        hi: {
          intro: 'दोपहर 3:30 बजे घड़ी की घंटे और मिनट की सुइयों के बीच का छोटा कोण कितना होगा?',
          options: {
            A: '90°',
            B: '75°',
            C: '82.5°',
            D: '60°',
          },
          explanation:
            'कोण = |30H − 5.5M| = |30(3) − 5.5(30)| = |90 − 165| = 75°।',
        },
      },
      {
        id: 'csat-3',
        subjectTag: 'CSAT · PERMUTATION',
        exam: 'upsc',
        avgTimeSec: 50,
        correctOption: 'A',
        en: {
          intro: 'In how many distinct ways can the letters of the word "INDIA" be arranged?',
          options: {
            A: '60',
            B: '120',
            C: '48',
            D: '30',
          },
          explanation:
            'There are 5 letters with "I" repeated twice: 5! / 2! = 120 / 2 = 60 distinct arrangements.',
        },
        hi: {
          intro: '"INDIA" शब्द के अक्षरों को कितने अलग-अलग तरीकों से व्यवस्थित किया जा सकता है?',
          options: {
            A: '60',
            B: '120',
            C: '48',
            D: '30',
          },
          explanation:
            'कुल 5 अक्षर हैं जिनमें "I" दो बार आता है: 5! / 2! = 120 / 2 = 60 तरीके।',
        },
      },
      {
        id: 'csat-4',
        subjectTag: 'CSAT · AVERAGE',
        exam: 'upsc',
        avgTimeSec: 42,
        correctOption: 'D',
        en: {
          intro:
            'The average weight of 5 students is 52 kg. When a sixth student joins, the average increases by 1 kg. What is the weight of the sixth student?',
          options: {
            A: '53 kg',
            B: '55 kg',
            C: '57 kg',
            D: '58 kg',
          },
          explanation:
            'Initial sum = 5 × 52 = 260 kg. New sum = 6 × 53 = 318 kg. Sixth student’s weight = 318 − 260 = 58 kg.',
        },
        hi: {
          intro:
            '5 छात्रों का औसत भार 52 किग्रा है। छठे छात्र के शामिल होने पर औसत 1 किग्रा बढ़ जाता है। छठे छात्र का भार क्या है?',
          options: {
            A: '53 किग्रा',
            B: '55 किग्रा',
            C: '57 किग्रा',
            D: '58 किग्रा',
          },
          explanation:
            'प्रारंभिक योग = 5 × 52 = 260 किग्रा। नया योग = 6 × 53 = 318 किग्रा। छठे छात्र का भार = 318 − 260 = 58 किग्रा।',
        },
      },
      {
        id: 'csat-5',
        subjectTag: 'CSAT · SYLLOGISM',
        exam: 'upsc',
        avgTimeSec: 44,
        correctOption: 'B',
        en: {
          intro: 'Read the statements:',
          statements: [
            'All rivers are water bodies.',
            'Some water bodies are protected wetlands.',
          ],
          ask: 'Which conclusion definitely follows?',
          options: {
            A: 'All rivers are protected wetlands.',
            B: 'Neither "all rivers are wetlands" nor "no river is a wetland" definitely follows.',
            C: 'No river is a protected wetland.',
            D: 'All protected wetlands are rivers.',
          },
          explanation:
            'The subset of water bodies that are wetlands may or may not overlap with rivers, so no definite universal inclusion or exclusion follows.',
        },
        hi: {
          intro: 'दिए गए कथनों को पढ़िए:',
          statements: [
            'सभी नदियाँ जल निकाय हैं।',
            'कुछ जल निकाय संरक्षित आर्द्रभूमियाँ हैं।',
          ],
          ask: 'कौन-सा निष्कर्ष निश्चित रूप से निकलता है?',
          options: {
            A: 'सभी नदियाँ संरक्षित आर्द्रभूमियाँ हैं।',
            B: 'न तो "सभी नदियाँ आर्द्रभूमि हैं" और न ही "कोई नदी आर्द्रभूमि नहीं है" निश्चित है।',
            C: 'कोई नदी संरक्षित आर्द्रभूमि नहीं है।',
            D: 'सभी संरक्षित आर्द्रभूमियाँ नदियाँ हैं।',
          },
          explanation:
            'जल निकायों का जो भाग आर्द्रभूमि है, वह नदियों से जुड़ भी सकता है और नहीं भी। अतः कोई भी निश्चित निष्कर्ष नहीं निकलता।',
        },
      },
    ],
  },
];
