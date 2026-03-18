/* ===================================
   SITE CONFIGURATION
   Edit the text values below to update your website content.
   Both English and Hebrew translations are here.
   =================================== */

var SITE_CONFIG = {

  // ==================== ENGLISH ====================
  en: {
    lang: "en",
    dir: "ltr",
    meta: {
      title: "Nitsan | Professional Cinematographer",
      description: "Professional cinematography, videography, and visual storytelling. Cinematic productions that bring your vision to life."
    },
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      portfolio: "Portfolio",
      gear: "Gear",
      testimonials: "Testimonials",
      contact: "Contact",
      langSwitch: "עב"
    },
    hero: {
      greeting: "Hello, I'm",
      name: "Nitsan",
      title: "Professional Cinematographer",
      subtitle: "Capturing moments that tell powerful stories. From commercial productions to cinematic masterpieces.",
      cta: "View My Work",
      ctaSecondary: "Get In Touch"
    },
    about: {
      sectionTag: "About Me",
      heading: "Telling Stories Through the Lens",
      description: "With years of experience in professional cinematography, I bring a unique artistic vision to every project. My passion lies in capturing authentic moments and transforming them into compelling visual narratives that resonate with audiences.",
      paragraph2: "I specialize in commercial productions, documentaries, events, and creative content that demands the highest production quality. Every frame is crafted with precision, purpose, and artistic intention.",
      stats: [
        { number: "200+", label: "Projects Completed" },
        { number: "50+", label: "Happy Clients" },
        { number: "10+", label: "Years Experience" },
        { number: "15+", label: "Awards" }
      ]
    },
    services: {
      sectionTag: "Services",
      heading: "What I Do",
      subtitle: "Professional cinematography services tailored to your vision",
      items: [
        {
          icon: "film",
          title: "Commercial Production",
          description: "High-end commercials and brand films that captivate audiences and elevate your brand's visual identity."
        },
        {
          icon: "video",
          title: "Event Coverage",
          description: "Cinematic coverage of corporate events, conferences, weddings, and special occasions with multi-camera setups."
        },
        {
          icon: "clapperboard",
          title: "Documentary Filmmaking",
          description: "Compelling documentary content that tells powerful stories with authenticity and artistic vision."
        },
        {
          icon: "drone",
          title: "Aerial Cinematography",
          description: "Stunning aerial footage using professional-grade drones for breathtaking perspectives and establishing shots."
        },
        {
          icon: "palette",
          title: "Color Grading & Post",
          description: "Professional post-production including color grading, editing, and visual effects to polish your final product."
        },
        {
          icon: "music",
          title: "Music Videos",
          description: "Creative and visually striking music videos that bring artists' visions to life with cinematic flair."
        }
      ]
    },
    portfolio: {
      sectionTag: "Portfolio",
      heading: "Selected Works",
      subtitle: "A curated selection of my best cinematography projects",
      filters: ["All", "Commercial", "Events", "Documentary", "Music Video"],
      items: [
        {
          title: "Brand Campaign 2024",
          category: "Commercial",
          thumbnail: "assets/placeholders/portfolio-1.jpg",
          youtubeId: "pwLergHG81c",
          description: "A cinematic brand campaign for a leading tech company"
        },
        {
          title: "Summer Festival",
          category: "Events",
          thumbnail: "assets/placeholders/portfolio-2.jpg",
          youtubeId: "lM02vNMRRB0",
          description: "Multi-day festival coverage with aerial cinematography"
        },
        {
          title: "The Last Craftsman",
          category: "Documentary",
          thumbnail: "assets/placeholders/portfolio-3.jpg",
          youtubeId: "wogfWUyAmuI",
          description: "Award-winning short documentary about traditional craftsmanship"
        },
        {
          title: "Night Lights",
          category: "Music Video",
          thumbnail: "assets/placeholders/portfolio-4.jpg",
          youtubeId: "JV1_TXm0XHs",
          description: "Music video with cinematic lighting and visual effects"
        },
        {
          title: "Product Launch",
          category: "Commercial",
          thumbnail: "assets/placeholders/portfolio-5.jpg",
          youtubeId: "kuDN8fO9FzU",
          description: "Product reveal video for international luxury brand"
        },
        {
          title: "Corporate Gala",
          category: "Events",
          thumbnail: "assets/placeholders/portfolio-6.jpg",
          youtubeId: "SbYckRAt5os",
          description: "Annual corporate gala event coverage"
        }
      ]
    },
    gear: {
      sectionTag: "My Gear",
      heading: "Professional Equipment",
      subtitle: "I work with industry-leading cinema cameras and equipment to deliver the highest quality",
      interactiveLabel: "Interact with the 3D camera model",
      items: [
        { name: "Sony FX6 Cinema Camera", category: "Camera Body" },
        { name: "Canon EOS C70", category: "Camera Body" },
        { name: "DJI Ronin 4D", category: "Stabilizer" },
        { name: "Sigma Art Prime Lens Set", category: "Lenses" },
        { name: "DJI Inspire 3", category: "Drone" },
        { name: "Aputure 600d Pro", category: "Lighting" },
        { name: "Sennheiser MKH 416", category: "Audio" },
        { name: "SmallHD Cine 7", category: "Monitor" }
      ]
    },
    testimonials: {
      sectionTag: "Testimonials",
      heading: "What Clients Say",
      subtitle: "Trusted by leading brands and creative professionals",
      items: [
        {
          quote: "Nitsan's cinematography elevated our brand film to a level we didn't think was possible. His eye for composition and lighting is exceptional.",
          name: "David Cohen",
          role: "Marketing Director, TechCorp",
          avatar: "assets/placeholders/avatar-1.jpg"
        },
        {
          quote: "Working with Nitsan was an incredible experience. He understood our vision immediately and delivered footage that exceeded all expectations.",
          name: "Sarah Levy",
          role: "Executive Producer",
          avatar: "assets/placeholders/avatar-2.jpg"
        },
        {
          quote: "The documentary Nitsan shot for us won three festival awards. His ability to capture authentic moments is unmatched.",
          name: "Michael Ben-Ari",
          role: "Film Director",
          avatar: "assets/placeholders/avatar-3.jpg"
        }
      ]
    },
    contact: {
      sectionTag: "Contact",
      heading: "Let's Create Together",
      subtitle: "Have a project in mind? I'd love to hear about it. Let's bring your vision to life.",
      form: {
        name: "Your Name",
        email: "Your Email",
        phone: "Phone Number",
        project: "Project Type",
        projectOptions: ["Commercial", "Event", "Documentary", "Music Video", "Other"],
        message: "Tell me about your project...",
        submit: "Send Message",
        success: "Message sent successfully! I'll get back to you soon.",
        error: "Something went wrong. Please try again."
      },
      info: {
        email: "nitsan@example.com",
        phone: "+972-50-000-0000",
        location: "Tel Aviv, Israel"
      },
      social: {
        youtube: "https://youtube.com/@nitsan",
        instagram: "https://instagram.com/nitsan",
        vimeo: "https://vimeo.com/nitsan",
        facebook: "https://facebook.com/nitsan"
      }
    },
    footer: {
      copyright: "Nitsan Cinematography. All rights reserved.",
      tagline: "Crafting visual stories that inspire."
    },
    showreel: {
      heading: "Showreel",
      subtitle: "Watch my latest work in action",
      youtubeId: "pwLergHG81c",
      cta: "Watch Full Showreel"
    }
  },

  // ==================== HEBREW ====================
  he: {
    lang: "he",
    dir: "rtl",
    meta: {
      title: "ניצן | צלם קולנוע מקצועי",
      description: "צילום קולנועי מקצועי, וידאו וסיפור חזותי. הפקות קולנועיות שמביאות את החזון שלך לחיים."
    },
    nav: {
      home: "בית",
      about: "אודות",
      services: "שירותים",
      portfolio: "תיק עבודות",
      gear: "ציוד",
      testimonials: "המלצות",
      contact: "צור קשר",
      langSwitch: "EN"
    },
    hero: {
      greeting: "שלום, אני",
      name: "ניצן",
      title: "צלם קולנוע מקצועי",
      subtitle: "לוכד רגעים שמספרים סיפורים חזקים. מהפקות מסחריות ועד יצירות קולנועיות.",
      cta: "צפו בעבודות שלי",
      ctaSecondary: "צרו קשר"
    },
    about: {
      sectionTag: "אודות",
      heading: "מספר סיפורים דרך העדשה",
      description: "עם שנים של ניסיון בצילום קולנועי מקצועי, אני מביא חזון אמנותי ייחודי לכל פרויקט. התשוקה שלי היא ללכוד רגעים אותנטיים ולהפוך אותם לנרטיבים חזותיים מרתקים שמהדהדים אצל הקהל.",
      paragraph2: "אני מתמחה בהפקות מסחריות, סרטים תיעודיים, אירועים ותוכן יצירתי שדורש את איכות ההפקה הגבוהה ביותר. כל פריים מעוצב בדיוק, במטרה ובכוונה אמנותית.",
      stats: [
        { number: "+200", label: "פרויקטים הושלמו" },
        { number: "+50", label: "לקוחות מרוצים" },
        { number: "+10", label: "שנות ניסיון" },
        { number: "+15", label: "פרסים" }
      ]
    },
    services: {
      sectionTag: "שירותים",
      heading: "מה אני עושה",
      subtitle: "שירותי צילום קולנועי מקצועיים המותאמים לחזון שלך",
      items: [
        {
          icon: "film",
          title: "הפקות מסחריות",
          description: "פרסומות וסרטי מותג ברמה גבוהה שמושכים קהלים ומעלים את הזהות החזותית של המותג שלך."
        },
        {
          icon: "video",
          title: "צילום אירועים",
          description: "כיסוי קולנועי של אירועים עסקיים, כנסים, חתונות ואירועים מיוחדים עם מערך מצלמות מרובות."
        },
        {
          icon: "clapperboard",
          title: "סרטים תיעודיים",
          description: "תוכן תיעודי מרתק שמספר סיפורים חזקים עם אותנטיות וחזון אמנותי."
        },
        {
          icon: "drone",
          title: "צילום אווירי",
          description: "צילומים אוויריים מרהיבים באמצעות רחפנים מקצועיים לפרספקטיבות עוצרות נשימה."
        },
        {
          icon: "palette",
          title: "תיקוני צבע ופוסט",
          description: "פוסט-פרודקשן מקצועי הכולל תיקוני צבע, עריכה ואפקטים חזותיים לליטוש המוצר הסופי."
        },
        {
          icon: "music",
          title: "קליפים",
          description: "קליפים יצירתיים ומרהיבים חזותית שמביאים לחיים את החזון של האמנים עם נופך קולנועי."
        }
      ]
    },
    portfolio: {
      sectionTag: "תיק עבודות",
      heading: "עבודות נבחרות",
      subtitle: "מבחר מיטב פרויקטי הצילום הקולנועי שלי",
      filters: ["הכל", "מסחרי", "אירועים", "תיעודי", "קליפ"],
      items: [
        {
          title: "קמפיין מותג 2024",
          category: "מסחרי",
          thumbnail: "assets/placeholders/portfolio-1.jpg",
          youtubeId: "pwLergHG81c",
          description: "קמפיין מותג קולנועי עבור חברת טכנולוגיה מובילה"
        },
        {
          title: "פסטיבל קיץ",
          category: "אירועים",
          thumbnail: "assets/placeholders/portfolio-2.jpg",
          youtubeId: "lM02vNMRRB0",
          description: "כיסוי פסטיבל רב-יומי עם צילום אווירי"
        },
        {
          title: "האומן האחרון",
          category: "תיעודי",
          thumbnail: "assets/placeholders/portfolio-3.jpg",
          youtubeId: "wogfWUyAmuI",
          description: "סרט תיעודי קצר זוכה פרסים על אומנות מסורתית"
        },
        {
          title: "אורות הלילה",
          category: "קליפ",
          thumbnail: "assets/placeholders/portfolio-4.jpg",
          youtubeId: "JV1_TXm0XHs",
          description: "קליפ עם תאורה קולנועית ואפקטים חזותיים"
        },
        {
          title: "השקת מוצר",
          category: "מסחרי",
          thumbnail: "assets/placeholders/portfolio-5.jpg",
          youtubeId: "kuDN8fO9FzU",
          description: "סרטון חשיפת מוצר למותג יוקרה בינלאומי"
        },
        {
          title: "גאלה עסקית",
          category: "אירועים",
          thumbnail: "assets/placeholders/portfolio-6.jpg",
          youtubeId: "SbYckRAt5os",
          description: "כיסוי אירוע גאלה עסקי שנתי"
        }
      ]
    },
    gear: {
      sectionTag: "הציוד שלי",
      heading: "ציוד מקצועי",
      subtitle: "אני עובד עם מצלמות קולנוע וציוד מוביל בתעשייה כדי לספק את האיכות הגבוהה ביותר",
      interactiveLabel: "הפעילו את מודל המצלמה התלת-ממדי",
      items: [
        { name: "Sony FX6 Cinema Camera", category: "גוף מצלמה" },
        { name: "Canon EOS C70", category: "גוף מצלמה" },
        { name: "DJI Ronin 4D", category: "מייצב" },
        { name: "Sigma Art Prime Lens Set", category: "עדשות" },
        { name: "DJI Inspire 3", category: "רחפן" },
        { name: "Aputure 600d Pro", category: "תאורה" },
        { name: "Sennheiser MKH 416", category: "שמע" },
        { name: "SmallHD Cine 7", category: "מוניטור" }
      ]
    },
    testimonials: {
      sectionTag: "המלצות",
      heading: "מה הלקוחות אומרים",
      subtitle: "מהימן על ידי מותגים מובילים ואנשי מקצוע יצירתיים",
      items: [
        {
          quote: "הצילום הקולנועי של ניצן העלה את סרט המותג שלנו לרמה שלא חשבנו שאפשרית. העין שלו לקומפוזיציה ותאורה יוצאת דופן.",
          name: "דוד כהן",
          role: "מנהל שיווק, טקקורפ",
          avatar: "assets/placeholders/avatar-1.jpg"
        },
        {
          quote: "העבודה עם ניצן הייתה חוויה מדהימה. הוא הבין את החזון שלנו מיד וסיפק צילומים שעלו על כל הציפיות.",
          name: "שרה לוי",
          role: "מפיקה ראשית",
          avatar: "assets/placeholders/avatar-2.jpg"
        },
        {
          quote: "הסרט התיעודי שניצן צילם עבורנו זכה בשלושה פרסי פסטיבלים. היכולת שלו ללכוד רגעים אותנטיים היא ללא תחרות.",
          name: "מיכאל בן-ארי",
          role: "במאי קולנוע",
          avatar: "assets/placeholders/avatar-3.jpg"
        }
      ]
    },
    contact: {
      sectionTag: "צור קשר",
      heading: "בואו ניצור יחד",
      subtitle: "יש לכם פרויקט בראש? אשמח לשמוע עליו. בואו נביא את החזון שלכם לחיים.",
      form: {
        name: "השם שלך",
        email: "האימייל שלך",
        phone: "מספר טלפון",
        project: "סוג הפרויקט",
        projectOptions: ["מסחרי", "אירוע", "תיעודי", "קליפ", "אחר"],
        message: "ספרו לי על הפרויקט שלכם...",
        submit: "שלח הודעה",
        success: "ההודעה נשלחה בהצלחה! אחזור אליכם בהקדם.",
        error: "משהו השתבש. אנא נסו שנית."
      },
      info: {
        email: "nitsan@example.com",
        phone: "050-000-0000",
        location: "תל אביב, ישראל"
      },
      social: {
        youtube: "https://youtube.com/@nitsan",
        instagram: "https://instagram.com/nitsan",
        vimeo: "https://vimeo.com/nitsan",
        facebook: "https://facebook.com/nitsan"
      }
    },
    footer: {
      copyright: "ניצן צילום קולנועי. כל הזכויות שמורות.",
      tagline: "יוצר סיפורים חזותיים שמעוררים השראה."
    },
    showreel: {
      heading: "שואוריל",
      subtitle: "צפו בעבודות האחרונות שלי",
      youtubeId: "pwLergHG81c",
      cta: "צפו בשואוריל המלא"
    }
  }

};