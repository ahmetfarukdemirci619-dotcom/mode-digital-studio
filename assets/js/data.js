/* Mode Digital Studio — site content (EN / TR) */
(function () {
  const IMG = "assets/img/";
  const VID = "assets/video/";

  const ui = {
    navWork: { en: "Work", tr: "İşler" },
    navVideos: { en: "Videos", tr: "Videolar" },
    navDocuments: { en: "Documents", tr: "Belgeler" },
    navAbout: { en: "About", tr: "Hakkımızda" },
    navContact: { en: "Contact", tr: "İletişim" },
    skip: { en: "Skip to content", tr: "İçeriğe geç" },
    langLabel: { en: "Language", tr: "Dil" },
    startProject: { en: "Start a project", tr: "Proje başlat" },
    startProjectWa: { en: "Start a project on WhatsApp", tr: "WhatsApp'tan proje başlat" },
    openMenu: { en: "Open menu", tr: "Menüyü aç" },
    closeMenu: { en: "Close menu", tr: "Menüyü kapat" },
    mainNav: { en: "Main", tr: "Ana menü" },
    mobileNav: { en: "Mobile", tr: "Mobil menü" },
    backToTop: { en: "Back to top", tr: "Başa dön" },
    brandAria: { en: "Mode Digital Studio, back to top", tr: "Mode Digital Studio, başa dön" },

    heroEyebrow: { en: "MODE ACADEMY · DIGITAL STUDIO", tr: "MODE ACADEMY · DİJİTAL STÜDYO" },
    heroLine1: { en: "WE CREATE.", tr: "TASARLARIZ." },
    heroLine2: { en: "WE BUILD.", tr: "GELİŞTİRİRİZ." },
    heroLine3: { en: "WE ANIMATE.", tr: "CANLANDIRIRIZ." },
    heroSub: {
      en: "Transforming ideas into powerful digital experiences. Websites, software, games and animation from the studio of Mode Academy.",
      tr: "Fikirleri güçlü dijital deneyimlere dönüştürüyoruz. Mode Academy'nin stüdyosundan web siteleri, yazılım, oyun ve animasyon."
    },
    seeWork: { en: "See the work", tr: "İşleri gör" },
    liveNow: { en: "Live now", tr: "Şu an yayında" },
    scrollHint: { en: "Scroll down to see our work", tr: "Aşağı kaydırın, işlerimizi görün" },

    workTitle: { en: "Websites we have put live.", tr: "Yayına aldığımız web siteleri." },
    workDesc: {
      en: "Sites built by the studio and online today. Open one to read how it works, or visit it.",
      tr: "Stüdyonun yaptığı ve bugün yayında olan siteler. Birini açıp nasıl çalıştığını okuyun ya da siteyi ziyaret edin."
    },
    conceptTitle: { en: "Concept sites for local businesses.", tr: "Yerel işletmeler için konsept siteler." },
    conceptDesc: {
      en: "Samples the studio built to show what an interactive site can do for a shop. Open one and try it.",
      tr: "Etkileşimli bir sitenin bir dükkân için neler yapabileceğini göstermek için stüdyonun hazırladığı örnekler. Birini açıp deneyin."
    },
    live: { en: "Live", tr: "Yayında" },
    concept: { en: "Concept", tr: "Konsept" },
    conceptSite: { en: "Concept site", tr: "Konsept site" },
    webDev: { en: "Web Development", tr: "Web Geliştirme" },
    view: { en: "View", tr: "Görüntüle" },
    play: { en: "Play", tr: "Oynat" },
    viewProject: { en: "View", tr: "Görüntüle" },
    projectDetails: { en: "Project details", tr: "Proje ayrıntıları" },
    insideProject: { en: "Inside the project", tr: "Projede neler var" },
    address: { en: "Address", tr: "Adres" },
    visitLive: { en: "Visit live website", tr: "Canlı siteyi ziyaret et" },
    openConcept: { en: "Open the concept site", tr: "Konsept siteyi aç" },
    close: { en: "Close", tr: "Kapat" },

    videosTitle: { en: "Videos of our games, VR and motion work.", tr: "Oyunlarımızın, VR ve hareketli grafik işlerimizin videoları." },
    videosDesc: {
      en: "Games, virtual reality, camps and motion graphics. Open any card to watch it full screen.",
      tr: "Oyunlar, sanal gerçeklik, kamplar ve hareketli grafikler. İzlemek için herhangi bir kartı tam ekran açın."
    },
    filterVideos: { en: "Filter videos", tr: "Videoları filtrele" },
    all: { en: "All", tr: "Tümü" },
    showAll: { en: "Show all {n} videos", tr: "{n} videonun tümünü göster" },
    showFewer: { en: "Show fewer videos", tr: "Daha az video göster" },
    openInDrive: { en: "Open in Google Drive", tr: "Google Drive'da aç" },

    docsTitle: { en: "Presentations and project documents.", tr: "Sunumlar ve proje belgeleri." },
    docsDesc: {
      en: "Leaf through the Mode Academy brochure here, open it full screen, or download the PDF.",
      tr: "Mode Academy tanıtım kitapçığını burada sayfa sayfa çevirin, tam ekran açın ya da PDF olarak indirin."
    },
    readFullScreen: { en: "Read full screen", tr: "Tam ekran oku" },
    downloadPdf: { en: "Download PDF", tr: "PDF indir" },
    back: { en: "Back", tr: "Geri" },
    next: { en: "Next", tr: "İleri" },
    previousPage: { en: "Previous page", tr: "Önceki sayfa" },
    nextPage: { en: "Next page", tr: "Sonraki sayfa" },
    cover: { en: "Cover", tr: "Kapak" },
    page: { en: "Page", tr: "Sayfa" },

    aboutTitle1: { en: "IDEAS INTO", tr: "FİKİRLERDEN" },
    aboutTitle2: { en: "DIGITAL REALITY.", tr: "DİJİTAL GERÇEKLİĞE." },
    aboutP1Before: { en: "Mode Digital Studio is the official digital production studio of ", tr: "Mode Digital Studio, " },
    aboutP1After: {
      en: ". We design and build websites, software, games, animation and the creative work around them.",
      tr: "'nin resmi dijital üretim stüdyosudur. Web siteleri, yazılım, oyun, animasyon ve bunların etrafındaki yaratıcı işleri tasarlayıp geliştiriyoruz."
    },
    aboutP2: {
      en: "The team grew up inside the academy, next to students who ship their own games, apps and films.",
      tr: "Ekip, kendi oyunlarını, uygulamalarını ve filmlerini yayına çıkaran öğrencilerle birlikte akademinin içinde büyüdü."
    },
    cities: { en: "İstanbul and Balıkesir", tr: "İstanbul ve Balıkesir" },
    whatWeMake: { en: "What we make", tr: "Neler yapıyoruz" },

    contactBubble: { en: "Her zaman bekleriz.", tr: "Her zaman bekleriz." },
    contactTitle: { en: "You're always welcome.", tr: "Kapımız her zaman açık." },
    contactDesc: {
      en: "Tell us what you want to build. We reply on WhatsApp, weekdays between 10:00 and 20:00.",
      tr: "Ne yapmak istediğinizi anlatın. Hafta içi 10:00 ile 20:00 arasında WhatsApp'tan yanıt veriyoruz."
    },
    tagline: { en: "Beyond Ideas. Into Digital Reality.", tr: "Fikirlerin ötesinde. Dijital gerçekliğe." },
    partOf: { en: "Part of ", tr: "" },
    partOfAfter: { en: ".", tr: " bünyesindedir." },
    footerNav: { en: "Footer", tr: "Alt menü" },
    rights: { en: "Mode Digital Studio", tr: "Mode Digital Studio" }
  };

  const services = [
    {
      title: { en: "Web design", tr: "Web tasarım" },
      text: { en: "Fast, readable sites that show every visitor the next step.", tr: "Her ziyaretçiye bir sonraki adımı gösteren hızlı, okunaklı siteler." },
      tools: ["Figma", "HTML", "JavaScript"]
    },
    {
      title: { en: "Custom software", tr: "Özel yazılım" },
      text: { en: "Panels, apps and internal tools written for the way you work.", tr: "Çalışma şeklinize göre yazılmış paneller, uygulamalar ve iç araçlar." },
      tools: ["Python", "JavaScript", "Laravel"]
    },
    {
      title: { en: "Game development", tr: "Oyun geliştirme" },
      text: { en: "From small browser games to desktop and mobile games in Unity.", tr: "Küçük tarayıcı oyunlarından Unity ile masaüstü ve mobil oyunlara." },
      tools: ["Unity", "C#", "Godot", "HTML5"]
    },
    {
      title: { en: "3D and animation", tr: "3D ve animasyon" },
      text: { en: "Product visuals, space tours and short films.", tr: "Ürün görselleri, uzay turları ve kısa filmler." },
      tools: ["Blender", "Unreal Engine", "three.js"]
    },
    {
      title: { en: "AI and automation", tr: "Yapay zekâ ve otomasyon" },
      text: { en: "Flows that take repeated work off your team.", tr: "Ekibinizin üzerinden tekrar eden işleri alan akışlar." },
      tools: ["n8n", "Python"]
    },
    {
      title: { en: "Brand identity", tr: "Marka kimliği" },
      text: { en: "Name, logo, colour and the social templates that carry them.", tr: "İsim, logo, renk ve bunları taşıyan sosyal medya şablonları." },
      tools: ["Figma", "Blender"]
    }
  ];

  const projects = [
    {
      slug: "lorenzo-lottici",
      name: "Lorenzo Lottici",
      domain: "lorenzolottici.it",
      category: "live",
      size: "lg",
      cover: IMG + "work-lorenzo.webp",
      logo: IMG + "logo-lorenzo.svg",
      logoDark: true,
      liveUrl: "https://lorenzolottici.it/en",
      summary: {
        en: "A dark, sound-led 3D world for a process consultant. Visitors choose to enter with or without sound, then move through a scene that goes from chaos to order.",
        tr: "Bir süreç danışmanı için karanlık, sesle ilerleyen bir 3D dünya. Ziyaretçi sesli ya da sessiz girmeyi seçer, sonra kaostan düzene giden bir sahnede ilerler."
      },
      highlights: [
        { en: "3D scene", tr: "3D sahne" },
        { en: "Sound design", tr: "Ses tasarımı" },
        { en: "Italian and English", tr: "İtalyanca ve İngilizce" }
      ]
    },
    {
      slug: "afm-coding",
      name: "AFM Coding",
      domain: "afmcoding.com",
      category: "live",
      size: "lg",
      cover: IMG + "work-afmcoding.webp",
      logo: IMG + "logo-afm.svg",
      liveUrl: "https://afmcoding.com/",
      summary: {
        en: "A developer's site that follows the founder's road from Somalia to Turkey on a map. Visitors describe what they want to build and start a project on the spot.",
        tr: "Kurucusunun Somali'den Türkiye'ye uzanan yolunu harita üzerinde anlatan bir yazılımcı sitesi. Ziyaretçi ne yaptırmak istediğini yazar ve projeyi hemen başlatır."
      },
      highlights: [
        { en: "Interactive map", tr: "Etkileşimli harita" },
        { en: "Three languages", tr: "Üç dil" },
        { en: "Project form", tr: "Proje formu" }
      ]
    },
    {
      slug: "proje-ussu",
      name: "Proje Üssü",
      domain: "modeacademy.tr",
      category: "live",
      size: "lg",
      cover: IMG + "work-proje-ussu.webp",
      logo: IMG + "logo-proje-ussu.png",
      liveUrl: "https://modeacademy.tr/proje-ussu",
      summary: {
        en: "Where Mode Academy students prepare their TEKNOFEST and TÜBİTAK projects: a 20-module path, a team board and mentor sessions in one place.",
        tr: "Mode Academy öğrencilerinin TEKNOFEST ve TÜBİTAK projelerine hazırlandığı yer: 20 modüllük yol, takım panosu ve mentor görüşmeleri bir arada."
      },
      highlights: [
        { en: "Learning platform", tr: "Öğrenme platformu" },
        { en: "Team board", tr: "Takım panosu" },
        { en: "Mentor sessions", tr: "Mentor görüşmeleri" }
      ]
    },
    {
      slug: "hydro-parfum",
      name: "Hydro Parfüm",
      domain: "hydro567.github.io",
      category: "live",
      size: "lg",
      cover: IMG + "work-hydro-parfum.webp",
      liveUrl: "https://hydro567.github.io/Hydro-parf-m-evi/",
      summary: {
        en: "A 3D product site for a niche perfume house inspired by the sea. Visitors pick one of four scents, follow its top, heart and base notes over the hours on skin, and add the bottle to the cart.",
        tr: "Denizden ilham alan niş bir parfüm evi için 3D ürün sitesi. Ziyaretçi dört kokudan birini seçer, üst, orta ve alt notaların tende saatler içindeki değişimini izler ve şişeyi sepete ekler."
      },
      highlights: [
        { en: "3D bottle", tr: "3D şişe" },
        { en: "Four scents", tr: "Dört koku" },
        { en: "Notes timeline", tr: "Nota zaman çizelgesi" }
      ]
    },
    {
      slug: "hydro-pizza",
      name: "Hydro",
      domain: "hydro567.github.io",
      category: "live",
      size: "sm",
      cover: IMG + "work-hydro-pizza.webp",
      liveUrl: "https://hydro567.github.io/hydro-pizza/",
      summary: {
        en: "A food-ordering site where visitors choose pizza, burger or wrap and build it themselves: toppings on the pizza, layers in the burger, the filling in the wrap.",
        tr: "Ziyaretçinin pizza, burger ya da dürüm seçip kendisinin hazırladığı bir sipariş sitesi: pizzaya malzeme, burgere kat, dürüme iç."
      },
      highlights: [
        { en: "3D packaging", tr: "3D paketleme" },
        { en: "Build your own order", tr: "Kendi siparişini hazırla" },
        { en: "Three menus", tr: "Üç menü" }
      ]
    },
    {
      slug: "roneli",
      name: "Roneli",
      domain: "roneli.vercel.app",
      category: "live",
      size: "sm",
      cover: IMG + "work-roneli.webp",
      liveUrl: "https://roneli.vercel.app/",
      summary: {
        en: "A site for a made-to-measure tailor. As visitors scroll, a suit is built piece by piece on a figure in the dark; the visit ends with the collection, common questions and a fitting appointment form.",
        tr: "Ölçüye özel çalışan bir terzi için site. Ziyaretçi kaydırdıkça karanlıkta bir figürün üzerinde takım parça parça oluşur; ziyaret koleksiyon, sık sorulan sorular ve prova randevu formuyla biter."
      },
      highlights: [
        { en: "Scroll-built suit", tr: "Kaydırdıkça oluşan takım" },
        { en: "Collection", tr: "Koleksiyon" },
        { en: "Fitting appointment", tr: "Prova randevusu" }
      ]
    },
    {
      slug: "mashad-arabic",
      name: "Mashad Arabic",
      domain: "mashad-arabic.github.io",
      category: "live",
      size: "sm",
      cover: IMG + "work-mashad-arabic.webp",
      liveUrl: "https://mashad-arabic.github.io/MashadArabic/",
      summary: {
        en: "An Arabic learning app for Turkish speakers. Learners watch short scenes from real conversations, flip word cards, race to match words with their meanings and learn the 28 letters, working toward a daily goal.",
        tr: "Türkçe konuşanlar için Arapça öğrenme uygulaması. Öğrenci gerçek konuşmalardan kısa sahneler izler, kelime kartlarını çevirir, kelimeleri anlamlarıyla yarışarak eşleştirir ve 28 harfi öğrenir; her gün bir hedefe doğru ilerler."
      },
      highlights: [
        { en: "Listening scenes", tr: "Dinleme sahneleri" },
        { en: "Word cards", tr: "Kelime kartları" },
        { en: "Alphabet", tr: "Alfabe" }
      ]
    }
  ];

  const concepts = [
    {
      slug: "concept-barbershop",
      name: "Ustura Berber Kulübü",
      domain: "Concept site",
      category: "concept",
      size: "lg",
      cover: IMG + "work-barbershop.webp",
      demoUrl: "https://modeacademy.com.tr/demos/barbershop/index.html",
      summary: {
        en: "A cinematic barbershop site: crossing ticker tapes, a live open-or-closed clock, a price list you stamp, a barber deck, a photo wall and a four-step booking.",
        tr: "Sinematik bir berber sitesi: çapraz kayan şeritler, açık mı kapalı mı gösteren canlı saat, damgalanan fiyat listesi, berber kartları, fotoğraf duvarı ve dört adımlı randevu."
      },
      highlights: [
        { en: "Stamped price list", tr: "Damgalı fiyat listesi" },
        { en: "Barber deck", tr: "Berber kartları" },
        { en: "Booking steps", tr: "Randevu adımları" }
      ]
    },
    {
      slug: "concept-croissant",
      name: "Katman",
      domain: "Concept site",
      category: "concept",
      size: "lg",
      cover: IMG + "work-croissant.webp",
      demoUrl: "https://modeacademy.com.tr/demos/croissant/index.html",
      summary: {
        en: "A bakery site told by one croissant. As visitors scroll it opens, takes two scoops of ice cream and hot chocolate, closes, meets the knife and breaks in half on the plate.",
        tr: "Tek bir kruvasanla anlatılan bir fırın sitesi. Ziyaretçi kaydırdıkça kruvasan açılır, iki top dondurma ve sıcak çikolata alır, kapanır, bıçakla buluşur ve tabakta ikiye ayrılır."
      },
      highlights: [
        { en: "Scroll-driven story", tr: "Kaydırmayla ilerleyen hikâye" },
        { en: "Six scenes", tr: "Altı sahne" },
        { en: "Menu and order", tr: "Menü ve sipariş" }
      ]
    }
  ];

  const chapters = [
    { id: "games", label: { en: "Games", tr: "Oyunlar" } },
    { id: "vr", label: { en: "Virtual reality", tr: "Sanal gerçeklik" } },
    { id: "camps", label: { en: "Camps and game jams", tr: "Kamplar ve game jam" } },
    { id: "motion", label: { en: "Motion and film", tr: "Hareketli grafik ve film" } }
  ];

  const videos = [
    { chapter: "games", title: { en: "Dedemin İcadları", tr: "Dedemin İcadları" }, drive: "109_K4L94N5VOh5MvbXZHLYvZc30X4090", poster: VID + "v-dedemin.webp" },
    { chapter: "games", title: { en: "İcad ve Keşifler", tr: "İcad ve Keşifler" }, note: { en: "Demo", tr: "Demo" }, drive: "1I4crsr_Gm-WJI-Y6H28mW9ixAUxc4dvO", poster: VID + "v-icad.webp" },
    { chapter: "games", title: { en: "Drawn Realms: Pages of the Lost", tr: "Drawn Realms: Pages of the Lost" }, drive: "19vlfrbIeQ50j9U0C7Dpdn8dWrNT5FNe3", poster: VID + "v-drawn-realms.webp" },
    { chapter: "games", title: { en: "Kaşif Elifba: Gerçek Hazinenin Peşinde", tr: "Kaşif Elifba: Gerçek Hazinenin Peşinde" }, note: { en: "Values education", tr: "Değerler eğitimi" }, drive: "1i16lAz8PNJyAjQzZi0fr2ox3290h7Fs4", poster: null },
    { chapter: "games", title: { en: "Mektep Elifba", tr: "Mektep Elifba" }, drive: "1MuVMSdTlp-ASbzXH6e08ZQkpuM0bZBLR", poster: VID + "v-mektep.webp" },
    { chapter: "games", title: { en: "Sıfır Atık", tr: "Sıfır Atık" }, drive: "1VDmbaEX5ei5huIpWTyEyFMDo9Tg1B_j7", poster: VID + "v-sifir-atik.webp" },
    { chapter: "games", title: { en: "AFAD", tr: "AFAD" }, note: { en: "Ending", tr: "Final" }, drive: "1V8qqy4HNBncRb_0FlmJaIpSd0odua0nn", poster: VID + "v-afad.webp" },
    { chapter: "games", title: { en: "Çanta: Saklanma", tr: "Çanta: Saklanma" }, note: { en: "PC", tr: "PC" }, drive: "1CobwK-rXBqTdlOzJc5Qytkm7G8PLyOSu", poster: VID + "v-canta.webp" },
    { chapter: "games", title: { en: "Sınır Ötesi Afrin", tr: "Sınır Ötesi Afrin" }, drive: "1sMrFx4QovT46Sd0sn5zanhsCCExmHXoR", poster: null },
    { chapter: "games", title: { en: "Voyager of the Universe", tr: "Voyager of the Universe" }, drive: "1llgYUOiLejWbgPFxbxnyVCUvAukcWvzN", poster: null },
    { chapter: "vr", title: { en: "Acil Durum Çantası Hazırlama Oyunu", tr: "Acil Durum Çantası Hazırlama Oyunu" }, note: { en: "VR", tr: "VR" }, drive: "1Mhwbje0GAyDI2CqHrAoXeJII-ltZx0X8", poster: VID + "v-acil-hazirlama.webp" },
    { chapter: "vr", title: { en: "Acil Durum Çantası", tr: "Acil Durum Çantası" }, drive: "1zOCcHI5VRMipE8Voc0r6j7Fk8DcAcJes", poster: null },
    { chapter: "vr", title: { en: "Dedem", tr: "Dedem" }, note: { en: "VR", tr: "VR" }, drive: "1RhZ_kkOiWTnlVoVMuiWcyb7swZUpxa57", poster: VID + "v-dedem-vr.webp" },
    { chapter: "vr", title: { en: "Dedem", tr: "Dedem" }, note: { en: "Cinema trailer", tr: "Sinema fragmanı" }, drive: "1dkcT1Nn6_UpdqlFN1X_ZkokpQfpyS7z9", poster: VID + "v-dedem-trailer.webp" },
    { chapter: "vr", title: { en: "Geri Dönüşüm", tr: "Geri Dönüşüm" }, drive: "1qLRst_dUMIMVFIk5r8IwooKkbMUFv2dQ", poster: null },
    { chapter: "vr", title: { en: "Gerçeği Çiz, Umudu Anlat", tr: "Gerçeği Çiz, Umudu Anlat" }, drive: "1aZHsOgyNAjlSOG7zxBgDrxJnnDYtZx6g", poster: null },
    { chapter: "vr", title: { en: "El Usturlabı", tr: "El Usturlabı" }, note: { en: "Peykhane", tr: "Peykhane" }, drive: "1U7JW6lYcWfpWuOM6lrXk1BFIHoxmt_eS", poster: VID + "v-el-usturlabi.webp" },
    { chapter: "camps", title: { en: "Mode Academy Bilişim Kampı İstanbul", tr: "Mode Academy Bilişim Kampı İstanbul" }, drive: "1zU2VlcMu_uNi5UQOyNEJ-D5AYUVIzhDj", poster: VID + "v-kamp-istanbul.webp" },
    { chapter: "camps", title: { en: "Peykhane 5. Kış Oyun Geliştirme Kampı", tr: "Peykhane 5. Kış Oyun Geliştirme Kampı" }, note: { en: "Game presentations", tr: "Oyun sunumları" }, drive: "1pakEhkhD65rnHlFofUAJ_9WwV5d8O4fg", poster: VID + "v-peykhane-kis.webp" },
    { chapter: "camps", title: { en: "Peykhane: Bu Yaz Oyun Yaz", tr: "Peykhane: Bu Yaz Oyun Yaz" }, note: { en: "100. Yılda Milli Oyun Hamlesi", tr: "100. Yılda Milli Oyun Hamlesi" }, drive: "1759dJEAH_f5AHEejTR7OVR1kqYEWRhH7", poster: VID + "v-peykhane-yaz.webp" },
    { chapter: "camps", title: { en: "Find Your Son", tr: "Find Your Son" }, note: { en: "Nice Games, 5th game camp", tr: "Nice Games, 5. oyun kampı" }, drive: "1nl2w_LhTJh0hc1MhZaZOVWUtODd94RNf", poster: VID + "v-find-your-son.webp" },
    { chapter: "camps", title: { en: "Samsonit", tr: "Samsonit" }, note: { en: "SteamTRUE, 5th game camp", tr: "SteamTRUE, 5. oyun kampı" }, drive: "1yQAycjt3J2TaufD8QxHitCrV3xxoS9Mi", poster: VID + "v-samsonit.webp" },
    { chapter: "camps", title: { en: "Zombie Carnage", tr: "Zombie Carnage" }, note: { en: "NoName, 5th game camp", tr: "NoName, 5. oyun kampı" }, drive: "1UVWW-9v57xCbwWFU0QvuPfjSXsp8fVCN", poster: VID + "v-zombie-carnage.webp" },
    { chapter: "motion", title: { en: "Güvenli", tr: "Güvenli" }, note: { en: "BTK", tr: "BTK" }, drive: "1WYpr6yXwR7gbBDTwAlFXV0CO3WraHS0P", poster: VID + "v-guvenli.webp" },
    { chapter: "motion", title: { en: "Untitled cinematic", tr: "İsimsiz sinematik" }, drive: "1YjE8lPxEssRCyVfR4pkDJmd4fUgSR1n1", poster: VID + "v-untitled-cinematic.webp" },
    { chapter: "motion", title: { en: "Route story", tr: "Rota hikâyesi" }, note: { en: "AFM Coding", tr: "AFM Coding" }, src: VID + "route-afmcoding.mp4", poster: VID + "route-afmcoding.webp", shape: "portrait" },
    { chapter: "motion", title: { en: "Route story", tr: "Rota hikâyesi" }, note: { en: "İstanbul cut", tr: "İstanbul kurgusu" }, src: VID + "route-ahmed.mp4", poster: VID + "route-ahmed.webp", shape: "portrait" }
  ];

  const brochure = {
    title: "Mode Academy Tanıtım Kitapçığı 2026–2027",
    pages: Array.from({ length: 20 }, (_, i) => IMG + "brochure-" + String(i + 1).padStart(2, "0") + ".webp"),
    file: "https://modeacademy.com.tr/docs/mode-academy-tanitim-kitapcigi.pdf",
    fileSize: "28 MB",
    aspect: 1159 / 1638
  };

  const links = {
    whatsapp: "https://wa.me/905069712902",
    parent: "https://modeacademy.tr",
    parentName: "Mode Academy"
  };

  window.MDS = { ui, services, projects, concepts, chapters, videos, brochure, links };
})();
