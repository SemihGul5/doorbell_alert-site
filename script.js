const translations = {
  tr: {
    meta: {
      home: {
        title: "Kapı Zili Uyarısı | Abrebo Studio",
        description: "Kapı Zili Uyarısı, kapı zilinin çaldığını algılayarak telefonunuzu titreten ve ses çalan akıllı bir asistandır.",
      },
      privacy: {
        title: "Kapı Zili Uyarısı Gizlilik Politikası",
        description: "Kapı Zili Uyarısı gizlilik politikası. Abrebo Studio tarafından geliştirilmiştir.",
      },
      support: {
        title: "Kapı Zili Uyarısı Destek",
        description: "Kapı Zili Uyarısı destek sayfası. Uygulama için Abrebo Studio ile iletişime geçin.",
      },
    },
    nav: {
      home: "Ana Sayfa",
      privacy: "Gizlilik Politikası",
      support: "Destek",
      language: "Dil",
    },
    common: {
      shortName: "Kapı Zili Uyarısı",
      appName: "Kapı Zili Uyarısı",
      developer: "Abrebo Studio tarafından geliştirildi",
      footer: "© 2026 Abrebo Studio. Tüm hakları saklıdır.",
    },
    home: {
      eyebrow: "Abrebo Studio sunar",
      title: "Kapı Zili Uyarısı",
      copy: "Kapı zilinin çaldığını algılayarak telefonunuzu titreten ve ses çalan akıllı asistan. Kulaklık takılıyken, gürültülü bir ortamdayken veya kapı zilini duyamadığınız anlarda sizi uyarır.",
      storeSmall: "Google Play'den",
      storeMain: "İndir",
      featuresEyebrow: "Öne çıkan özellikler",
      featuresTitle: "Kapı zilini asla kaçırmayın",
      featuresCopy: "Kapı Zili Uyarısı, oyun oynarken, yoğun çalışırken, başka bir odadayken veya yüksek sesli ortamlarda kapı zilini kaçırmanızı önleyen kullanışlı bir çözümdür.",
      featureOne: "Kapı zilini otomatik olarak algılar.",
      featureTwo: "Telefonunuzu titreştirerek ve ses çalarak sizi uyarır.",
      featureThree: "Kulaklık veya gürültü engelleyici kulaklık kullanırken kapı zilini kaçırmanızı önler.",
      featureFour: "İşitme kaybı olan kullanıcılar ve gürültülü ortamlarda çalışanlar için destek sağlar.",
      featureFive: "Müzik dinlerken, elektrikli süpürge çalıştırırken veya mutfakta yemek yaparken yardımcı olur.",
      featureSix: "Arka planda çalışır ve pro seçenekleriyle daha fazla özellik sunar.",
    },
    support: {
      title: "Kapı Zili Uyarısı Destek",
      thanks: "Kapı Zili Uyarısı kullandığınız için teşekkür ederiz.",
      help: "Yardıma ihtiyacınız varsa, bir sorunuz olursa veya bir sorun bildirmek isterseniz bize e-posta ile ulaşabilirsiniz.",
      emailLabel: "Destek E-postası:",
      appLabel: "Uygulama Adı:",
      developerLabel: "Geliştirici:",
      response: "Destek taleplerini genellikle en kısa sürede inceleriz.",
    },
  },
  en: {
    meta: {
      home: {
        title: "DoorBell Alert | Abrebo Studio",
        description: "DoorBell Alert detects when the doorbell rings, then vibrates your phone and plays an alert sound.",
      },
      privacy: {
        title: "DoorBell Alert Privacy Policy",
        description: "Privacy policy for DoorBell Alert, developed by Abrebo Studio.",
      },
      support: {
        title: "DoorBell Alert Support",
        description: "Support page for DoorBell Alert by Abrebo Studio.",
      },
    },
    nav: {
      home: "Home",
      privacy: "Privacy Policy",
      support: "Support",
      language: "Language",
    },
    common: {
      shortName: "DoorBell Alert",
      appName: "DoorBell Alert",
      developer: "Developed by Abrebo Studio",
      footer: "© 2026 Abrebo Studio. All rights reserved.",
    },
    home: {
      eyebrow: "Abrebo Studio presents",
      title: "DoorBell Alert",
      copy: "A smart assistant that detects when your doorbell rings, then vibrates your phone and plays a sound. It alerts you when you are wearing headphones, in a noisy place, or unable to hear the doorbell.",
      storeSmall: "Get it on",
      storeMain: "Google Play",
      featuresEyebrow: "Key features",
      featuresTitle: "Never miss the doorbell",
      featuresCopy: "DoorBell Alert helps you notice the doorbell while gaming, working, staying in another room, or spending time in a loud environment.",
      featureOne: "Automatically detects doorbell-like sounds.",
      featureTwo: "Alerts you with vibration and sound playback.",
      featureThree: "Helps when you use headphones or noise-canceling headphones.",
      featureFour: "Supports users with hearing loss and people working in noisy environments.",
      featureFive: "Useful while listening to music, vacuuming, or cooking in the kitchen.",
      featureSix: "Runs in the background and offers ad-free pro options.",
    },
    support: {
      title: "DoorBell Alert Support",
      thanks: "Thank you for using DoorBell Alert.",
      help: "If you need help, have a question, or want to report a problem, please contact us by email.",
      emailLabel: "Support Email:",
      appLabel: "App Name:",
      developerLabel: "Developer:",
      response: "We usually review support requests as soon as possible.",
    },
  },
};

const getNestedValue = (source, path) => path.split(".").reduce((value, key) => value?.[key], source);

const applyLanguage = (language) => {
  const dictionary = translations[language] || translations.tr;
  const page = document.body.dataset.page || "home";

  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getNestedValue(dictionary, element.dataset.i18n);
    if (value) {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-lang-view]").forEach((element) => {
    const isActive = element.dataset.langView === language;
    element.classList.toggle("is-active", isActive);
    element.hidden = !isActive;
  });

  const pageMeta = dictionary.meta[page];
  if (pageMeta) {
    document.title = pageMeta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", pageMeta.description);
    }
  }

  const switcher = document.querySelector(".language-switcher");
  if (switcher) {
    switcher.setAttribute("aria-label", language === "tr" ? "Dil seçimi" : "Language selection");
  }

  document.querySelectorAll("[data-language-option]").forEach((button) => {
    const isActive = button.dataset.languageOption === language;
    button.setAttribute("aria-pressed", String(isActive));
  });

  localStorage.setItem("siteLanguage", language);
};

const initialLanguage = localStorage.getItem("siteLanguage") || "tr";
applyLanguage(initialLanguage);

document.querySelectorAll("[data-language-option]").forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.languageOption);
  });
});
