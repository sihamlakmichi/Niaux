export const languages = {
  en: { name: "English", dir: "ltr" },
  ar: { name: "العربية", dir: "rtl" },
  fr: { name: "Français", dir: "ltr" },
} as const;

export type Language = keyof typeof languages;

export const translations = {
  en: {
    // Navigation
    nav: {
      home: "Home",
      program: "Program",
      curriculum: "Curriculum",
      contact: "Contact",
      enroll: "Enroll Now",
    },
    // Hero Section
    hero: {
      badge: "Professional Trading Education",
      title: "NEVUX Trading Academy",
      subtitle: "From Beginner to Institutional Trader",
      description:
        "Master the art of trading with our comprehensive 3-month program covering Price Action, Smart Money Concept, and ICT strategies.",
      cta: "Start Your Journey",
      duration: "3 Months",
      sessions: "3 Sessions/Week",
      sessionLength: "1 Hour/Session",
    },
    // Program Overview
    program: {
      title: "Program Overview",
      subtitle: "A structured path to trading mastery",
      month1: {
        title: "Month 1",
        subtitle: "Foundations + Price Action",
        description:
          "Build your trading foundation with market basics, candlestick patterns, and price action strategies.",
      },
      month2: {
        title: "Month 2",
        subtitle: "Smart Money Concept",
        description:
          "Understand institutional trading with liquidity concepts, order blocks, and fair value gaps.",
      },
      month3: {
        title: "Month 3",
        subtitle: "ICT & Professional Trading",
        description:
          "Master advanced ICT concepts and develop your own profitable trading strategy.",
      },
    },
    // Curriculum
    curriculum: {
      title: "Complete Curriculum",
      subtitle: "12 weeks of intensive training",
      weeks: {
        week1: {
          title: "Week 1",
          topics: [
            "Introduction to Trading & Market Types",
            "Basic Concepts: Buy, Sell, Lot, Spread",
            "Trading Platforms: MT4/MT5",
            "Market Structure (Highs & Lows)",
          ],
        },
        week2: {
          title: "Week 2",
          topics: [
            "Japanese Candlesticks",
            "Engulfing Pattern",
            "Pin Bar Pattern",
            "Inside Bar & Trend Identification",
          ],
        },
        week3: {
          title: "Week 3",
          topics: [
            "Support & Resistance",
            "True vs False Breakouts",
            "Supply & Demand Zones",
          ],
        },
        week4: {
          title: "Week 4",
          topics: [
            "Capital Management (1%-2%)",
            "Stop Loss & Take Profit",
            "Trading Psychology & Discipline",
          ],
        },
        week5: {
          title: "Week 5",
          topics: [
            "Liquidity Concept",
            "Equal Highs & Lows (EQH/EQL)",
            "Stop Loss Hunting & Price Manipulation",
          ],
        },
        week6: {
          title: "Week 6",
          topics: [
            "Order Blocks",
            "Bullish vs Bearish Order Blocks",
            "Entry from Order Block Zones",
          ],
        },
        week7: {
          title: "Week 7",
          topics: [
            "Fair Value Gap (FVG)",
            "Imbalance Zones",
            "Combining Order Blocks & FVG",
          ],
        },
        week8: {
          title: "Week 8",
          topics: [
            "Trading Sessions",
            "London Kill Zone",
            "New York Kill Zone",
            "Best Entry Times",
          ],
        },
        week9: {
          title: "Week 9",
          topics: [
            "ICT Market Structure",
            "Break of Structure (BOS)",
            "Change of Character (CHoCH)",
            "Premium & Discount Zones",
          ],
        },
        week10: {
          title: "Week 10",
          topics: ["ICT Models", "Judas Swing", "ICT 2022 Model"],
        },
        week11: {
          title: "Week 11",
          topics: [
            "Multi-Timeframe Analysis",
            "Live Trading Practice",
            "Position Sizing",
          ],
        },
        week12: {
          title: "Week 12",
          topics: [
            "Trade Review & Analysis",
            "Trading Journal",
            "Strategy Refinement",
            "Final Assessment",
          ],
        },
      },
    },
    // Strategy
    strategy: {
      title: "Final Strategy",
      subtitle: "The NEVUX Trading Method",
      steps: [
        {
          title: "Higher Timeframe",
          description: "Identify trend direction and liquidity zones",
        },
        {
          title: "Lower Timeframe",
          description: "Confirm price action signals",
        },
        {
          title: "Entry",
          description: "Execute from Order Block or FVG",
        },
        {
          title: "Risk/Reward",
          description: "Target 1:3 to 1:5 ratio",
        },
      ],
    },
    // CTA
    cta: {
      title: "Ready to Transform Your Trading?",
      subtitle: "Join NEVUX Academy and start your journey to becoming a professional trader.",
      button: "Enroll Now",
    },
    // Footer
    footer: {
      rights: "All rights reserved.",
      tagline: "From Beginner to Institutional Trader",
      description: "NEVUX Trading Academy is your gateway to professional trading. We provide comprehensive education covering Price Action, Smart Money Concept, and ICT strategies.",
      quickLinks: "Quick Links",
      contactUs: "Contact Us",
      followUs: "Follow Us",
      email: "Email",
      phone: "Phone",
      address: "Address",
    },
    // Contact Page
    contact: {
      title: "Contact Us",
      subtitle: "Get in touch with our team",
      form: {
        name: "Full Name",
        email: "Email Address",
        subject: "Subject",
        message: "Your Message",
        submit: "Send Message",
        success: "Message sent successfully!",
        error: "Failed to send message. Please try again.",
      },
      info: {
        title: "Contact Information",
        subtitle: "Reach out to us through any of these channels",
      },
    },
    // About/Description Page
    about: {
      title: "About NEVUX Academy",
      subtitle: "Your Journey to Professional Trading",
      mission: {
        title: "Our Mission",
        description: "To transform aspiring traders into confident, disciplined professionals by providing world-class education in Price Action, Smart Money Concept, and ICT trading strategies.",
      },
      vision: {
        title: "Our Vision",
        description: "To create a global community of successful traders who trade with institutional precision and unwavering discipline.",
      },
      values: {
        title: "Our Values",
        items: [
          { title: "Excellence", description: "We strive for the highest quality in everything we teach." },
          { title: "Integrity", description: "We teach only proven strategies that work in real markets." },
          { title: "Support", description: "We are committed to your success every step of the way." },
          { title: "Innovation", description: "We continuously update our curriculum with the latest market insights." },
        ],
      },
      whyUs: {
        title: "Why Choose NEVUX?",
        reasons: [
          "3 months of intensive, structured training",
          "From complete beginner to institutional-level trader",
          "Live trading sessions and real-time market analysis",
          "Personalized feedback and mentorship",
          "Access to exclusive trading community",
          "Lifetime access to course materials",
        ],
      },
    },
  },
  ar: {
    // Navigation
    nav: {
      home: "الرئيسية",
      program: "البرنامج",
      curriculum: "المنهج",
      contact: "اتصل بنا",
      enroll: "سجل الآن",
    },
    // Hero Section
    hero: {
      badge: "تعليم التداول الاحترافي",
      title: "أكاديمية NEVUX للتداول",
      subtitle: "من مبتدئ إلى متداول مؤسسي",
      description:
        "أتقن فن التداول مع برنامجنا الشامل لمدة 3 أشهر يغطي حركة السعر ومفهوم المال الذكي واستراتيجيات ICT.",
      cta: "ابدأ رحلتك",
      duration: "3 أشهر",
      sessions: "3 حصص/أسبوع",
      sessionLength: "ساعة/حصة",
    },
    // Program Overview
    program: {
      title: "نظرة عامة على البرنامج",
      subtitle: "مسار منظم نحو إتقان التداول",
      month1: {
        title: "الشهر الأول",
        subtitle: "الأساسيات + حركة السعر",
        description:
          "بناء أساسيات التداول مع أساسيات السوق وأنماط الشموع واستراتيجيات حركة السعر.",
      },
      month2: {
        title: "الشهر الثاني",
        subtitle: "مفهوم المال الذكي",
        description:
          "فهم التداول المؤسسي مع مفاهيم السيولة وكتل الأوامر وفجوات القيمة العادلة.",
      },
      month3: {
        title: "الشهر الثالث",
        subtitle: "ICT والتداول الاحترافي",
        description:
          "إتقان مفاهيم ICT المتقدمة وتطوير استراتيجية التداول المربحة الخاصة بك.",
      },
    },
    // Curriculum
    curriculum: {
      title: "المنهج الكامل",
      subtitle: "12 ��سبوعًا من التدريب المكثف",
      weeks: {
        week1: {
          title: "الأسبوع 1",
          topics: [
            "مقدمة في التداول وأنواع الأسواق",
            "المفاهيم الأساسية: شراء، بيع، لوت، سبريد",
            "منصات التداول: MT4/MT5",
            "هيكل السوق (القمم والقيعان)",
          ],
        },
        week2: {
          title: "الأسبوع 2",
          topics: [
            "الشموع اليابانية",
            "نموذج الابتلاع",
            "نموذج البن بار",
            "الشمعة الداخلية وتحديد الاتجاه",
          ],
        },
        week3: {
          title: "الأسبوع 3",
          topics: [
            "الدعم والمقاومة",
            "الاختراق الحقيقي والوهمي",
            "مناطق العرض والطلب",
          ],
        },
        week4: {
          title: "الأسبوع 4",
          topics: [
            "إدارة رأس المال (1%-2%)",
            "وقف الخسارة وجني الأرباح",
            "علم نفس المتداول والانضباط",
          ],
        },
        week5: {
          title: "الأسبوع 5",
          topics: [
            "مفهوم السيولة",
            "القمم والقيعان المتساوية (EQH/EQL)",
            "اصطياد أوامر وقف الخسارة والتلاعب السعري",
          ],
        },
        week6: {
          title: "الأسبوع 6",
          topics: [
            "كتل الأوامر",
            "كتلة الأوامر الصاعدة والهابطة",
            "الدخول من مناطق كتل الأوامر",
          ],
        },
        week7: {
          title: "الأسبوع 7",
          topics: [
            "فجوة القيمة العادلة (FVG)",
            "مناطق عدم التوازن",
            "الدمج بين كتل الأوامر و FVG",
          ],
        },
        week8: {
          title: "الأسبوع 8",
          topics: [
            "جلسات التداول",
            "منطقة قتل لندن",
            "منطقة قتل نيويورك",
            "أفضل أوقات الدخول",
          ],
        },
        week9: {
          title: "الأسبوع 9",
          topics: [
            "هيكل السوق حسب ICT",
            "كسر الهيكل (BOS)",
            "تغير الاتجاه (CHoCH)",
            "مناطق الممتاز والخصم",
          ],
        },
        week10: {
          title: "الأسبوع 10",
          topics: ["نماذج ICT", "حركة يهوذا", "نموذج ICT 2022"],
        },
        week11: {
          title: "الأسبوع 11",
          topics: [
            "التحليل متعدد الأطر الزمنية",
            "التداول المباشر",
            "تحديد حجم الصفقة",
          ],
        },
        week12: {
          title: "الأسبوع 12",
          topics: [
            "مراجعة الصفقات",
            "دفتر التداول",
            "تحسين الاستراتيجية",
            "التقييم النهائي",
          ],
        },
      },
    },
    // Strategy
    strategy: {
      title: "الاستراتيجية النهائية",
      subtitle: "طريقة NEVUX للتداول",
      steps: [
        {
          title: "الإطار الزمني الكبير",
          description: "تحديد الاتجاه ومناطق السيولة",
        },
        {
          title: "الإطار الزمني الصغير",
          description: "تأكيد إشارات حركة السعر",
        },
        {
          title: "الدخول",
          description: "التنفيذ من كتلة الأوامر أو FVG",
        },
        {
          title: "المخاطرة/العائد",
          description: "استهداف نسبة 1:3 إلى 1:5",
        },
      ],
    },
    // CTA
    cta: {
      title: "هل أنت مستعد لتحويل تداولك؟",
      subtitle: "انضم إلى أكاديمية NEVUX وابدأ رحلتك لتصبح متداولًا محترفًا.",
      button: "سجل الآن",
    },
    // Footer
    footer: {
      rights: "جميع الحقوق محفوظة.",
      tagline: "من مبتدئ إلى متداول مؤسسي",
      description: "أكاديمية NEVUX للتداول هي بوابتك نحو التداول الاحترافي. نقدم تعليمًا شاملاً يغطي حركة السعر ومفهوم المال الذكي واستراتيجيات ICT.",
      quickLinks: "روابط سريعة",
      contactUs: "اتصل بنا",
      followUs: "تابعنا",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      address: "العنوان",
    },
    // Contact Page
    contact: {
      title: "اتصل بنا",
      subtitle: "تواصل مع فريقنا",
      form: {
        name: "الاسم الكامل",
        email: "البريد الإلكتروني",
        subject: "الموضوع",
        message: "رسالتك",
        submit: "إرسال الرسالة",
        success: "تم إرسال الرسالة بنجاح!",
        error: "فشل إرسال الرسالة. حاول مرة أخرى.",
      },
      info: {
        title: "معلومات الاتصال",
        subtitle: "تواصل معنا عبر أي من هذه القنوات",
      },
    },
    // About/Description Page
    about: {
      title: "عن أكاديمية NEVUX",
      subtitle: "رحلتك نحو التداول الاحترافي",
      mission: {
        title: "مهمتنا",
        description: "تحويل المتداولين الطموحين إلى محترفين واثقين ومنضبطين من خلال توفير تعليم عالمي المستوى في حركة السعر ومفهوم المال الذكي واستراتيجيات ICT.",
      },
      vision: {
        title: "رؤيتنا",
        description: "إنشاء مجتمع عالمي من المتداولين الناجحين الذين يتداولون بدقة مؤسسية وانضباط لا يتزعزع.",
      },
      values: {
        title: "قيمنا",
        items: [
          { title: "التميز", description: "نسعى لأعلى جودة في كل ما نعلمه." },
          { title: "النزاهة", description: "نعلم فقط الاستراتيجيات المثبتة التي تعمل في الأسواق الحقيقية." },
          { title: "الدعم", description: "نحن ملتزمون بنجاحك في كل خطوة." },
          { title: "الابتكار", description: "نقوم بتحديث منهجنا باستمرار مع أحدث رؤى السوق." },
        ],
      },
      whyUs: {
        title: "لماذا تختار NEVUX؟",
        reasons: [
          "3 أشهر من التدريب المكثف والمنظم",
          "من مبتدئ تمامًا إلى متداول على مستوى المؤسسات",
          "جلسات تداول مباشرة وتحليل السوق في الوقت الفعلي",
          "ملاحظات شخصية وإرشاد",
          "الوصول إلى مجتمع تداول حصري",
          "وصول مدى الحياة لمواد الدورة",
        ],
      },
    },
  },
  fr: {
    // Navigation
    nav: {
      home: "Accueil",
      program: "Programme",
      curriculum: "Curriculum",
      contact: "Contact",
      enroll: "S'inscrire",
    },
    // Hero Section
    hero: {
      badge: "Formation Trading Professionnelle",
      title: "Académie de Trading NEVUX",
      subtitle: "Du Débutant au Trader Institutionnel",
      description:
        "Maîtrisez l'art du trading avec notre programme complet de 3 mois couvrant le Price Action, le Smart Money Concept et les stratégies ICT.",
      cta: "Commencer Votre Parcours",
      duration: "3 Mois",
      sessions: "3 Sessions/Semaine",
      sessionLength: "1 Heure/Session",
    },
    // Program Overview
    program: {
      title: "Aperçu du Programme",
      subtitle: "Un parcours structuré vers la maîtrise du trading",
      month1: {
        title: "Mois 1",
        subtitle: "Fondamentaux + Price Action",
        description:
          "Construisez vos bases en trading avec les fondamentaux du marché, les patterns de chandeliers et les stratégies de price action.",
      },
      month2: {
        title: "Mois 2",
        subtitle: "Smart Money Concept",
        description:
          "Comprenez le trading institutionnel avec les concepts de liquidité, les order blocks et les fair value gaps.",
      },
      month3: {
        title: "Mois 3",
        subtitle: "ICT & Trading Professionnel",
        description:
          "Maîtrisez les concepts ICT avancés et développez votre propre stratégie de trading rentable.",
      },
    },
    // Curriculum
    curriculum: {
      title: "Curriculum Complet",
      subtitle: "12 semaines de formation intensive",
      weeks: {
        week1: {
          title: "Semaine 1",
          topics: [
            "Introduction au Trading & Types de Marchés",
            "Concepts de Base: Achat, Vente, Lot, Spread",
            "Plateformes de Trading: MT4/MT5",
            "Structure du Marché (Hauts & Bas)",
          ],
        },
        week2: {
          title: "Semaine 2",
          topics: [
            "Chandeliers Japonais",
            "Pattern Engulfing",
            "Pattern Pin Bar",
            "Inside Bar & Identification de Tendance",
          ],
        },
        week3: {
          title: "Semaine 3",
          topics: [
            "Support & Résistance",
            "Vraies vs Fausses Cassures",
            "Zones d'Offre et Demande",
          ],
        },
        week4: {
          title: "Semaine 4",
          topics: [
            "Gestion du Capital (1%-2%)",
            "Stop Loss & Take Profit",
            "Psychologie du Trader & Discipline",
          ],
        },
        week5: {
          title: "Semaine 5",
          topics: [
            "Concept de Liquidité",
            "Hauts & Bas Égaux (EQH/EQL)",
            "Chasse aux Stop Loss & Manipulation des Prix",
          ],
        },
        week6: {
          title: "Semaine 6",
          topics: [
            "Order Blocks",
            "Order Blocks Haussiers vs Baissiers",
            "Entrée depuis les Zones d'Order Block",
          ],
        },
        week7: {
          title: "Semaine 7",
          topics: [
            "Fair Value Gap (FVG)",
            "Zones de Déséquilibre",
            "Combinaison Order Blocks & FVG",
          ],
        },
        week8: {
          title: "Semaine 8",
          topics: [
            "Sessions de Trading",
            "Kill Zone de Londres",
            "Kill Zone de New York",
            "Meilleurs Moments d'Entrée",
          ],
        },
        week9: {
          title: "Semaine 9",
          topics: [
            "Structure du Marché ICT",
            "Break of Structure (BOS)",
            "Change of Character (CHoCH)",
            "Zones Premium & Discount",
          ],
        },
        week10: {
          title: "Semaine 10",
          topics: ["Modèles ICT", "Judas Swing", "Modèle ICT 2022"],
        },
        week11: {
          title: "Semaine 11",
          topics: [
            "Analyse Multi-Timeframe",
            "Trading en Direct",
            "Dimensionnement des Positions",
          ],
        },
        week12: {
          title: "Semaine 12",
          topics: [
            "Revue des Trades",
            "Journal de Trading",
            "Affinement de la Stratégie",
            "Évaluation Finale",
          ],
        },
      },
    },
    // Strategy
    strategy: {
      title: "Stratégie Finale",
      subtitle: "La Méthode de Trading NEVUX",
      steps: [
        {
          title: "Timeframe Supérieur",
          description: "Identifier la direction de tendance et les zones de liquidité",
        },
        {
          title: "Timeframe Inférieur",
          description: "Confirmer les signaux de price action",
        },
        {
          title: "Entrée",
          description: "Exécuter depuis Order Block ou FVG",
        },
        {
          title: "Risque/Récompense",
          description: "Viser un ratio de 1:3 à 1:5",
        },
      ],
    },
    // CTA
    cta: {
      title: "Prêt à Transformer Votre Trading?",
      subtitle: "Rejoignez l'Académie NEVUX et commencez votre parcours pour devenir un trader professionnel.",
      button: "S'inscrire Maintenant",
    },
    // Footer
    footer: {
      rights: "Tous droits réservés.",
      tagline: "Du Débutant au Trader Institutionnel",
      description: "L'Académie de Trading NEVUX est votre passerelle vers le trading professionnel. Nous offrons une formation complète couvrant le Price Action, le Smart Money Concept et les stratégies ICT.",
      quickLinks: "Liens Rapides",
      contactUs: "Contactez-nous",
      followUs: "Suivez-nous",
      email: "Email",
      phone: "Téléphone",
      address: "Adresse",
    },
    // Contact Page
    contact: {
      title: "Contactez-nous",
      subtitle: "Entrez en contact avec notre équipe",
      form: {
        name: "Nom Complet",
        email: "Adresse Email",
        subject: "Sujet",
        message: "Votre Message",
        submit: "Envoyer le Message",
        success: "Message envoyé avec succès!",
        error: "Échec de l'envoi du message. Veuillez réessayer.",
      },
      info: {
        title: "Informations de Contact",
        subtitle: "Contactez-nous via l'un de ces canaux",
      },
    },
    // About/Description Page
    about: {
      title: "À Propos de l'Académie NEVUX",
      subtitle: "Votre Parcours vers le Trading Professionnel",
      mission: {
        title: "Notre Mission",
        description: "Transformer les traders en herbe en professionnels confiants et disciplinés en fournissant une éducation de classe mondiale en Price Action, Smart Money Concept et stratégies ICT.",
      },
      vision: {
        title: "Notre Vision",
        description: "Créer une communauté mondiale de traders prospères qui tradent avec une précision institutionnelle et une discipline inébranlable.",
      },
      values: {
        title: "Nos Valeurs",
        items: [
          { title: "Excellence", description: "Nous visons la plus haute qualité dans tout ce que nous enseignons." },
          { title: "Intégrité", description: "Nous enseignons uniquement des stratégies éprouvées qui fonctionnent sur les marchés réels." },
          { title: "Support", description: "Nous sommes engagés dans votre réussite à chaque étape." },
          { title: "Innovation", description: "Nous mettons continuellement à jour notre curriculum avec les dernières perspectives du marché." },
        ],
      },
      whyUs: {
        title: "Pourquoi Choisir NEVUX?",
        reasons: [
          "3 mois de formation intensive et structurée",
          "Du débutant complet au trader de niveau institutionnel",
          "Sessions de trading en direct et analyse de marché en temps réel",
          "Feedback personnalisé et mentorat",
          "Accès à une communauté de trading exclusive",
          "Accès à vie aux supports de cours",
        ],
      },
    },
  },
} as const;

export type TranslationType = typeof translations.en;
