// src/data/translations.ts

export interface TranslationSchema {
  nav: {
    airpods: string;
    toneGen: string;
    dryingTime: string;
    soundTest: string;
    micTest: string;
    guides: string;
    globalEditions: string;
    pwaTitle: string;
    pwaSub: string;
    install: string;
  };
  audioEjector: {
    waterTab: string;
    dustTab: string;
    earbudsTab: string;
    stereoTab: string;
    btnEject: string;
    btnStop: string;
    btnCleaning: string;
    subEject: string;
    subStop: string;
    subCleaning: string;
    volTip: string;
    readyStatus: string;
    emittingStatus: string;
    completeStatus: string;
    cycleLabel: string;
    safeMembranes: string;
    shareBtn: string;
    copied: string;
  };
  howItWorks: {
    badge: string;
    title: string;
    sub: string;
    step1Title: string;
    step1Desc: string;
    step1Link: string;
    step2Title: string;
    step2Desc: string;
    step2Link: string;
    step3Title: string;
    step3Desc: string;
    step3Link: string;
    step4Title: string;
    step4Desc: string;
    step4Link: string;
    scienceTitle: string;
    scienceP1: string;
    scienceP2: string;
    scienceBoxTitle: string;
    scienceBoxDesc: string;
    cardWaterTitle: string;
    cardWaterFor: string;
    cardWaterDesc: string;
    cardDustTitle: string;
    cardDustFor: string;
    cardDustDesc: string;
    cardBudsTitle: string;
    cardBudsFor: string;
    cardBudsDesc: string;
    disclaimer: string;
    ratingTitle: string;
    ratingSub: string;
    ratingThanks: string;
    warningsTitle: string;
    warnRiceTitle: string;
    warnRiceDesc: string;
    warnHeatTitle: string;
    warnHeatDesc: string;
    warnPokeTitle: string;
    warnPokeDesc: string;
    warnPlugTitle: string;
    warnPlugDesc: string;
  };
  devices: {
    badge: string;
    title: string;
    titleHighlight: string;
    sub: string;
    searchPlaceholder: string;
    filterAll: string;
    filterEarbuds: string;
    filterWatch: string;
    cleanDevice: string;
    noResultsTitle: string;
    noResultsSub: string;
  };
  faq: {
    badge: string;
    title: string;
    sub: string;
    items: Array<{ q: string; a: string }>;
  };
}

export const translations: Record<string, TranslationSchema> = {
  en: {
    nav: {
      airpods: "AirPods",
      toneGen: "Tone Generator",
      dryingTime: "Drying Time",
      soundTest: "Sound Test",
      micTest: "Mic Test",
      guides: "Guides",
      globalEditions: "Global Editions:",
      pwaTitle: "Add to Home Screen",
      pwaSub: "One tap water eject — always ready",
      install: "Install"
    },
    audioEjector: {
      waterTab: "Water (165Hz)",
      dustTab: "Dust (60Hz)",
      earbudsTab: "AirPods / Buds",
      stereoTab: "Stereo Test",
      btnEject: "EJECT WATER",
      btnStop: "STOP SOUND",
      btnCleaning: "CLEANING...",
      subEject: "TAP TO CLEAN",
      subStop: "CLICK TO CANCEL",
      subCleaning: "EMITTING SOUND",
      volTip: "Turn volume to 100% for maximum acoustic ejection",
      readyStatus: "[ READY: {freq}Hz ]",
      emittingStatus: "[ EMITTING: {freq}Hz ACOUSTIC PULSE ]",
      completeStatus: "[ COMPLETE - TEST AUDIO ]",
      cycleLabel: "Cleaning Cycle",
      safeMembranes: "Calibrated safe for all acoustic membranes",
      shareBtn: "Share Emergency Tool",
      copied: "Link Copied!"
    },
    howItWorks: {
      badge: "Step-By-Step First Aid",
      title: "How to Get Water Out of Your Phone Speaker",
      sub: "Follow these 4 physical steps to safely clear liquid from internal speaker cavities and prevent hardware corrosion.",
      step1Title: "Dry Outer Surface",
      step1Desc: "Immediately wipe all exterior moisture with a dry lint-free microfiber cloth. Remove phone cases or screen protectors that trap liquid around bezel edges.",
      step1Link: "⏱️ Calculate Safe Drying Hours →",
      step2Title: "Position Ports Downward",
      step2Desc: "Stand your phone vertically or tilt it at a 45° angle with the bottom speaker grille pointing down toward a paper towel. Let gravity assist the acoustic ejection.",
      step2Link: "🔌 Charging Port Drainage Guide →",
      step3Title: "Set Volume to 100%",
      step3Desc: "Turn your device media volume all the way to maximum. Acoustic ejection requires full physical excursion of the internal speaker diaphragm cone.",
      step3Link: "🎧 For AirPods / Buds: Use 850Hz →",
      step4Title: "Run 60s Sonic Pulse",
      step4Desc: "Tap the Clean button above. Run 2–3 consecutive 60-second cycles until you see droplets emerge and the muffled distortion disappears completely.",
      step4Link: "🔊 Run Speaker Clarity Test →",
      scienceTitle: "The Science of Low-Frequency Acoustic Moisture Displacement",
      scienceP1: "Modern smartphones incorporate micro-dynamic speaker transducers enclosed within compact acoustic cavities. When liquid enters through an external speaker port, it encounters a fine water-resistant mesh. While this barrier helps protect internal circuitry, liquid droplets frequently cling across the outer mesh openings due to surface tension and capillary action.",
      scienceP2: "This liquid film can block sound wave transmission, leading to muffled or distorted audio. While natural evaporation takes hours depending on humidity, generating low-frequency acoustic vibrations is designed to help dislodge and loosen trapped droplets so gravity can draw them out.",
      scienceBoxTitle: "📐 How Low-Frequency Sound Pulses Help",
      scienceBoxDesc: "Generating a sustained tone around 165Hz drives continuous mechanical oscillations in the speaker diaphragm cone. These rhythmic air pulses create localized kinetic displacement behind the speaker grille, designed to help overcome the surface tension of trapped liquid and encourage droplets to exit through the port onto a dry cloth.",
      cardWaterTitle: "💧 165Hz Water Mode",
      cardWaterFor: "For: Smartphones & Smartwatches",
      cardWaterDesc: "Designed to create low-frequency acoustic pressure and airflow to assist in dislodging trapped moisture droplets.",
      cardDustTitle: "💨 60Hz Dust Mode",
      cardDustFor: "For: Dry Pocket Lint & Debris",
      cardDustDesc: "Sub-bass oscillation designed to help vibrate and shake loose dry surface particulate matter.",
      cardBudsTitle: "🎧 850Hz Earbuds Mode",
      cardBudsFor: "For: AirPods & Galaxy Buds",
      cardBudsDesc: "Higher-frequency acoustic tone calibrated for miniature micro-drivers without causing excessive cone fatigue.",
      disclaimer: "Disclaimer: Acoustic ejection is designed as an emergency first-aid tool to help dislodge surface moisture. Results vary depending on device condition and liquid exposure. This is not a substitute for professional hardware repair if internal damage has occurred.",
      ratingTitle: "Did your speaker sound clear after cleaning?",
      ratingSub: "Rate your audio recovery results to help calibrate device frequency profiles.",
      ratingThanks: "Thank you for your feedback! Rating recorded.",
      warningsTitle: "Critical Warnings: What You Must NEVER Do",
      warnRiceTitle: "🚫 Do NOT put in Rice",
      warnRiceDesc: "Rice does not pull liquid out of internal cavities. Starch and dust enter ports and form a sticky crust that ruins speakers permanently.",
      warnHeatTitle: "🚫 Do NOT use Hairdryers",
      warnHeatDesc: "Hot air melts internal water-resistant adhesive gaskets (IP68 seals) and pushes moisture deeper into the motherboard.",
      warnPokeTitle: "🚫 Do NOT insert Needles or Q-Tips",
      warnPokeDesc: "Sharp objects and cotton fibers puncture the delicate acoustic mesh membrane and push water into the internal voice coil.",
      warnPlugTitle: "🚫 Do NOT Plug in Charger",
      warnPlugDesc: "Never connect a USB-C or Lightning cable while moisture is present to prevent electrical short-circuits."
    },
    devices: {
      badge: "100+ Device-Specific Profiles",
      title: "Select Your Device for",
      titleHighlight: "Calibrated Ejection",
      sub: "Search your specific smartphone, smartwatch, or earbuds model for hardware-calibrated frequency resonance and custom physical drainage tips.",
      searchPlaceholder: "🔍 Type model (e.g. iPhone 17, S25, Pixel, AirPods)...",
      filterAll: "All",
      filterEarbuds: "🎧 Earbuds & AirPods",
      filterWatch: "Watch",
      cleanDevice: "Clean",
      noResultsTitle: "No specific device found matching your query.",
      noResultsSub: "You can safely use the universal 165Hz Water Eject tool at the top for any device!"
    },
    faq: {
      badge: "Common Questions",
      title: "Frequently Asked Questions",
      sub: "Everything you need to know about acoustic water ejection and phone speaker maintenance.",
      items: [
        {
          q: "How does this water eject sound actually work?",
          a: "When water enters a smartphone speaker grille, surface tension can trap liquid droplets across the fine mesh openings. Our tool plays a calibrated 165Hz tone with modulated pressure waves. This produces rapid vibrations designed to create localized air displacement and assist in forcing trapped moisture outward."
        },
        {
          q: "Does the water eject sound actually work?",
          a: "Yes, for liquid trapped on the outer speaker mesh and grille openings. The 165Hz tone causes the speaker cone to oscillate with rapid physical stroke excursion, generating air pressure pulses that help dislodge standing droplets."
        },
        {
          q: "Will this sound damage my phone or earbuds speaker?",
          a: "No. The oscillator generates standard audio waveforms within safe consumer electronics frequency limits (20Hz–20,000Hz), operating at normal playback output levels."
        },
        {
          q: "How many times should I run the cleaning cycle?",
          a: "We recommend running the 60-second cleaning cycle 2 to 3 times while keeping the speaker grille pointed downward toward a clean cloth."
        },
        {
          q: "Can I use this on AirPods, Galaxy Buds, and Apple Watch?",
          a: "Yes. For AirPods and wireless earbuds, switch to the '🎧 Earbuds (850Hz)' mode, which is tuned for smaller micro-drivers. For Apple Watch or smartwatches, use the standard 165Hz mode."
        },
        {
          q: "Can I use uncooked rice to dry my phone speaker?",
          a: "No! Major phone manufacturers strongly advise against rice. Rice does not accelerate evaporation, and dry starch dust forms a cement-like crust that permanently mutes audio."
        },
        {
          q: "What if my speaker still sounds muffled after several cycles?",
          a: "If audio remains muffled, residual moisture may require more time to evaporate naturally. Prop your device upright in a well-ventilated room with cool airflow for 2–4 hours."
        },
        {
          q: "Does this replace professional water damage repair?",
          a: "No. Acoustic ejection is an emergency first-aid step to assist in dislodging surface moisture from speaker openings. It cannot repair internal motherboard corrosion."
        }
      ]
    }
  },
  tr: {
    nav: {
      airpods: "AirPods",
      toneGen: "Ton Üretici",
      dryingTime: "Kuruma Süresi",
      soundTest: "Ses Testi",
      micTest: "Mikrofon Testi",
      guides: "Rehberler",
      globalEditions: "Küresel Sürümler:",
      pwaTitle: "Ana Ekrana Ekle",
      pwaSub: "Tek dokunuşla su çıkarma — her zaman hazır",
      install: "Yükle"
    },
    audioEjector: {
      waterTab: "💧 Su Çıkar (165Hz)",
      dustTab: "💨 Toz Temizle (60Hz)",
      earbudsTab: "🎧 Kulaklık (850Hz)",
      stereoTab: "🔊 Stereo Test",
      btnEject: "SUYU ÇIKAR",
      btnStop: "SESİ DURDUR",
      btnCleaning: "TEMİZLENİYOR...",
      subEject: "TEMİZLEMEK İÇİN DOKUN",
      subStop: "İPTAL İÇİN TIKLA",
      subCleaning: "SES DALGASI VERİLİYOR",
      volTip: "Maksimum itiş gücü için sesi %100'e ayarlayın",
      readyStatus: "[ HAZIR: {freq}Hz ]",
      emittingStatus: "[ YAYILIYOR: {freq}Hz SES DARBESİ ]",
      completeStatus: "[ TAMAMLANDI - SESİ TEST EDİN ]",
      cycleLabel: "Temizleme Döngüsü",
      safeMembranes: "Tüm hoparlör membranları için güvenlidir",
      shareBtn: "Acil Durum Aracını Paylaş",
      copied: "Bağlantı Kopyalandı!"
    },
    howItWorks: {
      badge: "Adım Adım Acil İlk Yardım",
      title: "Telefon Hoparlöründen Su Nasıl Çıkarılır?",
      sub: "Hoparlör boşluklarındaki sıvıyı güvenle tahliye etmek ve korozyonu önlemek için bu 4 fiziksel adımı izleyin.",
      step1Title: "Dış Yüzeyi Kurulayın",
      step1Desc: "Tüm dış nemi tüy bırakmayan mikrofiber bezle hemen silin. Çerçeve kenarlarında sıvı hapseden kılıf veya ekran koruyucuları çıkarın.",
      step1Link: "⏱️ Güvenli Kuruma Süresini Hesapla →",
      step2Title: "Hoparlörü Aşağı Konumlandırın",
      step2Desc: "Telefonunuzu dikey tutun veya alt hoparlör ızgarası kağıt havluya bakacak şekilde 45° açıyla eğin. Yerçekiminin yardımıyla suyun akmasını sağlayın.",
      step2Link: "🔌 Şarj Portu Kurulama Rehberi →",
      step3Title: "Sesi %100 Seviyesine Getirin",
      step3Desc: "Cihazınızın medya sesini maksimuma çıkarın. Akustik su çıkarma işlemi, diyaframın tam salınım yapmasını gerektirir.",
      step3Link: "🎧 AirPods / Kulaklık İçin: 850Hz Kullanın →",
      step4Title: "60 Saniyelik Ses Dalgasını Başlatın",
      step4Desc: "Yukarıdaki Temizle butonuna dokunun. Su damlacıkları çıkana ve boğuk ses düzelene kadar 2-3 kez 60 saniyelik döngü çalıştırın.",
      step4Link: "🔊 Hoparlör Netlik Testi Yap →",
      scienceTitle: "Düşük Frekanslı Akustik Sıvı Tahliyesinin Bilimi",
      scienceP1: "Modern akıllı telefonlar kompakt akustik boşluklar içinde mikro-dinamik hoparlör sürücülerine sahiptir. Sıvı girdiğinde ince su geçirmez ağ ile karşılaşır. Ancak yüzey gerilimi nedeniyle damlacıklar ızgara üzerinde asılı kalır.",
      scienceP2: "Bu sıvı tabakası ses dalgalarını engeller ve sesin boğuk çıkmasına neden olur. Doğal buharlaşma saatler sürerken, 165Hz ses titreşimleri yüzey gerilimini kırarak suyun dışarı atılmasını sağlar.",
      scienceBoxTitle: "📐 Düşük Frekanslı Ses Dalgaları Nasıl Yardımcı Olur?",
      scienceBoxDesc: "165Hz frekansında sürekli ton üretmek diyaframda güçlü mekanik titreşim yaratır. Oluşan hava basıncı ızgaradaki suyu dışarı iter.",
      cardWaterTitle: "💧 165Hz Su Modu",
      cardWaterFor: "Telefonlar ve Akıllı Saatler İçin",
      cardWaterDesc: "Sıkışan nem damlacıklarını dışarı itmek için düşük frekanslı akustik basınç oluşturur.",
      cardDustTitle: "💨 60Hz Toz Modu",
      cardDustFor: "Kuru Cep Tozu ve Kalıntılar İçin",
      cardDustDesc: "Yüzeydeki kuru toz parçacıklarını sarsarak gevşeten sub-bass titreşimi.",
      cardBudsTitle: "🎧 850Hz Kulaklık Modu",
      cardBudsFor: "AirPods ve Galaxy Buds İçin",
      cardBudsDesc: "Minyatür kulaklık sürücülerine zarar vermeyen özel frekans.",
      disclaimer: "Uyarı: Akustik tahliye, yüzeydeki nemi atmak için acil ilk yardım aracıdır. Dahili anakart hasarları için yetkili teknik servise başvurun.",
      ratingTitle: "Temizlikten sonra hoparlörünüz netleşti mi?",
      ratingSub: "Cihaz frekans profillerini geliştirmemize yardımcı olmak için sonucu oylayın.",
      ratingThanks: "Geri bildiriminiz için teşekkürler! Oyunuz kaydedildi.",
      warningsTitle: "Kritik Uyarılar: Bunları ASLA Yapmayın",
      warnRiceTitle: "🚫 Pirince KOYMAYIN",
      warnRiceDesc: "Pirinç suyu çekmez. Nişasta tozu hoparlör ızgarasına girip sertleşerek sesi kalıcı olarak bozar.",
      warnHeatTitle: "🚫 Saç Kurutma Makinesi KULLANMAYIN",
      warnHeatDesc: "Sıcak hava su geçirmez yapışkan contaları eritir ve nemi anakartın derinliklerine iter.",
      warnPokeTitle: "🚫 İğne veya Kürdan SOKMAYIN",
      warnPokeDesc: "Sivri cisimler hassas hoparlör zarını deler ve suya kalıcı hasar verdirir.",
      warnPlugTitle: "🚫 Şarja TAKMAYIN",
      warnPlugDesc: "Nem varken kısa devre oluşmasını önlemek için asla şarj kablosu takmayın."
    },
    devices: {
      badge: "100+ Cihaza Özel Profil",
      title: "Cihazınızı Seçin:",
      titleHighlight: "Kalibre Edilmiş Çıkarma",
      sub: "Akıllı telefonunuz veya kulaklığınız için kalibre edilmiş frekansı ve özel kurutma ipuçlarını bulun.",
      searchPlaceholder: "🔍 Model ara (örn. iPhone 16, Samsung S24, Xiaomi, AirPods)...",
      filterAll: "Tümü",
      filterEarbuds: "🎧 Kulaklık & AirPods",
      filterWatch: "Saat",
      cleanDevice: "Temizle",
      noResultsTitle: "Aramanıza uygun cihaz bulunamadı.",
      noResultsSub: "Yukarıdaki evrensel 165Hz Su Çıkarma aracını tüm cihazlar için güvenle kullanabilirsiniz!"
    },
    faq: {
      badge: "Sık Sorulan Sorular",
      title: "Merak Edilenler",
      sub: "Hoparlörden su çıkarma sesi ve bakımı hakkında bilmeniz gereken her şey.",
      items: [
        {
          q: "Hoparlörden su çıkarma sesi nasıl çalışır?",
          a: "165Hz frekansındaki ses dalgaları hoparlör zarını hızlıca titreştirir. Bu titreşim hava basıncı oluşturarak ızgaradaki su damlalarını dışarı fırlatır."
        },
        {
          q: "Su çıkarma sesi gerçekten işe yarıyor mu?",
          a: "Evet, hoparlör ızgarasında ve ağında sıkışan su damlaları için oldukça etkilidir. Titreşim suyu yüzeyden ayırır."
        },
        {
          q: "Bu ses telefon hoparlörüne zarar verir mi?",
          a: "Hayır. Üretilen ses güvenli tüketici elektroniği frekans sınırları (20Hz–20.000Hz) içerisindedir."
        },
        {
          q: "Temizleme döngüsünü kaç kez çalıştırmalıyım?",
          a: "Telefonu dik tutarak 60 saniyelik döngüyü 2-3 kez çalıştırmanızı öneririz."
        },
        {
          q: "AirPods ve akıllı saatlerde kullanılabilir mi?",
          a: "Evet. AirPods ve kablosuz kulaklıklar için '🎧 Kulaklık (850Hz)' modunu, akıllı saatler için 165Hz modunu kullanabilirsiniz."
        },
        {
          q: "Telefonu pirince koymalı mıyım?",
          a: "Kesinlikle hayır! Pirinç suyu çekmez ve nişasta tozu hoparlör deliklerini tıkayarak kalıcı hasar verir."
        },
        {
          q: "Ses hala boğuk çıkıyorsa ne yapmalıyım?",
          a: "Cihazı hava alan bir yerde 2-4 saat dik konumda kurumaya bırakın. Düzelmezse teknik servise başvurun."
        },
        {
          q: "Bu işlem teknik servisin yerini tutar mı?",
          a: "Hayır. Bu acil bir ilk yardım adımıdır. Anakart veya iç devre hasarlarını düzeltmez."
        }
      ]
    }
  },
  it: {
    nav: {
      airpods: "AirPods",
      toneGen: "Generatore di Toni",
      dryingTime: "Tempo di Asciugatura",
      soundTest: "Test Audio",
      micTest: "Test Microfono",
      guides: "Guide",
      globalEditions: "Edizioni Globali:",
      pwaTitle: "Aggiungi a Schermata Home",
      pwaSub: "Espulsione acqua in un tocco — sempre pronto",
      install: "Installa"
    },
    audioEjector: {
      waterTab: "💧 Espelli Acqua (165Hz)",
      dustTab: "💨 Pulisci Polvere (60Hz)",
      earbudsTab: "🎧 Auricolari (850Hz)",
      stereoTab: "🔊 Test Stereo",
      btnEject: "ESPELLI ACQUA",
      btnStop: "FERMA SUONO",
      btnCleaning: "PULIZIA IN CORSO...",
      subEject: "TOCCA PER PULIRE",
      subStop: "CLICCA PER FERMARE",
      subCleaning: "EMISSIONE ONDE SONORE",
      volTip: "Imposta il volume al 100% per la massima espulsione acustica",
      readyStatus: "[ PRONTO: {freq}Hz ]",
      emittingStatus: "[ EMISSIONE: IMPULSO ACUSTICO {freq}Hz ]",
      completeStatus: "[ COMPLETATO - TESTA L'AUDIO ]",
      cycleLabel: "Ciclo di Pulizia",
      safeMembranes: "Calibrato sicuro per tutte le membrane acustiche",
      shareBtn: "Condividi Strumento di Emergenza",
      copied: "Link Copiato!"
    },
    howItWorks: {
      badge: "Primo Soccorso Passo dopo Passo",
      title: "Come Rimuovere l'Acqua dalla Cassa del Telefono",
      sub: "Segui questi 4 passaggi fisici per rimuovere in sicurezza i liquidi ed evitare la corrosione interna.",
      step1Title: "Asciuga la Superficie Esterna",
      step1Desc: "Asciuga immediatamente l'umidità esterna con un panno in microfibra privo di lanugine. Rimuovi cover o pellicole che trattengono liquido.",
      step1Link: "⏱️ Calcola Ore di Asciugatura Sicura →",
      step2Title: "Posiziona gli Altoparlanti verso il Basso",
      step2Desc: "Metti il telefono in verticale o inclinato a 45° con la griglia dell'altoparlante rivolta verso un tovagliolo di carta. Sfrutta la gravità.",
      step2Link: "🔌 Guida Drenaggio Porta di Ricarica →",
      step3Title: "Imposta il Volume al 100%",
      step3Desc: "Porta il volume multimediale al massimo. L'espulsione acustica richiede la massima escursione della membrana dell'altoparlante.",
      step3Link: "🎧 Per AirPods / Cuffie: Usa 850Hz →",
      step4Title: "Avvia Impulso Sonoro da 60s",
      step4Desc: "Tocca il pulsante sopra. Esegui 2-3 cicli consecutivi da 60 secondi fino a quando l'audio torna limpido.",
      step4Link: "🔊 Esegui Test Chiarezza Cassa →",
      scienceTitle: "La Scienza dello Spostamento Acustico dell'Umidità a Bassa Frequenza",
      scienceP1: "Gli smartphone moderni integrano micro-trasduttori in cavità acustiche compatte. Quando il liquido entra, la tensione superficiale trattiene le goccioline sulla retina protettiva.",
      scienceP2: "Questa pellicola liquida blocca le onde sonore provocando un audio ovattato. Il tono sonoro a 165Hz genera oscillazioni continue che spezzano la tensione superficiale.",
      scienceBoxTitle: "📐 Come Aiutano le Onde Sonore a Bassa Frequenza",
      scienceBoxDesc: "Generare un tono continuo a 165Hz induce oscillazioni meccaniche nel cono dell'altoparlante, creando pressione d'aria che spinge fuori l'acqua.",
      cardWaterTitle: "💧 Modalità Acqua 165Hz",
      cardWaterFor: "Per: Smartphone e Smartwatch",
      cardWaterDesc: "Progettato per creare pressione acustica e flusso d'aria per espellere le gocce di umidità.",
      cardDustTitle: "💨 Modalità Polvere 60Hz",
      cardDustFor: "Per: Polvere secca e lanugine",
      cardDustDesc: "Oscillazione sub-bass creata per scuotere e staccare il particolato secco.",
      cardBudsTitle: "🎧 Modalità Cuffie 850Hz",
      cardBudsFor: "Per: AirPods e Galaxy Buds",
      cardBudsDesc: "Tono acustico calibrato per micro-driver senza affaticare la membrana.",
      disclaimer: "Avviso: L'espulsione acustica è un primo soccorso per l'umidità superficiale. Non sostituisce la riparazione hardware per danni interni alla scheda madre.",
      ratingTitle: "L'altoparlante si sente chiaro dopo la pulizia?",
      ratingSub: "Valuta il risultato per aiutarci a calibrare i profili di frequenza.",
      ratingThanks: "Grazie per il tuo feedback! Valutazione registrata.",
      warningsTitle: "Avvertenze Critiche: Cosa NON Fare Mai",
      warnRiceTitle: "🚫 NON mettere nel Riso",
      warnRiceDesc: "Il riso non accelera l'evaporazione e la polvere d'amido crea una crosta che rovina le casse.",
      warnHeatTitle: "🚫 NON usare Asciugacapelli",
      warnHeatDesc: "L'aria calda scioglie le guarnizioni impermeabili e spinge l'umidità nei circuiti.",
      warnPokeTitle: "🚫 NON inserire Aghi o Cotton Fioc",
      warnPokeDesc: "Oggetti appuntiti forano la membrana acustica e danneggiano la bobina interna.",
      warnPlugTitle: "🚫 NON collegare il Caricabatterie",
      warnPlugDesc: "Non collegare mai cavi di ricarica in presenza di umidità per evitare cortocircuiti."
    },
    devices: {
      badge: "100+ Profili Specifici",
      title: "Seleziona il Tuo Dispositivo per",
      titleHighlight: "Espulsione Calibrata",
      sub: "Cerca il tuo modello per frequenze calibrate e consigli pratici di drenaggio.",
      searchPlaceholder: "🔍 Cerca modello (es. iPhone 16, Galaxy S24, Pixel, AirPods)...",
      filterAll: "Tutti",
      filterEarbuds: "🎧 Auricolari & AirPods",
      filterWatch: "Smartwatch",
      cleanDevice: "Pulisci",
      noResultsTitle: "Nessun dispositivo specifico trovato.",
      noResultsSub: "Puoi usare tranquillamente lo strumento universale a 165Hz in alto per qualsiasi dispositivo!"
    },
    faq: {
      badge: "Domande Comuni",
      title: "Domande Frequenti",
      sub: "Tutto ciò che devi sapere sull'espulsione acustica dell'acqua e la cura degli altoparlanti.",
      items: [
        {
          q: "Come funziona il suono per espellere l'acqua?",
          a: "Il nostro strumento genera un tono calibrato a 165Hz con onde di pressione che creano vibrazioni rapide spingendo l'acqua intrappolata verso l'esterno."
        },
        {
          q: "Il suono di espulsione acqua funziona davvero?",
          a: "Sì, per il liquido presente sulla griglia esterna e sulla retina dell'altoparlante. La vibrazione rimuove le goccioline d'acqua."
        },
        {
          q: "Questo suono danneggia la cassa del telefono?",
          a: "No, il segnale audio è nei limiti standard di sicurezza dei dispositivi elettronici."
        },
        {
          q: "Quante volte devo ripetere il ciclo?",
          a: "Consigliamo di eseguire 2 o 3 cicli da 60 secondi tenendo il telefono inclinato verso il basso."
        },
        {
          q: "Posso usarlo su AirPods e Apple Watch?",
          a: "Sì, usa la modalità 850Hz per AirPods e auricolari, e la modalità 165Hz per Apple Watch."
        },
        {
          q: "Posso mettere il telefono nel riso?",
          a: "No! I produttori sconsigliano vivamente il riso: la polvere d'amido intasa i fori e blocca il suono."
        },
        {
          q: "Cosa fare se il suono è ancora ovattato?",
          a: "Lascia asciugare il dispositivo in posizione verticale in una stanza ventilata per 2-4 ore."
        },
        {
          q: "Sostituisce una riparazione tecnica?",
          a: "No, è un rimedio di primo soccorso e non ripara i circuiti elettronici danneggiati."
        }
      ]
    }
  },
  es: {
    nav: {
      airpods: "AirPods",
      toneGen: "Generador de Tonos",
      dryingTime: "Tiempo de Secado",
      soundTest: "Prueba de Sonido",
      micTest: "Prueba de Micrófono",
      guides: "Guías",
      globalEditions: "Ediciones Globales:",
      pwaTitle: "Agregar a la Pantalla de Inicio",
      pwaSub: "Expulsa agua con un toque — siempre listo",
      install: "Instalar"
    },
    audioEjector: {
      waterTab: "💧 Expulsar Agua (165Hz)",
      dustTab: "💨 Limpiar Polvo (60Hz)",
      earbudsTab: "🎧 Auriculares (850Hz)",
      stereoTab: "🔊 Probar Estéreo",
      btnEject: "EXPULSAR AGUA",
      btnStop: "DETENER SONIDO",
      btnCleaning: "LIMPIANDO...",
      subEject: "TOCA PARA LIMPIAR",
      subStop: "CLIC PARA CANCELAR",
      subCleaning: "EMITIENDO ONDA SÓNICA",
      volTip: "Sube el volumen al 100% para máxima expulsión acústica",
      readyStatus: "[ LISTO: {freq}Hz ]",
      emittingStatus: "[ EMITIENDO: PULSO ACÚSTICO {freq}Hz ]",
      completeStatus: "[ COMPLETADO - PRUEBA EL AUDIO ]",
      cycleLabel: "Ciclo de Limpieza",
      safeMembranes: "Calibrado seguro para todas las membranas acústicas",
      shareBtn: "Compartir Herramienta de Emergencia",
      copied: "¡Enlace Copiado!"
    },
    howItWorks: {
      badge: "Primeros Auxilios Paso a Paso",
      title: "Cómo Sacar Agua del Altavoz de tu Celular",
      sub: "Sigue estos 4 pasos físicos para drenar líquidos de forma segura y evitar la corrosión de tu celular.",
      step1Title: "Seca la Superficie Exterior",
      step1Desc: "Limpia toda la humedad exterior con un paño de microfibra seco. Retira fundas o protectores que atrapen agua en los bordes.",
      step1Link: "⏱️ Calcular Horas de Secado Seguro →",
      step2Title: "Coloca los Altavoces Hacia Abajo",
      step2Desc: "Coloca tu teléfono en posición vertical o inclinado a 45° con la rejilla del altavoz hacia una toalla de papel.",
      step2Link: "🔌 Guía de Drenaje del Puerto de Carga →",
      step3Title: "Sube el Volumen al 100%",
      step3Desc: "Ajusta el volumen multimedia al máximo. La expulsión acústica requiere la excursión física completa del cono del altavoz.",
      step3Link: "🎧 Para AirPods / Auriculares: Usa 850Hz →",
      step4Title: "Ejecuta el Pulso Sónico de 60s",
      step4Desc: "Toca el botón Limpiar arriba. Realiza de 2 a 3 ciclos consecutivos de 60 segundos hasta que el sonido vuelva a ser nítido.",
      step4Link: "🔊 Probar Claridad del Altavoz →",
      scienceTitle: "La Ciencia del Desplazamiento Acústico de Humedad",
      scienceP1: "Los smartphones modernos cuentan con microtransductores en cavidades acústicas compactas. Cuando entra agua, la tensión superficial la retiene en la rejilla protectora.",
      scienceP2: "Esta película líquida bloquea el sonido y lo apaga. El tono sónico a 165Hz genera vibraciones continuas que rompen la tensión superficial expulsando las gotas.",
      scienceBoxTitle: "📐 Cómo Ayudan las Ondas de Baja Frecuencia",
      scienceBoxDesc: "Generar un tono sostenido a 165Hz produce oscilaciones mecánicas continuas en el cono del altavoz empujando el agua atrapada hacia afuera.",
      cardWaterTitle: "💧 Modo Agua 165Hz",
      cardWaterFor: "Para: Celulares y Relojes Inteligentes",
      cardWaterDesc: "Diseñado para generar presión acústica y flujo de aire que desaloja las gotas de agua.",
      cardDustTitle: "💨 Modo Polvo 60Hz",
      cardDustFor: "Para: Polvo seco y pelusa",
      cardDustDesc: "Oscilación sub-graves para sacudir y soltar partículas de polvo atrapadas.",
      cardBudsTitle: "🎧 Modo Auriculares 850Hz",
      cardBudsFor: "Para: AirPods y Galaxy Buds",
      cardBudsDesc: "Tono acústico calibrado para micro-controladores sin fatigarlos.",
      disclaimer: "Aviso: La expulsión acústica es una herramienta de primeros auxilios. No sustituye la reparación profesional ante daños internos en la placa base.",
      ratingTitle: "¿Se escucha claro tu altavoz tras la limpieza?",
      ratingSub: "Califica el resultado para ayudarnos a calibrar los perfiles de frecuencia.",
      ratingThanks: "¡Gracias por tu valoración!",
      warningsTitle: "Advertencias Críticas: Lo Que NUNCA Debes Hacer",
      warnRiceTitle: "🚫 NO lo metas en Arroz",
      warnRiceDesc: "El arroz no seca el interior y el polvo de almidón forma una pasta que arruina los altavoces.",
      warnHeatTitle: "🚫 NO uses Secador de Pelo",
      warnHeatDesc: "El aire caliente derrite los sellos impermeables y empuja el agua hacia la placa madre.",
      warnPokeTitle: "🚫 NO introduzcas Agujas ni Hisopos",
      warnPokeDesc: "Los objetos afilados rompen la membrana acústica y dañan la bobina interna.",
      warnPlugTitle: "🚫 NO conectes el Cargador",
      warnPlugDesc: "Nunca conectes cables de carga mientras haya humedad para evitar cortocircuitos."
    },
    devices: {
      badge: "Más de 100 Perfiles de Dispositivos",
      title: "Selecciona tu Dispositivo para",
      titleHighlight: "Expulsión Calibrada",
      sub: "Encuentra tu smartphone o auriculares para obtener frecuencias calibradas y consejos de drenaje.",
      searchPlaceholder: "🔍 Buscar modelo (ej. iPhone 16, Samsung S24, Xiaomi, AirPods)...",
      filterAll: "Todos",
      filterEarbuds: "🎧 Auriculares & AirPods",
      filterWatch: "Reloj",
      cleanDevice: "Limpiar",
      noResultsTitle: "No se encontró ningún dispositivo coincidente.",
      noResultsSub: "¡Puedes usar con total seguridad la herramienta universal de 165Hz arriba para cualquier dispositivo!"
    },
    faq: {
      badge: "Preguntas Frecuentes",
      title: "Preguntas Frecuentes",
      sub: "Todo lo que necesitas saber sobre la expulsión acústica de agua y el cuidado de tus altavoces.",
      items: [
        {
          q: "¿Cómo funciona el sonido para expulsar agua?",
          a: "Reproduce un tono calibrado a 165Hz que hace vibrar el cono del altavoz, expulsando el agua acumulada mediante pulsos de aire."
        },
        {
          q: "¿Realmente funciona este método?",
          a: "Sí, es muy efectivo para el agua atrapada en la rejilla exterior y la membrana del altavoz."
        },
        {
          q: "¿Este sonido puede dañar mi altavoz?",
          a: "No, las frecuencias utilizadas son totalmente seguras para los altavoces de smartphones y auriculares."
        },
        {
          q: "¿Cuántas veces debo ejecutar la limpieza?",
          a: "Recomendamos ejecutar el ciclo de 60 segundos de 2 a 3 veces con el celular inclinado hacia abajo."
        },
        {
          q: "¿Sirve para AirPods y Apple Watch?",
          a: "Sí, usa el modo de 850Hz para auriculares y el modo estándar de 165Hz para smartwatch."
        },
        {
          q: "¿Puedo usar arroz para secar mi celular?",
          a: "¡No! Los fabricantes desaconsejan el arroz, ya que el almidón obstruye y daña los conductos de audio."
        },
        {
          q: "¿Qué hacer si sigue sonando apagado?",
          a: "Déjalo secar en posición vertical en un lugar ventilado durante 2 a 4 horas."
        },
        {
          q: "¿Reemplaza una reparación técnica?",
          a: "No, es un método de primeros auxilios y no repara cortocircuitos internos."
        }
      ]
    }
  },
  pt: {
    nav: {
      airpods: "AirPods",
      toneGen: "Gerador de Tons",
      dryingTime: "Tempo de Secagem",
      soundTest: "Teste de Som",
      micTest: "Teste de Microfone",
      guides: "Guias",
      globalEditions: "Edições Globais:",
      pwaTitle: "Adicionar à Tela Inicial",
      pwaSub: "Ejeção de água em um toque — sempre pronto",
      install: "Instalar"
    },
    audioEjector: {
      waterTab: "💧 Ejetar Água (165Hz)",
      dustTab: "💨 Limpar Poeira (60Hz)",
      earbudsTab: "🎧 Fones (850Hz)",
      stereoTab: "🔊 Testar Estéreo",
      btnEject: "EJETAR ÁGUA",
      btnStop: "PARAR SOM",
      btnCleaning: "LIMPANDO...",
      subEject: "TOQUE PARA LIMPAR",
      subStop: "CLIQUE PARA CANCELAR",
      subCleaning: "EMITINDO ONDA SONORA",
      volTip: "Aumente o volume para 100% para máxima ejeção acústica",
      readyStatus: "[ PRONTO: {freq}Hz ]",
      emittingStatus: "[ EMITINDO: PULSO ACÚSTICO {freq}Hz ]",
      completeStatus: "[ CONCLUÍDO - TESTE O ÁUDIO ]",
      cycleLabel: "Ciclo de Limpeza",
      safeMembranes: "Calibrado seguro para todas as membranas acústicas",
      shareBtn: "Compartilhar Ferramenta de Emergência",
      copied: "Link Copiado!"
    },
    howItWorks: {
      badge: "Primeiros Socorros Passo a Passo",
      title: "Como Tirar Água do Alto-falante do Celular",
      sub: "Siga estes 4 passos físicos para drenar o líquido com segurança e evitar a corrosão do hardware.",
      step1Title: "Seque a Superfície Externa",
      step1Desc: "Limpe toda a umidade externa com um pano de microfibra seco. Remova capinhas que possam reter água.",
      step1Link: "⏱️ Calcular Horas de Secagem Segura →",
      step2Title: "Posicione os Alto-falantes para Baixo",
      step2Desc: "Coloque o celular na vertical ou inclinado a 45° com a saída de som voltada para uma folha de papel toalha.",
      step2Link: "🔌 Guia de Drenagem da Entrada de Carregador →",
      step3Title: "Coloque o Volume no Máximo (100%)",
      step3Desc: "Aumente o volume no máximo. A ejeção acústica precisa do movimento físico total da membrana do alto-falante.",
      step3Link: "🎧 Para AirPods / Fones: Use 850Hz →",
      step4Title: "Execute o Pulso Sonoro de 60s",
      step4Desc: "Toque no botão Limpar acima. Execute 2 a 3 ciclos seguidos de 60 segundos até o áudio voltar ao normal.",
      step4Link: "🔊 Fazer Teste de Clareza do Alto-falante →",
      scienceTitle: "A Ciência do Deslocamento Acústico de Umidade",
      scienceP1: "Os smartphones modernos possuem micro-alto-falantes protegidos por grades finas. Quando entra água, a tensão superficial prende as gotículas na grade.",
      scienceP2: "Essa barreira de água abafa o som. A frequência de 165Hz cria vibrações fortes que quebram a tensão superficial e expelem a água.",
      scienceBoxTitle: "📐 Como Ajudam as Ondas Sonoras de Baixa Frequência",
      scienceBoxDesc: "O tom contínuo de 165Hz faz a membrana vibrar intensamente, gerando pulsos de ar que empurram o líquido para fora.",
      cardWaterTitle: "💧 Modo Água 165Hz",
      cardWaterFor: "Para: Celulares e Smartwatches",
      cardWaterDesc: "Cria pressão acústica e fluxo de ar para desalojar as gotas de água presas.",
      cardDustTitle: "💨 Modo Poeira 60Hz",
      cardDustFor: "Para: Poeira seca e fiapos",
      cardDustDesc: "Vibração sub-grave para soltar partículas secas presas na grade.",
      cardBudsTitle: "🎧 Modo Fones 850Hz",
      cardBudsFor: "Para: AirPods e Galaxy Buds",
      cardBudsDesc: "Frequência acústica calibrada para pequenos micro-drivers de fones.",
      disclaimer: "Aviso: A ejeção acústica é uma ferramenta de emergência. Não substitui a assistência técnica caso haja danos na placa interna.",
      ratingTitle: "O som do alto-falante ficou limpo?",
      ratingSub: "Avalie o resultado para nos ajudar a calibrar os perfis de frequência.",
      ratingThanks: "Obrigado pelo seu feedback! Avaliação salva.",
      warningsTitle: "Avisos Críticos: O Que Você NUNCA Deve Fazer",
      warnRiceTitle: "🚫 NÃO coloque no Arroz",
      warnRiceDesc: "O arroz não puxa a água interna e o pó do amido forma uma pasta que entope o alto-falante para sempre.",
      warnHeatTitle: "🚫 NÃO use Secador de Cabelo",
      warnHeatDesc: "O ar quente derrete vedações à prova d'água e empurra a umidade para a placa-mãe.",
      warnPokeTitle: "🚫 NÃO fure com Agulhas ou Cotonetes",
      warnPokeDesc: "Objetos pontiagudos furam a membrana acústica e danificam o alto-falante.",
      warnPlugTitle: "🚫 NÃO coloque no Carregador",
      warnPlugDesc: "Nunca conecte o cabo de carregador enquanto houver umidade para evitar curto-circuito."
    },
    devices: {
      badge: "Mais de 100 Perfis de Dispositivos",
      title: "Selecione seu Dispositivo para",
      titleHighlight: "Ejeção Calibrada",
      sub: "Pesquise seu modelo de celular ou fones para frequências ideais e dicas personalizadas de secagem.",
      searchPlaceholder: "🔍 Digite o modelo (ex: iPhone 16, Galaxy S24, Pixel, AirPods)...",
      filterAll: "Todos",
      filterEarbuds: "🎧 Fones & AirPods",
      filterWatch: "Relógio",
      cleanDevice: "Limpar",
      noResultsTitle: "Nenhum dispositivo correspondente encontrado.",
      noResultsSub: "Você pode usar com total segurança a ferramenta universal de 165Hz no topo para qualquer modelo!"
    },
    faq: {
      badge: "Dúvidas Frequentes",
      title: "Perguntas Frequentes",
      sub: "Tudo o que você precisa saber sobre ejeção acústica de água e cuidados com o alto-falante.",
      items: [
        {
          q: "Como o som para tirar água funciona?",
          a: "O som de 165Hz gera ondas sonoras que vibram a membrana do alto-falante em alta velocidade, empurrando as gotas para fora."
        },
        {
          q: "O som de tirar água realmente funciona?",
          a: "Sim, é muito eficiente para água retida na grade externa e na membrana acústica."
        },
        {
          q: "Esse som pode estragar meu celular?",
          a: "Não. A frequência está dentro dos limites seguros de reprodução dos aparelhos."
        },
        {
          q: "Quantas vezes devo executar a limpeza?",
          a: "Recomendamos rodar o ciclo de 60 segundos 2 a 3 vezes com o alto-falante virado para baixo."
        },
        {
          q: "Posso usar no AirPods e Apple Watch?",
          a: "Sim! Use o modo 850Hz para fones de ouvido e o modo 165Hz para smartwatches."
        },
        {
          q: "Posso colocar no arroz?",
          a: "Não! Fabricantes não recomendam arroz, pois o amido entope e estraga as saídas de som."
        },
        {
          q: "E se o som continuar abafado?",
          a: "Deixe o aparelho secar na vertical em um local ventilado por 2 a 4 horas."
        },
        {
          q: "Substitui a assistência técnica?",
          a: "Não, é uma medida de primeiros socorros para expelir água superficial."
        }
      ]
    }
  },
  fr: {
    nav: {
      airpods: "AirPods",
      toneGen: "Générateur de Ton",
      dryingTime: "Temps de Séchage",
      soundTest: "Test Audio",
      micTest: "Test Micro",
      guides: "Guides",
      globalEditions: "Éditions Mondiales :",
      pwaTitle: "Ajouter à l'écran d'accueil",
      pwaSub: "Éjection d'eau en un clic — toujours prêt",
      install: "Installer"
    },
    audioEjector: {
      waterTab: "💧 Éjecter l'Eau (165Hz)",
      dustTab: "💨 Nettoyer Poussière (60Hz)",
      earbudsTab: "🎧 Écouteurs (850Hz)",
      stereoTab: "🔊 Test Stéréo",
      btnEject: "ÉJECTER L'EAU",
      btnStop: "ARRÊTER LE SON",
      btnCleaning: "NETTOYAGE...",
      subEject: "TOUCHER POUR NETTOYER",
      subStop: "CLIQUER POUR ARRÊTER",
      subCleaning: "ÉMISSION D'ONDES ACOUSTIQUES",
      volTip: "Réglez le volume à 100% pour une expulsion maximale",
      readyStatus: "[ PRÊT : {freq}Hz ]",
      emittingStatus: "[ ÉMISSION : PULSE ACOUSTIQUE {freq}Hz ]",
      completeStatus: "[ TERMINÉ - TESTEZ LE SON ]",
      cycleLabel: "Cycle de Nettoyage",
      safeMembranes: "Calibré sans danger pour toutes les membranes",
      shareBtn: "Partager l'Outil d'Urgence",
      copied: "Lien Copié !"
    },
    howItWorks: {
      badge: "Premiers Secours Étape par Étape",
      title: "Comment Éjecter l'Eau du Haut-Parleur de votre Téléphone",
      sub: "Suivez ces 4 étapes physiques pour évacuer l'eau en toute sécurité et éviter la corrosion.",
      step1Title: "Essuyez la Surface Extérieure",
      step1Desc: "Essuyez immédiatement toute humidité avec un chiffon microfibre sec. Retirez les coques qui emprisonnent l'eau.",
      step1Link: "⏱️ Calculer le Temps de Séchage Sécurisé →",
      step2Title: "Orientez les Haut-Parleurs vers le Bas",
      step2Desc: "Placez le téléphone à la verticale ou incliné à 45° vers un essuie-tout. Laissez la gravité agir.",
      step2Link: "🔌 Guide de Drainage du Port de Charge →",
      step3Title: "Réglez le Volume à 100%",
      step3Desc: "Mettez le volume au maximum pour que la membrane du haut-parleur oscille à pleine amplitude.",
      step3Link: "🎧 Pour AirPods / Écouteurs : Utilisez 850Hz →",
      step4Title: "Lancez l'Impulsion Sonore de 60s",
      step4Desc: "Appuyez sur Nettoyer. Répétez 2 à 3 cycles de 60 secondes jusqu'à retrouver un son cristallin.",
      step4Link: "🔊 Lancer le Test de Clarté Audio →",
      scienceTitle: "La Science du Déplacement Acoustique de l'Humidité",
      scienceP1: "Les smartphones intègrent des micro-haut-parleurs protégés par des grilles fines. L'eau reste bloquée par tension superficielle.",
      scienceP2: "Cette pellicule d'eau étouffe le son. La fréquence 165Hz produit des vibrations qui rompent cette tension et expulsent l'eau.",
      scienceBoxTitle: "📐 Comment les Ondes Basses Fréquences Aident",
      scienceBoxDesc: "Le son continu à 165Hz génère des oscillations mécaniques qui créent une pression d'air chassant les gouttes d'eau.",
      cardWaterTitle: "💧 Mode Eau 165Hz",
      cardWaterFor: "Pour : Smartphones & Montres Connectées",
      cardWaterDesc: "Conçu pour créer une pression acoustique expulsant les gouttelettes d'eau.",
      cardDustTitle: "💨 Mode Poussière 60Hz",
      cardDustFor: "Pour : Poussière sèche et peluches",
      cardDustDesc: "Vibrations sous-basses pour détacher les particules de poussière accumulées.",
      cardBudsTitle: "🎧 Mode Écouteurs 850Hz",
      cardBudsFor: "Pour : AirPods & Galaxy Buds",
      cardBudsDesc: "Son calibré pour les micro-transducteurs des écouteurs sans fil.",
      disclaimer: "Avertissement : L'éjection acoustique est un outil de premiers secours pour l'eau superficielle. Ne remplace pas une réparation matérielle.",
      ratingTitle: "Le son est-il net après le nettoyage ?",
      ratingSub: "Notez votre résultat pour nous aider à calibrer les profils d'appareils.",
      ratingThanks: "Merci pour votre retour ! Avis enregistré.",
      warningsTitle: "Avertissements Importants : À Ne JAMAIS Faire",
      warnRiceTitle: "🚫 NE PAS mettre dans du Riz",
      warnRiceDesc: "Le riz n'absorbe pas l'eau interne et la poussière d'amidon crée une pâte qui bouche définitivement les haut-parleurs.",
      warnHeatTitle: "🚫 NE PAS utiliser de Sèche-Cheveux",
      warnHeatDesc: "L'air chaud fait fondre les joints d'étanchéité et pousse l'eau vers la carte mère.",
      warnPokeTitle: "🚫 NE PAS insérer d'Aiguilles ou Coton-Tiges",
      warnPokeDesc: "Les objets pointus percent la membrane acoustique fragile et détruisent la bobine.",
      warnPlugTitle: "🚫 NE PAS brancher au Chargeur",
      warnPlugDesc: "Ne branchez jamais de câble de charge tant qu'il y a de l'humidité afin d'éviter tout court-circuit."
    },
    devices: {
      badge: "Plus de 100 Profils d'Appareils",
      title: "Sélectionnez Votre Appareil pour une",
      titleHighlight: "Éjection Calibrée",
      sub: "Trouvez votre modèle de smartphone ou d'écouteurs pour une fréquence adaptée et des conseils de drainage.",
      searchPlaceholder: "🔍 Rechercher un modèle (ex. iPhone 16, Galaxy S24, Pixel, AirPods)...",
      filterAll: "Tous",
      filterEarbuds: "🎧 Écouteurs & AirPods",
      filterWatch: "Montre",
      cleanDevice: "Nettoyer",
      noResultsTitle: "Aucun appareil correspondant trouvé.",
      noResultsSub: "Vous pouvez utiliser sans crainte l'outil universel 165Hz en haut pour n'importe quel modèle !"
    },
    faq: {
      badge: "Questions Fréquentes",
      title: "Foire Aux Questions",
      sub: "Tout ce que vous devez savoir sur l'éjection d'eau sonique et l'entretien de vos haut-parleurs.",
      items: [
        {
          q: "Comment fonctionne le son d'éjection d'eau ?",
          a: "Il émet une fréquence calibrée de 165Hz qui fait vibrer la membrane du haut-parleur, chassant l'eau par pression d'air."
        },
        {
          q: "Est-ce que l'éjection d'eau fonctionne vraiment ?",
          a: "Oui, c'est très efficace pour chasser l'eau retenue sur la grille et la membrane du haut-parleur."
        },
        {
          q: "Ce son peut-il endommager mon téléphone ?",
          a: "Non, les fréquences sont totalement sécurisées et respectent les normes des fabricants."
        },
        {
          q: "Combien de fois dois-je lancer le nettoyage ?",
          a: "Nous recommandons 2 à 3 cycles de 60 secondes en tenant le haut-parleur orienté vers le bas."
        },
        {
          q: "Puis-je l'utiliser sur AirPods et Apple Watch ?",
          a: "Oui, activez le mode 850Hz pour les écouteurs et le mode standard 165Hz pour les montres connectées."
        },
        {
          q: "Puis-je mettre mon téléphone dans du riz ?",
          a: "Non ! Les constructeurs déconseillent formellement le riz qui colmate les haut-parleurs avec de la poussière d'amidon."
        },
        {
          q: "Que faire si le son reste étouffé ?",
          a: "Laissez sécher votre appareil à la verticale dans un endroit aéré pendant 2 à 4 heures."
        },
        {
          q: "Remplace-t-il une réparation technique ?",
          a: "Non, c'est un premier secours pour évacuer l'eau de surface, pas pour réparer des circuits électroniques grillés."
        }
      ]
    }
  },
  de: {
    nav: {
      airpods: "AirPods",
      toneGen: "Tongenerator",
      dryingTime: "Trocknungszeit",
      soundTest: "Sound-Test",
      micTest: "Mikrofon-Test",
      guides: "Ratgeber",
      globalEditions: "Globale Editionen:",
      pwaTitle: "Zum Startbildschirm hinzufügen",
      pwaSub: "Mit einem Tipp Wasser entfernen — immer bereit",
      install: "Installieren"
    },
    audioEjector: {
      waterTab: "💧 Wasser entfernen (165Hz)",
      dustTab: "💨 Staub entfernen (60Hz)",
      earbudsTab: "🎧 Kopfhörer (850Hz)",
      stereoTab: "🔊 Stereo-Test",
      btnEject: "WASSER ENTFERNEN",
      btnStop: "TON STOPPEN",
      btnCleaning: "REINIGUNG LÄUFT...",
      subEject: "ZUM REINIGEN TIPPEN",
      subStop: "KLICKEN ZUM STOPPEN",
      subCleaning: "SCHALLWELLEN AKTIV",
      volTip: "Lautstärke auf 100% stellen für maximale Wirkung",
      readyStatus: "[ BEREIT: {freq}Hz ]",
      emittingStatus: "[ AKTIV: {freq}Hz SCHALLIMPULS ]",
      completeStatus: "[ FERTIG - AUDIO TESTEN ]",
      cycleLabel: "Reinigungszyklus",
      safeMembranes: "Kalibriert und sicher für alle Lautsprechermembranen",
      shareBtn: "Notfall-Tool teilen",
      copied: "Link kopiert!"
    },
    howItWorks: {
      badge: "Schritt-für-Schritt Erste Hilfe",
      title: "So entfernen Sie Wasser aus Ihrem Handy-Lautsprecher",
      sub: "Befolgen Sie diese 4 Schritte, um Flüssigkeit sicher zu entfernen und Korrosion zu verhindern.",
      step1Title: "Außenfläche abtrocknen",
      step1Desc: "Wischen Sie Feuchtigkeit mit einem fusselfreien Mikrofasertuch ab. Entfernen Sie Hüllen, die Wasser stauen.",
      step1Link: "⏱️ Sichere Trocknungszeit berechnen →",
      step2Title: "Lautsprecher nach unten halten",
      step2Desc: "Halten Sie das Gerät senkrecht oder in einem 45°-Winkel mit den Lautsprechern nach unten auf ein Papiertuch.",
      step2Link: "🔌 Ladeanschluss-Trocknungsratgeber →",
      step3Title: "Lautstärke auf 100% einstellen",
      step3Desc: "Stellen Sie die Lautstärke auf Maximum, damit die Lautsprechermembran voll schwingen kann.",
      step3Link: "🎧 Für AirPods / In-Ears: 850Hz nutzen →",
      step4Title: "60-Sekunden-Schallimpuls starten",
      step4Desc: "Tippen Sie oben auf Reinigen. Führen Sie 2–3 Zyklen durch, bis der Ton wieder glasklar ist.",
      step4Link: "🔊 Lautsprecher-Klarheitstest starten →",
      scienceTitle: "Die Physik der niederfrequenten akustischen Feuchtigkeitsverdrängung",
      scienceP1: "Moderne Smartphones nutzen Mikrolautsprecher mit feinen Schutzgittern. Durch Oberflächenspannung bleiben Wassertropfen im Gitter hängen.",
      scienceP2: "Diese Flüssigkeit dämpft den Schall. Der 165Hz-Ton erzeugt starke Schwingungen, die die Tropfen herausdrücken.",
      scienceBoxTitle: "📐 So helfen Niederfrequenz-Schallwellen",
      scienceBoxDesc: "Ein konstanter 165Hz-Ton versetzt die Membran in Schwingung und erzeugt Luftdruckstöße, die das Wasser ausstoßen.",
      cardWaterTitle: "💧 165Hz Wasser-Modus",
      cardWaterFor: "Für: Smartphones & Smartwatches",
      cardWaterDesc: "Erzeugt akustischen Druck zur Verdrängung von Feuchtigkeitstropfen.",
      cardDustTitle: "💨 60Hz Staub-Modus",
      cardDustFor: "Für: Trockenen Staub & Fusseln",
      cardDustDesc: "Sub-Bass-Vibration zum Lösen trockener Schmutzpartikel.",
      cardBudsTitle: "🎧 850Hz Kopfhörer-Modus",
      cardBudsFor: "Für: AirPods & Galaxy Buds",
      cardBudsDesc: "Schallfrequenz speziell für Miniatur-Treiber von Kopfhörern.",
      disclaimer: "Hinweis: Akustische Wasserentfernung ist eine Erste-Hilfe-Maßnahme für Oberflächenwasser und ersetzt keine Reparatur bei Hardwareschäden.",
      ratingTitle: "Klingt Ihr Lautsprecher wieder klar?",
      ratingSub: "Bewerten Sie das Ergebnis, um unsere Frequenzprofile zu verbessern.",
      ratingThanks: "Vielen Dank für Ihr Feedback! Bewertung gespeichert.",
      warningsTitle: "Wichtige Warnungen: Was Sie NIEMALS tun sollten",
      warnRiceTitle: "🚫 NICHT in Reis legen",
      warnRiceDesc: "Reis beschleunigt die Trocknung nicht und Stärkestaub verstopft Lautsprecheröffnungen dauerhaft.",
      warnHeatTitle: "🚫 KEINEN Föhn verwenden",
      warnHeatDesc: "Heiße Luft schmilzt Klebedichtungen und drückt Feuchtigkeit tiefer ins Innere.",
      warnPokeTitle: "🚫 KEINE Nadeln oder Wattestäbchen",
      warnPokeDesc: "Spitze Gegenstände durchstechen die empfindliche Membran und beschädigen den Lautsprecher.",
      warnPlugTitle: "🚫 NICHT aufladen",
      warnPlugDesc: "Schließen Sie niemals ein Ladekabel an, solange Feuchtigkeit vorhanden ist, um Kurzschlüsse zu vermeiden."
    },
    devices: {
      badge: "100+ gerätespezifische Profile",
      title: "Wählen Sie Ihr Gerät für",
      titleHighlight: "kalibrierte Reinigung",
      sub: "Finden Sie Ihr Modell für optimierte Frequenzen und spezielle Trocknungstipps.",
      searchPlaceholder: "🔍 Modell suchen (z.B. iPhone 16, Galaxy S24, Pixel, AirPods)...",
      filterAll: "Alle",
      filterEarbuds: "🎧 In-Ears & AirPods",
      filterWatch: "Smartwatch",
      cleanDevice: "Reinigen",
      noResultsTitle: "Kein passendes Gerät gefunden.",
      noResultsSub: "Sie können das universelle 165Hz-Tool oben bedenkenlos für jedes Gerät nutzen!"
    },
    faq: {
      badge: "Häufige Fragen",
      title: "Häufig gestellte Fragen",
      sub: "Alles, was Sie über akustische Wasserentfernung und Lautsprecherpflege wissen müssen.",
      items: [
        {
          q: "Wie funktioniert der Ton zum Wasser entfernen?",
          a: "Der 165Hz-Ton bringt die Lautsprechermembran zum Schwingen und erzeugt Luftdruck, der das Wasser herausdrückt."
        },
        {
          q: "Funktioniert der Ton wirklich?",
          a: "Ja, für Wasser im Lautsprechergitter und an der Membran ist dieser Ton äußerst effektiv."
        },
        {
          q: "Kann der Ton mein Handy beschädigen?",
          a: "Nein, die Frequenzen liegen im absolut sicheren Bereich für Unterhaltungselektronik."
        },
        {
          q: "Wie oft sollte ich den Ton abspielen?",
          a: "Wir empfehlen 2 bis 3 Durchgänge à 60 Sekunden bei nach unten gerichtetem Lautsprecher."
        },
        {
          q: "Kann ich das für AirPods und Apple Watch nutzen?",
          a: "Ja! Nutzen Sie den 850Hz-Modus für AirPods/Kopfhörer und den 165Hz-Modus für Smartwatches."
        },
        {
          q: "Sollte ich das Handy in Reis legen?",
          a: "Nein! Reis entzieht keine Feuchtigkeit aus dem Inneren und Stärkestaub verstopft die Lautsprecher."
        },
        {
          q: "Was tun, wenn der Ton immer noch dumpf ist?",
          a: "Lassen Sie das Gerät 2 bis 4 Stunden aufrecht an einem gut belüfteten Ort trocknen."
        },
        {
          q: "Ersetzt dies eine Werkstatt-Reparatur?",
          a: "Nein, es ist eine Sofortmaßnahme für oberflächliche Feuchtigkeit, repariert jedoch keine Hardwareschäden."
        }
      ]
    }
  },
  id: {
    nav: {
      airpods: "AirPods",
      toneGen: "Generator Nada",
      dryingTime: "Waktu Pengeringan",
      soundTest: "Tes Suara",
      micTest: "Tes Mikrofon",
      guides: "Panduan",
      globalEditions: "Edisi Global:",
      pwaTitle: "Tambahkan ke Layar Utama",
      pwaSub: "Keluarkan air dalam 1 ketukan — selalu siap",
      install: "Pasang"
    },
    audioEjector: {
      waterTab: "💧 Keluarkan Air (165Hz)",
      dustTab: "💨 Bersihkan Debu (60Hz)",
      earbudsTab: "🎧 Earphone (850Hz)",
      stereoTab: "🔊 Tes Stereo",
      btnEject: "KELUARKAN AIR",
      btnStop: "HENTIKAN SUARA",
      btnCleaning: "MEMBERSIHKAN...",
      subEject: "KETUK UNTUK BERSIHKAN",
      subStop: "KLIK UNTUK BATAL",
      subCleaning: "MEMANCARKAN NADA SONIK",
      volTip: "Nyalakan volume ke 100% untuk daya dorong maksimal",
      readyStatus: "[ SIAP: {freq}Hz ]",
      emittingStatus: "[ MEMANCARKAN: NADA AKUSTIK {freq}Hz ]",
      completeStatus: "[ SELESAI - UJI SUARA SPEAKER ]",
      cycleLabel: "Siklus Pembersihan",
      safeMembranes: "Dikalibrasi aman untuk semua membran speaker",
      shareBtn: "Bagikan Alat Darurat Ini",
      copied: "Tautan Disalin!"
    },
    howItWorks: {
      badge: "Pertolongan Pertama Langkah demi Langkah",
      title: "Cara Mengeluarkan Air dari Speaker HP",
      sub: "Ikuti 4 langkah fisik ini untuk mengalirkan air dari lubang speaker dan mencegah korosi.",
      step1Title: "Keringkan Bagian Luar",
      step1Desc: "Segera lap bagian luar dengan kain mikrofiber kering. Lepaskan casing HP yang menjebak air.",
      step1Link: "⏱️ Hitung Waktu Pengeringan Aman →",
      step2Title: "Posisikan Speaker Menghadap ke Bawah",
      step2Desc: "Posisikan HP tegak atau miring 45° dengan lubang speaker menghadap ke tisu. Biarkan gravitasi membantu.",
      step2Link: "🔌 Panduan Pengeringan Lubang Charger →",
      step3Title: "Setel Volume ke 100%",
      step3Desc: "Besarkan volume suara media ke maksimal agar membran speaker bergetar maksimal.",
      step3Link: "🎧 Untuk AirPods / TWS: Gunakan 850Hz →",
      step4Title: "Putar Gelombang Suara 60 Detik",
      step4Desc: "Ketuk tombol Bersihkan di atas. Jalankan 2–3 siklus 60 detik hingga suara kembali jernih.",
      step4Link: "🔊 Jalankan Tes Kejernihan Speaker →",
      scienceTitle: "Sains di Balik Getaran Suara Frekuensi Rendah untuk Mengeluarkan Air",
      scienceP1: "Smartphone memiliki lubang speaker mikro dengan jaring pelindung halus. Air yang masuk tertahan oleh tegangan permukaan.",
      scienceP2: "Lapisan air ini membuat suara mendem. Nada sonik 165Hz menghasilkan getaran kuat yang memecah tegangan permukaan dan mendorong air keluar.",
      scienceBoxTitle: "📐 Bagaimana Gelombang Suara Membantu",
      scienceBoxDesc: "Nada 165Hz menghasilkan getaran mekanis dan tekanan udara yang mendorong butiran air keluar dari lubang speaker.",
      cardWaterTitle: "💧 Mode Air 165Hz",
      cardWaterFor: "Untuk: HP & Smartwatch",
      cardWaterDesc: "Menciptakan tekanan akustik untuk mendorong tetesan air keluar.",
      cardDustTitle: "💨 Mode Debu 60Hz",
      cardDustFor: "Untuk: Debu kering & kotoran saku",
      cardDustDesc: "Getaran sub-bass untuk mengguncang dan merontokkan debu kering.",
      cardBudsTitle: "🎧 Mode Earphone 850Hz",
      cardBudsFor: "Untuk: AirPods & Galaxy Buds",
      cardBudsDesc: "Frekuensi aman yang dikalibrasi untuk micro-driver earphone.",
      disclaimer: "Perhatian: Alat ini adalah pertolongan pertama untuk air di permukaan speaker. Tidak menggantikan servis jika terjadi kerusakan pada mesin internal.",
      ratingTitle: "Apakah speaker HP Anda sudah jernih?",
      ratingSub: "Beri nilai hasil pembersihan untuk membantu kami.",
      ratingThanks: "Terima kasih atas penilaian Anda!",
      warningsTitle: "Peringatan Penting: JANGAN LAKUKAN INI",
      warnRiceTitle: "🚫 JANGAN dimasukkan ke Beras",
      warnRiceDesc: "Beras tidak menyedot air dari dalam dan tepung beras akan menyumbat lubang speaker secara permanen.",
      warnHeatTitle: "🚫 JANGAN gunakan Hairdryer",
      warnHeatDesc: "Udara panas merusak lem pelindung tahan air dan mendorong air masuk ke mesin.",
      warnPokeTitle: "🚫 JANGAN tusuk dengan Jarum atau Cotton Bud",
      warnPokeDesc: "Benda tajam merobek membran speaker yang sangat tipis.",
      warnPlugTitle: "🚫 JANGAN colok Charger",
      warnPlugDesc: "Jangan cas HP saat masih basah untuk mencegah korsleting listrik."
    },
    devices: {
      badge: "100+ Profil Khusus Perangkat",
      title: "Pilih Perangkat Anda untuk",
      titleHighlight: "Pembersihan Terkalibrasi",
      sub: "Cari tipe HP atau earphone Anda untuk frekuensi yang sesuai dan tips pengeringan khusus.",
      searchPlaceholder: "🔍 Cari tipe HP (cth: iPhone 16, Galaxy S24, Pixel, AirPods)...",
      filterAll: "Semua",
      filterEarbuds: "🎧 Earphone & AirPods",
      filterWatch: "Jam Pintar",
      cleanDevice: "Bersihkan",
      noResultsTitle: "Perangkat tidak ditemukan.",
      noResultsSub: "Anda tetap bisa menggunakan alat 165Hz di bagian atas secara aman untuk semua jenis perangkat!"
    },
    faq: {
      badge: "Pertanyaan Umum",
      title: "Tanya Jawab Seputar Pembersihan Speaker",
      sub: "Semua yang perlu Anda ketahui tentang suara pembersih air speaker HP.",
      items: [
        {
          q: "Bagaimana suara pembersih speaker ini bekerja?",
          a: "Alat ini memutar frekuensi 165Hz yang menggetarkan membran speaker dan mendorong tetesan air keluar lewat tekanan udara."
        },
        {
          q: "Apakah cara ini terbukti ampuh?",
          a: "Ya, sangat ampuh untuk air yang tersumbat di lubang grill dan membran speaker luar."
        },
        {
          q: "Apakah suara ini merusak speaker HP?",
          a: "Tidak. Frekuensi berada dalam batas aman speaker perangkat elektronik."
        },
        {
          q: "Berapa kali saya harus memutar suara ini?",
          a: "Kami sarankan memutar siklus 60 detik sebanyak 2-3 kali dengan posisi speaker menghadap ke bawah."
        },
        {
          q: "Bisa untuk AirPods dan Smartwatch?",
          a: "Bisa! Gunakan mode 850Hz untuk earphone dan mode 165Hz untuk smartwatch."
        },
        {
          q: "Bolehkah memasukkan HP ke dalam beras?",
          a: "Tidak boleh! Pabrikan melarang keras memasukkan HP ke beras karena debu beras merusak speaker."
        },
        {
          q: "Bagaimana jika suara masih mendem?",
          a: "Biarkan HP berdiri tegak di ruangan berangin selama 2-4 jam agar sisa air menguap."
        },
        {
          q: "Apakah menggantikan servis resmi?",
          a: "Tidak, ini pertolongan pertama dan tidak memperbaiki kerusakan sirkuit elektronik."
        }
      ]
    }
  },
  ru: {
    nav: {
      airpods: "AirPods",
      toneGen: "Генератор тона",
      dryingTime: "Время сушки",
      soundTest: "Тест звука",
      micTest: "Тест микрофона",
      guides: "Инструкции",
      globalEditions: "Языковые версии:",
      pwaTitle: "Добавить на главный экран",
      pwaSub: "Выдувание воды в один клик — всегда под рукой",
      install: "Установить"
    },
    audioEjector: {
      waterTab: "💧 Выдуть воду (165 Гц)",
      dustTab: "💨 Очистить пыль (60 Гц)",
      earbudsTab: "🎧 Наушники (850 Гц)",
      stereoTab: "🔊 Тест стерео",
      btnEject: "ВЫДУТЬ ВОДУ",
      btnStop: "ОСТАНОВИТЬ ЗВУК",
      btnCleaning: "ОЧИСТКА...",
      subEject: "НАЖМИТЕ ДЛЯ ОЧИСТКИ",
      subStop: "НАЖМИТЕ ДЛЯ ОТМЕНЫ",
      subCleaning: "ИЗЛУЧЕНИЕ ЗВУКОВОЙ ВОЛНЫ",
      volTip: "Увеличьте громкость до 100% для максимального давления",
      readyStatus: "[ ГОТОВО: {freq} Гц ]",
      emittingStatus: "[ ИЗЛУЧЕНИЕ: АКУСТИЧЕСКИЙ ИМПУЛЬС {freq} Гц ]",
      completeStatus: "[ ЗАВЕРШЕНО - ПРОВЕРЬТЕ ЗВУК ]",
      cycleLabel: "Цикл очистки",
      safeMembranes: "Безопасно для всех типов динамиков",
      shareBtn: "Поделиться инструментом",
      copied: "Ссылка скопирована!"
    },
    howItWorks: {
      badge: "Пошаговая первая помощь",
      title: "Как выдуть воду из динамика телефона",
      sub: "Следуйте этим 4 шагам для безопасного удаления жидкости и предотвращения коррозии.",
      step1Title: "Вытрите корпус насухо",
      step1Desc: "Сотрите влагу салфеткой из микрофибры. Снимите чехлы, удерживающие влагу.",
      step1Link: "⏱️ Рассчитать время безопасной сушки →",
      step2Title: "Направьте динамики вниз",
      step2Desc: "Поставьте телефон вертикально или под углом 45° динамиком вниз на салфетку.",
      step2Link: "🔌 Руководство по сушке разъема зарядки →",
      step3Title: "Установите громкость на 100%",
      step3Desc: "Включите максимальную громкость для полной амплитуды колебаний диффузора.",
      step3Link: "🎧 Для AirPods / Наушников: используйте 850 Гц →",
      step4Title: "Запустите 60-секундный импульс",
      step4Desc: "Нажмите кнопку очистки выше. Повторите 2–3 цикла по 60 секунд до чистого звука.",
      step4Link: "🔊 Проверить четкость динамика →",
      scienceTitle: "Физика низкочастотного акустического выталкивания влаги",
      scienceP1: "В смартфонах используются микродинамики с защитными сетками. Поверхностное натяжение удерживает капли воды на сетке.",
      scienceP2: "Водяная пленка приглушает звук. Тон 165 Гц создает мощные вибрации, разрушающие пленку и выталкивающие влагу.",
      scienceBoxTitle: "📐 Как помогают низкочастотные волны",
      scienceBoxDesc: "Постоянный тон 165 Гц раскачивает диффузор динамика, создавая воздушные толчки, выталкивающие воду.",
      cardWaterTitle: "💧 Режим Вода 165 Гц",
      cardWaterFor: "Для: Смартфонов и смарт-часов",
      cardWaterDesc: "Создает акустическое давление для выталкивания капель воды.",
      cardDustTitle: "💨 Режим Пыль 60 Гц",
      cardDustFor: "Для: Сухой пыли и соринок",
      cardDustDesc: "Суб-басовая вибрация для встряхивания и удаления пыли.",
      cardBudsTitle: "🎧 Режим Наушники 850 Гц",
      cardBudsFor: "Для: AirPods и Galaxy Buds",
      cardBudsDesc: "Особая частота для миниатюрных драйверов наушников.",
      disclaimer: "Внимание: Акустическая очистка — это экстренная мера для поверхностной влаги. При повреждении внутренних плат обратитесь в сервис.",
      ratingTitle: "Динамик стал звучать чище?",
      ratingSub: "Оцените результат, чтобы помочь нам настроить частоты.",
      ratingThanks: "Спасибо за ваш отзыв! Оценка сохранена.",
      warningsTitle: "Важные предупреждения: Чего делать НЕЛЬЗЯ",
      warnRiceTitle: "🚫 НЕ кладите в рис",
      warnRiceDesc: "Рис не вытягивает воду, а крахмальная пыль забивает отверстия динамика.",
      warnHeatTitle: "🚫 НЕ сушите феном",
      warnHeatDesc: "Горячий воздух плавит влагозащитные прокладки и загоняет воду глубже.",
      warnPokeTitle: "🚫 НЕ ковыряйте иголками",
      warnPokeDesc: "Острые предметы протыкают мембрану и портят динамик навсегда.",
      warnPlugTitle: "🚫 НЕ подключайте зарядку",
      warnPlugDesc: "Не вставляйте кабель зарядки во влажный разъем во избежание короткого замыкания."
    },
    devices: {
      badge: "100+ профилей устройств",
      title: "Выберите ваше устройство для",
      titleHighlight: "точной очистки",
      sub: "Найдите модель телефона или наушников для калиброванной частоты и советов по сушке.",
      searchPlaceholder: "🔍 Поиск модели (напр., iPhone 16, Galaxy S24, Pixel, AirPods)...",
      filterAll: "Все",
      filterEarbuds: "🎧 Наушники & AirPods",
      filterWatch: "Часы",
      cleanDevice: "Очистить",
      noResultsTitle: "Устройство не найдено.",
      noResultsSub: "Вы можете безопасно использовать универсальный инструмент 165 Гц вверху страницы для любого устройства!"
    },
    faq: {
      badge: "Частые вопросы",
      title: "Вопросы и ответы",
      sub: "Все, что нужно знать об очистке динамиков телефона от воды звуком.",
      items: [
        {
          q: "Как работает звук для выдувания воды?",
          a: "Звуковой сигнал 165 Гц колеблет мембрану динамика, выталкивая воду потоками воздуха."
        },
        {
          q: "Это действительно работает?",
          a: "Да, это крайне эффективно для удаления воды из внешней сетки динамика."
        },
        {
          q: "Может ли звук повредить динамик?",
          a: "Нет, частоты находятся в безопасном рабочем диапазоне мобильных динамиков."
        },
        {
          q: "Сколько раз нужно включать звук?",
          a: "Рекомендуем запустить 2–3 цикла по 60 секунд, держа динамик направленным вниз."
        },
        {
          q: "Подходит для AirPods и Apple Watch?",
          a: "Да! Используйте режим 850 Гц для наушников и 165 Гц для смарт-часов."
        },
        {
          q: "Стоит ли класть телефон в рис?",
          a: "Нет! Производители запрещают использовать рис — крахмал образует корку и глушит звук."
        },
        {
          q: "Что делать, если звук остался глухим?",
          a: "Поставьте телефон вертикально в проветриваемой комнате на 2–4 часа для естественной сушки."
        },
        {
          q: "Заменяет ли это ремонт в сервисе?",
          a: "Нет, это экстренная мера для выталкивания влаги, а не ремонт сгоревших микросхем."
        }
      ]
    }
  },
  hi: {
    nav: {
      airpods: "एयरपॉड्स",
      toneGen: "टोन जनरेटर",
      dryingTime: "सुखाने का समय",
      soundTest: "साउंड टेस्ट",
      micTest: "माइक टेस्ट",
      guides: "गाइड्स",
      globalEditions: "ग्लोबल भाषाएं:",
      pwaTitle: "होम स्क्रीन पर जोड़ें",
      pwaSub: "एक टैप में पानी बाहर निकालें — हमेशा तैयार",
      install: "इंस्टॉल करें"
    },
    audioEjector: {
      waterTab: "💧 पानी निकाले (165Hz)",
      dustTab: "💨 धूल साफ करे (60Hz)",
      earbudsTab: "🎧 इयरफ़ोन (850Hz)",
      stereoTab: "🔊 स्टीरियो टेस्ट",
      btnEject: "पानी निकालें",
      btnStop: "साउंड रोकें",
      btnCleaning: "सफाई चालू है...",
      subEject: "क्लीन करने के लिए दबाएं",
      subStop: "रुकने के लिए क्लिक करें",
      subCleaning: "सोनिक तरंगें चालू हैं",
      volTip: "पूरी ताकत से पानी निकालने के लिए आवाज 100% करें",
      readyStatus: "[ तैयार: {freq}Hz ]",
      emittingStatus: "[ जारी: {freq}Hz सोनिक पल्स ]",
      completeStatus: "[ पूरा हुआ - ऑडियो टेस्ट करें ]",
      cycleLabel: "सफाई चक्र",
      safeMembranes: "सभी स्पीकर झिल्लियों के लिए पूरी तरह सुरक्षित",
      shareBtn: "यह आपातकालीन टूल शेयर करें",
      copied: "लिंक कॉपी हो गया!"
    },
    howItWorks: {
      badge: "चरण-दर-चरण प्राथमिक उपचार",
      title: "मोबाइल स्पीकर से पानी कैसे निकालें?",
      sub: "स्पीकर से पानी सुरक्षित रूप से निकालने और खराबी से बचने के लिए इन 4 चरणों का पालन करें।",
      step1Title: "बाहरी सतह को सुखाएं",
      step1Desc: "माइक्रोफाइबर कपड़े से बाहरी पानी पोंछें। फोन कवर हटा दें जो पानी रोकते हैं।",
      step1Link: "⏱️ सुरक्षित सुखाने का समय जानें →",
      step2Title: "स्पीकर को नीचे की ओर रखें",
      step2Desc: "फोन को टिशू पेपर पर 45° के कोण पर स्पीकर नीचे की ओर करके रखें। गुरुत्वाकर्षण की मदद लें।",
      step2Link: "🔌 चार्जिंग पोर्ट सुखाने की गाइड →",
      step3Title: "वॉल्यूम 100% करें",
      step3Desc: "मीडिया वॉल्यूम पूरा बढ़ाएं ताकि स्पीकर का पर्दा पूरी ताकत से हिल सके।",
      step3Link: "🎧 एयरपॉड्स / बड्स के लिए: 850Hz इस्तेमाल करें →",
      step4Title: "60 सेकंड का सोनिक पल्स चलाएं",
      step4Desc: "ऊपर दिए गए बटन को दबाएं। आवाज साफ होने तक 60 सेकंड के 2-3 चक्र चलाएं।",
      step4Link: "🔊 स्पीकर क्लैरिटी टेस्ट करें →",
      scienceTitle: "कम फ्रीक्वेंसी साउंड तरंगों से पानी निकालने का विज्ञान",
      scienceP1: "स्मार्टफोन में छोटे स्पीकर होते हैं जिन पर जाली होती है। पानी सतह तनाव के कारण जाली में अटक जाता है।",
      scienceP2: "यह पानी आवाज को दबा देता है। 165Hz का सोनिक टोन जाली से पानी को झटके से बाहर निकाल देता है।",
      scienceBoxTitle: "📐 सोनिक साउंड तरंगें कैसे मदद करती हैं",
      scienceBoxDesc: "165Hz का लगातार चलने वाला टोन स्पीकर के पर्दे को कंपन कराता है और हवा के दबाव से पानी बाहर फेंकता है।",
      cardWaterTitle: "💧 165Hz पानी मोड",
      cardWaterFor: "फोन और स्मार्टवॉच के लिए",
      cardWaterDesc: "पानी की बूंदों को बाहर निकालने के लिए सोनिक दबाव बनाता है।",
      cardDustTitle: "💨 60Hz धूल मोड",
      cardDustFor: "सूखी धूल और कचरे के लिए",
      cardDustDesc: "धूल के कणों को हिलाकर साफ करने के लिए सब-बास कंपन।",
      cardBudsTitle: "🎧 850Hz इयरफ़ोन मोड",
      cardBudsFor: "एयरपॉड्स और गैलेक्सी बड्स के लिए",
      cardBudsDesc: "इयरबड्स के छोटे ड्राइवरों के लिए सुरक्षित सोनिक टोन।",
      disclaimer: "सूचना: यह टूल स्पीकर की बाहरी नमी निकालने का प्राथमिक उपचार है। इंटरनल मदरबोर्ड खराबी के लिए सर्विस सेंटर जाएं।",
      ratingTitle: "क्या सफाई के बाद स्पीकर की आवाज साफ हुई?",
      ratingSub: "हमारे फ्रीक्वेंसी प्रोफाइल को बेहतर बनाने के लिए रेटिंग दें।",
      ratingThanks: "आपकी प्रतिक्रिया के लिए धन्यवाद!",
      warningsTitle: "महत्वपूर्ण चेतावनियां: ये गलतियां कभी न करें",
      warnRiceTitle: "🚫 चावल में न डालें",
      warnRiceDesc: "चावल पानी नहीं खींचता और उसका आटा स्पीकर में जाकर आवाज बंद कर देता है।",
      warnHeatTitle: "🚫 हेयर ड्रायर का उपयोग न करें",
      warnHeatDesc: "गर्म हवा फोन की सील पिघला देती है और पानी को अंदर धकेल देती है।",
      warnPokeTitle: "🚫 सुई या तीली न डालें",
      warnPokeDesc: "नुकीली चीजें स्पीकर के पर्दे को फाड़ देती हैं।",
      warnPlugTitle: "🚫 चार्जर न लगाएं",
      warnPlugDesc: "शॉर्ट सर्किट से बचने के लिए गीले फोन में कभी चार्जर न लगाएं।"
    },
    devices: {
      badge: "100+ डिवाइस प्रोफाइल्स",
      title: "अपना डिवाइस चुनें:",
      titleHighlight: "सटीक सोनिक इजेक्शन",
      sub: "अपने फोन या इयरबड्स मॉडल के अनुसार सही फ्रीक्वेंसी और टिप्स पाएं।",
      searchPlaceholder: "🔍 मॉडल खोजें (जैसे iPhone 16, Samsung S24, Pixel, AirPods)...",
      filterAll: "सभी",
      filterEarbuds: "🎧 इयरफ़ोन & एयरपॉड्स",
      filterWatch: "स्मार्टवॉच",
      cleanDevice: "क्लीन करें",
      noResultsTitle: "कोई डिवाइस नहीं मिला।",
      noResultsSub: "आप ऊपर दिए गए 165Hz टूल का उपयोग किसी भी फोन के लिए सुरक्षित रूप से कर सकते हैं!"
    },
    faq: {
      badge: "अक्सर पूछे जाने वाले सवाल",
      title: "सवाल और जवाब",
      sub: "स्पीकर से पानी निकालने वाले साउंड के बारे में पूरी जानकारी।",
      items: [
        {
          q: "पानी निकालने वाला साउंड कैसे काम करता है?",
          a: "यह 165Hz का खास टोन बजाता है जो स्पीकर में कंपन पैदा करके हवा के दबाव से पानी बाहर निकालता है।"
        },
        {
          q: "क्या यह सच में काम करता है?",
          a: "हाँ, स्पीकर की जाली में फंसे पानी और नमी के लिए यह बहुत कारगर है।"
        },
        {
          q: "क्या इससे स्पीकर खराब हो सकता है?",
          a: "नहीं, यह फ्रीक्वेंसी मोबाइल स्पीकर के लिए पूरी तरह सुरक्षित है।"
        },
        {
          q: "मुझे यह कितनी बार चलाना चाहिए?",
          a: "फोन को नीचे की ओर झुकाकर 60 सेकंड के 2 से 3 चक्र चलाने की सलाह दी जाती है।"
        },
        {
          q: "क्या यह AirPods और स्मार्टवॉच में काम करता है?",
          a: "हाँ! इयरफ़ोन के लिए 850Hz मोड और स्मार्टवॉच के लिए 165Hz मोड का इस्तेमाल करें।"
        },
        {
          q: "क्या फोन को चावल में रखना चाहिए?",
          a: "बिल्कुल नहीं! चावल का पाउडर स्पीकर के छेदों को हमेशा के लिए बंद कर देता है।"
        },
        {
          q: "अगर आवाज अभी भी दबी आ रही है तो क्या करें?",
          a: "फोन को 2-4 घंटे के लिए हवादार जगह पर सीधा खड़ा करके सूखने दें।"
        },
        {
          q: "क्या यह सर्विस सेंटर की जगह ले सकता है?",
          a: "नहीं, यह बाहरी नमी हटाने की प्राथमिक मदद है, हार्डवेयर रिपेयर नहीं।"
        }
      ]
    }
  },
  ar: {
    nav: {
      airpods: "AirPods",
      toneGen: "مولد النغمات",
      dryingTime: "وقت التجفيف",
      soundTest: "اختبار الصوت",
      micTest: "اختبار الميكروفون",
      guides: "الدلائل",
      globalEditions: "الإصدارات العالمية:",
      pwaTitle: "إضافة إلى الشاشة الرئيسية",
      pwaSub: "طرد الماء بضغطة واحدة — جاهز دائماً",
      install: "تثبيت"
    },
    audioEjector: {
      waterTab: "💧 طرد الماء (165Hz)",
      dustTab: "💨 تنظيف الغبار (60Hz)",
      earbudsTab: "🎧 سماعات الأذن (850Hz)",
      stereoTab: "🔊 اختبار الستيريو",
      btnEject: "طرد الماء",
      btnStop: "إيقاف الصوت",
      btnCleaning: "جاري التنظيف...",
      subEject: "اضغط للتنظيف الآن",
      subStop: "اضغط للإلغاء",
      subCleaning: "إصدار الموجات الصوتية",
      volTip: "ارفع مستوى الصوت إلى 100% لأقصى قوة طرد",
      readyStatus: "[ جاهز: {freq}Hz ]",
      emittingStatus: "[ جاري الإصدار: نبض صوتي {freq}Hz ]",
      completeStatus: "[ اكتمل - اختبر الصوت الآن ]",
      cycleLabel: "دورة التنظيف",
      safeMembranes: "معاير وآمن لجميع أغشية السماعات",
      shareBtn: "مشاركة أداة الطوارئ",
      copied: "تم نسخ الرابط!"
    },
    howItWorks: {
      badge: "إسعافات أولية خطوة بخطوة",
      title: "كيفية إخراج الماء من سماعة هاتفك",
      sub: "اتبع هذه الخطوات الـ 4 لتصريف السوائل بأمان ومنع تلف المكونات الداخلية.",
      step1Title: "تجفيف السطح الخارجي",
      step1Desc: "امسح كل الرطوبة الخارجية بقطعة قماش ناعمة. انزع الحافظات التي تحبس الماء.",
      step1Link: "⏱️ حساب ساعات التجفيف الآمنة ←",
      step2Title: "توجيه السماعات إلى الأسفل",
      step2Desc: "ضع هاتفك رأسياً أو بزاوية 45 درجة مع توجيه شبكة السماعة لأسفل نحو منشفة ورقية.",
      step2Link: "🔌 دليل تجفيف منفذ الشحن ←",
      step3Title: "رفع الصوت إلى 100%",
      step3Desc: "ارفع صوت الوسائط إلى أقصى حد للسماح لغشاء السماعة بالاهتزاز بكامل طاقته.",
      step3Link: "🎧 لسماعات AirPods / البلوتوث: استخدم 850Hz ←",
      step4Title: "تشغيل النبض الصوتي لمدة 60 ثانية",
      step4Desc: "اضغط على زر التنظيف أعلاه. كرر العملية من مرتين إلى 3 مرات حتى يختفي الصوت المكتوم.",
      step4Link: "🔊 اختبار نقاء صوت السماعة ←",
      scienceTitle: "العلم وراء إزاحة الرطوبة بالموجات الصوتية منخفضة التردد",
      scienceP1: "تحتوي الهواتف على مكبرات صوت دقيقة محمية بشبكة دقيقة. يمنع التوتر السطحي قطرات الماء من الخروج بسهولة.",
      scienceP2: "تحجب هذه القطرات الصوت. يولد تردد 165Hz اهتزازات قوية تكسر التوتر السطحي وتدفع الماء للخارج.",
      scienceBoxTitle: "📐 كيف تساعد الموجات الصوتية المنخفضة",
      scienceBoxDesc: "النغمة المستمرة بتردد 165Hz تدفع غشاء السماعة للاهتزاز وصنع نبضات هواء تطرد السوائل.",
      cardWaterTitle: "💧 وضع الماء 165Hz",
      cardWaterFor: "للهواتف والساعات الذكية",
      cardWaterDesc: "مصمم لتوليد ضغط هوائي صوتي لطرد قطرات الماء العالقة.",
      cardDustTitle: "💨 وضع الغبار 60Hz",
      cardDustFor: "للغبار الجاف والشوائب",
      cardDustDesc: "اهتزاز منخفض لطرد وإزالة جزيئات الغبار العالقة.",
      cardBudsTitle: "🎧 وضع السماعات 850Hz",
      cardBudsFor: "لسماعات AirPods و Galaxy Buds",
      cardBudsDesc: "تردد صوتي مخصص للسماعات اللاسلكية الصغيرة بأمان.",
      disclaimer: "تنبيه: طرد الماء بالصوت هو إسعاف أولي للسوائل السطحية ولا يعوض الصيانة التقنية للأعطال الداخلية.",
      ratingTitle: "هل أصبح صوت السماعة واضحاً بعد التنظيف؟",
      ratingSub: "قيم النتيجة لمساعدتنا في تحسين الترددات.",
      ratingThanks: "شكراً لتقييمك! تم حفظ النتيجة.",
      warningsTitle: "تحذيرات هامة: إياك أن تفعل هذا أبداً",
      warnRiceTitle: "🚫 لا تضع الهاتف في الأرز",
      warnRiceDesc: "الأرز لا يمتص الرطوبة من الداخل وغبار النشا يسد فتحات السماعة للأبد.",
      warnHeatTitle: "🚫 لا تستخدم مجفف الشعر (الاستشوار)",
      warnHeatDesc: "الهواء الساخن يذيب مواد العزل المقاومة للماء ويدفع السوائل للداخل.",
      warnPokeTitle: "🚫 لا تدخل إبراً أو أعواد قطنية",
      warnPokeDesc: "الأدوات الحادة تثقب الغشاء الصوتي الحساس وتتلف السماعة.",
      warnPlugTitle: "🚫 لا توصل الهاتف بالشاحن",
      warnPlugDesc: "لا تشحن الهاتف أبداً أثناء وجود رطوبة لتجنب حدوث ماس كهربائي."
    },
    devices: {
      badge: "+100 ملف مخصص للأجهزة",
      title: "اختر جهازك من أجل",
      titleHighlight: "طرد صوتي معاير",
      sub: "ابحث عن هاتفك أو سماعتك للحصول على التردد المثالي ونصائح التجفيف المناسبة.",
      searchPlaceholder: "🔍 ابحث عن الموديل (مثل iPhone 16, Galaxy S24, Pixel, AirPods)...",
      filterAll: "الكل",
      filterEarbuds: "🎧 سماعات الأذن & AirPods",
      filterWatch: "الساعات",
      cleanDevice: "تنظيف",
      noResultsTitle: "لم يتم العثور على جهاز مطابق.",
      noResultsSub: "يمكنك استخدام الأداة العامة 165Hz في الأعلى بأمان لأي جهاز!"
    },
    faq: {
      badge: "الأسئلة الشائعة",
      title: "الأسئلة الأكثر تكراراً",
      sub: "كل ما تحتاج معرفته عن طرد الماء بالصوت وصيانة سماعات الهاتف.",
      items: [
        {
          q: "كيف يعمل صوت طرد الماء؟",
          a: "يولد نغمة بتردد 165Hz تهز غشاء السماعة وتصنع ضغط هواء يدفع قطرات الماء للخارج."
        },
        {
          q: "هل يعمل هذا الصوت حقاً؟",
          a: "نعم، فعال للغاية مع قطرات الماء المحاصرة في فتحات الشبك الخارجي."
        },
        {
          q: "هل يمكن أن يضر هذا الصوت بهاتفي؟",
          a: "لا، الترددات آمنة وضمن المستويات المصرح بها للأجهزة الإلكترونية."
        },
        {
          q: "كم مرة يجب تشغيل دورة التنظيف؟",
          a: "ننصح بتشغيل الدورة من مرتين إلى 3 مرات لمدة 60 ثانية مع توجيه الهاتف لأسفل."
        },
        {
          q: "هل يمكن استخدامه لسماعات AirPods وساعات Apple Watch؟",
          a: "نعم! استخدم وضع 850Hz للسماعات ووضع 165Hz للساعات الذكية."
        },
        {
          q: "هل أضع الهاتف في الأرز؟",
          a: "كلا! الشركات المصنعة تحذر من الأرز لأنه يسد المنافذ بغبار النشا."
        },
        {
          q: "ماذا أفعل إذا استمر الصوت مكتوماً؟",
          a: "اترك الهاتف رأسياً في غرفة جيدة التهوية لمدة 2-4 ساعات ليجف طبيعياً."
        },
        {
          q: "هل يغني هذا عن الذهاب لمركز الصيانة؟",
          a: "لا، هذا حل إسعافي أولي ولا يصلح الدوائر الكهربائية التالفة."
        }
      ]
    }
  },
  ja: {
    nav: {
      airpods: "AirPods",
      toneGen: "トーンジェネレーター",
      dryingTime: "乾燥時間",
      soundTest: "サウンドテスト",
      micTest: "マイクテスト",
      guides: "ガイド",
      globalEditions: "言語選択:",
      pwaTitle: "ホーム画面に追加",
      pwaSub: "ワンタップで排水 — いつでも即座に使用可能",
      install: "インストール"
    },
    audioEjector: {
      waterTab: "💧 水を抜く (165Hz)",
      dustTab: "💨 ホコリ除去 (60Hz)",
      earbudsTab: "🎧 イヤホン (850Hz)",
      stereoTab: "🔊 ステレオテスト",
      btnEject: "水を抜く",
      btnStop: "停止",
      btnCleaning: "クリーニング中...",
      subEject: "タップして開始",
      subStop: "クリックして停止",
      subCleaning: "音波を再生中",
      volTip: "最大の排出力を得るため音量を100%に上げてください",
      readyStatus: "[ 準備完了: {freq}Hz ]",
      emittingStatus: "[ 再生中: {freq}Hz 音響パルス ]",
      completeStatus: "[ 完了 - 音声をテストしてください ]",
      cycleLabel: "クリーニングサイクル",
      safeMembranes: "すべてのスピーカー振動板に安全です",
      shareBtn: "このツールを共有",
      copied: "リンクをコピーしました！"
    },
    howItWorks: {
      badge: "ステップ別 応急処置ガイド",
      title: "スマホのスピーカーから水を抜く方法",
      sub: "スピーカー内部から安全に水分を排出し腐食を防ぐための4つのステップ。",
      step1Title: "表面の水分を拭き取る",
      step1Desc: "乾いたマイクロファイバークロスで水分を拭き取ります。ケースは外してください。",
      step1Link: "⏱️ 安全な乾燥時間を計算 →",
      step2Title: "スピーカーを下向きにする",
      step2Desc: "スマホを垂直または45度に傾け、スピーカー部をペーパータオルの上に下向きで配置します。",
      step2Link: "🔌 充電ポートの水抜きガイド →",
      step3Title: "音量を100%に設定",
      step3Desc: "スピーカーの振動板を最大限に動かすため、メディア音量を最大にします。",
      step3Link: "🎧 AirPods / イヤホン用: 850Hzを使用 →",
      step4Title: "60秒間の音波パルスを再生",
      step4Desc: "上のボタンをタップし、音がクリアになるまで60秒サイクルを2〜3回繰り返します。",
      step4Link: "🔊 スピーカーの音質テストを実施 →",
      scienceTitle: "低周波音響による水分排出の仕組み",
      scienceP1: "スマホのスピーカーは微細なメッシュで保護されていますが、表面張力により水滴がメッシュに張り付きます。",
      scienceP2: "この膜が音を遮断しこもった音になります。165Hzの特殊音波が強い空気圧を生み出し水滴を外へ押し出します。",
      scienceBoxTitle: "📐 低周波サウンドの効果",
      scienceBoxDesc: "165Hzの持続音によりスピーカーコーンが高速振動し、空気圧の波で水分を強制排出します。",
      cardWaterTitle: "💧 165Hz 排水モード",
      cardWaterFor: "対象: スマホ＆スマートウォッチ",
      cardWaterDesc: "音圧と気流で張り付いた水滴を効率的に押し出します。",
      cardDustTitle: "💨 60Hz ホコリ除去モード",
      cardDustFor: "対象: 乾いたホコリ＆ゴミ",
      cardDustDesc: "重低音の振動でスピーカー内の微細なゴミをふるい落とします。",
      cardBudsTitle: "🎧 850Hz イヤホンモード",
      cardBudsFor: "対象: AirPods＆Galaxy Buds",
      cardBudsDesc: "小型イヤホンの繊細なドライバーに最適化された周波数。",
      disclaimer: "免責事項: 本ツールは表面水分の排出を支援する応急処置用です。内部基板の故障時は修理店へご相談ください。",
      ratingTitle: "音のこもりは解消されましたか？",
      ratingSub: "今後の周波数調整のため結果をご評価ください。",
      ratingThanks: "ご評価ありがとうございます！",
      warningsTitle: "重要な警告: やってはいけないこと",
      warnRiceTitle: "🚫 米の中に入れない",
      warnRiceDesc: "米は内部の水分を吸いません。米粉がスピーカー穴に入り固まると永久に音が出なくなります。",
      warnHeatTitle: "🚫 ドライヤーの温風を使わない",
      warnHeatDesc: "熱で防水パッキンが溶け、水分が基板の奥深くまで侵入します。",
      warnPokeTitle: "🚫 針や綿棒を差し込まない",
      warnPokeDesc: "先端がメッシュを破り、内部コイルを破損させます。",
      warnPlugTitle: "🚫 充電ケーブルを挿さない",
      warnPlugDesc: "ショートを防ぐため、水分が残っている間は絶対に充電しないでください。"
    },
    devices: {
      badge: "100以上のデバイス別プロファイル",
      title: "お使いの機種を選択して",
      titleHighlight: "最適化された排水を実行",
      sub: "お使いのスマホやイヤホンに最適な周波数と排水方法を確認できます。",
      searchPlaceholder: "🔍 機種名を検索 (例: iPhone 16, Galaxy S24, Pixel, AirPods)...",
      filterAll: "すべて",
      filterEarbuds: "🎧 イヤホン & AirPods",
      filterWatch: "スマートウォッチ",
      cleanDevice: "クリーニング",
      noResultsTitle: "該当するデバイスが見つかりません。",
      noResultsSub: "上部にある汎用の165Hz排水ツールはどの端末でも安全にご利用いただけます！"
    },
    faq: {
      badge: "よくある質問",
      title: "FAQ",
      sub: "スピーカーの水抜きとメンテナンスに関するよくあるご質問。",
      items: [
        {
          q: "水抜き音はどのように機能しますか？",
          a: "165Hzの専用周波数を再生することでスピーカーの膜を高速振動させ、空気圧で水を押し出します。"
        },
        {
          q: "本当に効果がありますか？",
          a: "はい、スピーカーのメッシュに詰まった水滴の排出に非常に高い効果があります。"
        },
        {
          q: "スピーカーを傷める心配はありませんか？",
          a: "一般的な音響基準内の安全な周波数を使用しているため、破損の心配はありません。"
        },
        {
          q: "何回再生すればよいですか？",
          a: "端末を下向きにした状態で、60秒の再生を2〜3回繰り返すことをおすすめします。"
        },
        {
          q: "AirPodsやApple Watchでも使えますか？",
          a: "はい！イヤホンには「850Hzモード」、Apple Watchには「165Hzモード」をお使いください。"
        },
        {
          q: "お米に入れて乾燥させるのは有効ですか？",
          a: "推奨されません。米粉がスピーカー穴に入り込んで固まり、目詰まりの原因になります。"
        },
        {
          q: "音がまだこもっている場合は？",
          a: "風通しの良い場所でスマホを立てた状態で2〜4時間ほど自然乾燥させてください。"
        },
        {
          q: "修理の代わりになりますか？",
          a: "いいえ、本ツールは水滴排出の応急処置です。内部基板の故障は修理店でご確認ください。"
        }
      ]
    }
  }
};

export function getTranslation(langCode?: string): TranslationSchema {
  if (!langCode) return translations.en;
  return translations[langCode] || translations.en;
}
