/*
  Sitenin tüm içeriği bu dosyada. Yeni bilgi eklemek için sadece burayı düzenle.
  Her metin { tr: "...", en: "..." } şeklinde iki dilli yazılır.
  All site content lives here. Every text is bilingual: { tr: "...", en: "..." }.
*/
const SITE = {

  /* ---------- Kişisel / iletişim (herkese açık) ---------- */
  profile: {
    name: "Bahadır Han Gerez",
    careerStart: 2008,                 // "yıl sahada" sayacı bu yıldan hesaplanır
    email: "",                         // bilerek boş: e-posta yalnızca CV'de yer alıyor (boşsa e-posta düğmesi gizlenir)
    photo: "assets/photo.jpg",         // fotoğraf yoksa "BHG" baş harfleri görünür
    location: { tr: "Türkiye", en: "Türkiye" },
    cv: { tr: "assets/cv/Bahadir_Han_Gerez_CV_TR.pdf", en: "assets/cv/Bahadir_Han_Gerez_CV_EN.pdf" },
    // Yeni bir bağlantı eklemek için bu listeye bir satır ekle (icon: linkedin | mail | web | github | phone)
    links: [
      { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/bahadirhan/" }
    ]
  },

  /* ---------- Arayüz metinleri ---------- */
  ui: {
    tr: {
      "nav.about": "Hakkımda", "nav.now": "Şu an", "nav.map": "Harita", "nav.projects": "Projeler",
      "nav.skills": "Uzmanlık", "nav.experience": "Deneyim", "nav.contact": "İletişim",
      "nav.ship": "SPS", "nav.logos": "Şirketler", "nav.heater": "Fired Heater", "nav.steps": "Adım Adım", "nav.travel": "Seyahatler",
      "trv.label": "Seyahatler", "trv.title": "Gittiğim yerler", "trv.lead": "İş, saha ziyareti, fuar ya da gezi için gittiğim ülkeler ve şehirler.",
      "trv.s.countries": "ülke", "trv.s.continents": "kıta", "trv.s.places": "şehir ve yer", "trv.s.far": "en uzak nokta",
      "trv.c.label": "Ülkeler", "trv.c.title": "Ülke ülke", "trv.t.label": "Yıllara göre", "trv.t.title": "Nerede, ne zaman",
      "trv.all": "Tümü", "trv.photos": "fotoğraf", "trv.k.work": "İş", "trv.k.visit": "Saha ziyareti", "trv.k.fair": "Fuar", "trv.k.trip": "Gezi",
      "trv.ct.eu": "Avrupa", "trv.ct.as": "Asya", "trv.ct.af": "Afrika", "trv.ct.sa": "Güney Amerika", "trv.ct.na": "Kuzey Amerika", "trv.ct.oc": "Okyanusya",
      "steps.label": "Adım adım", "steps.title": "Sahada iş nasıl ilerler", "steps.sub": "İki örnek: bir sondaj gemisinin 5 yıllık bakımı (SPS) ve bir fired heater'ın montajı. Sayfayı kaydırdıkça adımlar ilerler.",
      "hero.eyebrow": "Makine Mühendisi · {{Offshore · Construction}}",
      "hero.hello": "Merhaba, ben",
      "hero.role": "Bakım Operasyonları Müdürü",
      "hero.lead": "Offshore sondaj gemilerinin bakım operasyonlarını yönetiyorum. Öncesinde rafineri ve proses tesislerinde, özellikle fired heater ve reformerlerde mekanik montaj ve planlı duruş projeleri yönettim. 2008'den beri sahadayım; Türkiye, Orta Doğu, Afrika ve Asya'da 9 ülkede çalıştım.",
      "hero.seeProjects": "Projeleri gör", "hero.cv": "CV indir", "hero.contact": "İletişim",
      "tb.location": "KONUM", "tb.field": "SAHADA", "tb.focus": "UZMANLIK", "tb.focusVal": "Fired heaters · Reformers",
      "tb.since": "2008'den beri",
      "about.label": "Hakkımda", "about.title": "Sahada planlar, sahada teslim ederim.",
      "now.label": "Şu an", "now.more": "5 yıllık SPS'i adım adım izle →", "now.title": "Bugünlerde ne yapıyorum?", "now.since": "Başlangıç",
      "now.company": "Şirket", "now.role": "Görevim", "now.prev": "Önceki görevim", "now.place": "Yer", "now.focus": "Sorumluluklarım",
      "map.label": "Harita", "map.title": "Nerelerde çalıştım",
      "map.sub": "Noktanın büyüklüğü orada geçirdiğim süreyi gösterir. Ayrıntılar için bir noktaya ya da listedeki bir yere tıkla.",
      "map.street": "Harita", "map.sat": "Uydu", "map.approx": "yaklaşık konum", "map.visit": "saha ziyareti", "map.fair": "fuar",
      "p.summary": "Deneyim özeti", "p.location": "Konum", "p.challenges": "Zorluklar ve çözümler", "p.gallery": "Fotoğraf ve medya",
      "p.challenge": "Zorluk", "p.solution": "Çözüm", "p.case": "vaka", "p.cases": "vaka",
      "case.situation": "Durum", "case.action": "Ne yaptık", "case.outcome": "Sonuç", "p.duration": "Süre",
      "dur.y": "yıl", "dur.ys": "yıl", "dur.m": "ay", "dur.ms": "ay",
      "projects.label": "Projeler", "projects.title": "Çalıştığım projeler",
      "projects.sub": "Ayrıntılar için bir karta tıkla. Uzmanlık bölümündeki işaretli konulara tıklayarak da projeleri filtreleyebilirsin.",
      "projects.all": "Tümü", "projects.details": "Ayrıntılar",
      "skills.label": "Uzmanlık", "skills.title": "Uzmanlık alanlarım",
      "skills.sub": "Noktalı çizgili konulara tıklayınca ilgili projeler listelenir.",
      "ship.label": "Sondaj gemisi SPS", "ship.title": "Bir sondaj gemisinin 5 yıllık bakımı (SPS)",
      "ship.sub": "5 yıllık Special Periodic Survey'de kritik yoldaki işler, temsili 3B bir modelde. Sayfayı kaydırdıkça adımlar ilerler, son adımda gemi deniz testine çıkar.",
      "ship.note": "Temsili model; gemi ve proje bilgisi içermez.", "ship.bop": "BOP · rıhtımda", "ship.nogl": "Bu tarayıcı 3B çizimi göstermiyor; adımlar aşağıda.",
      "riser.label": "Riser yeniden sertifikalandırma", "riser.title": "Bir riser joint'i denize nasıl geri döner",
      "riser.sub": "Sondaj riseri joint'lerinin bakım ve yeniden sertifikalandırma adımları, temsili izometrik bir çizimde. Sayfayı kaydırdıkça adımlar ilerler.",
      "riser.note": "Temsili çizim; buoyancy modülleri, flanşlar ve yardımcı hatlar sadeleştirildi.",
      "heater.label": "Fired heater montajı", "heater.title": "Bir fired heater adım adım nasıl kurulur",
      "heater.sub": "Doğal çekişli, kabin tipi bir heater'ın temsili izometrik çizimi. Sayfayı kaydırdıkça montaj ilerler, son adımda fırın devreye alınır.",
      "heater.note": "Ön-sağ köşe, içi görünsün diye kesik çizildi.",
      "logos.label": "Çalıştığım şirketler ve proje işverenleri", "experience.label": "Deneyim", "experience.title": "Kariyer yolculuğum",
      "experience.present": "Günümüz", "experience.education": "Eğitim",
      "contact.label": "İletişim", "contact.title": "Bağlantıda kalalım.",
      "contact.sub": "Sektörden meslektaşlarla tanışmak ve deneyim paylaşmak her zaman hoşuma gider. Bana LinkedIn üzerinden ulaşabilirsin.",
      "modal.client": "İşveren / Owner", "modal.pmc": "PMC", "modal.epc": "EPC / Yüklenici", "modal.employer": "Çalıştığım şirket", "modal.role": "Görevim",
      "modal.scope": "Kapsam ve sorumluluklar",
      "footer.updated": "Son güncelleme: Aralık 2026",
      "draft": "bilgi eklenecek"
    },
    en: {
      "nav.about": "About", "nav.now": "Now", "nav.map": "Map", "nav.projects": "Projects",
      "nav.skills": "Expertise", "nav.experience": "Experience", "nav.contact": "Contact",
      "nav.ship": "SPS", "nav.logos": "Companies", "nav.heater": "Fired Heater", "nav.steps": "Step by Step", "nav.travel": "Travels",
      "trv.label": "Travels", "trv.title": "Places I have been", "trv.lead": "Countries and cities I went to for work, site visits, trade fairs or travel.",
      "trv.s.countries": "countries", "trv.s.continents": "continents", "trv.s.places": "cities and places", "trv.s.far": "farthest point",
      "trv.c.label": "Countries", "trv.c.title": "Country by country", "trv.t.label": "By year", "trv.t.title": "Where and when",
      "trv.all": "All", "trv.photos": "photos", "trv.k.work": "Work", "trv.k.visit": "Site visit", "trv.k.fair": "Trade fair", "trv.k.trip": "Travel",
      "trv.ct.eu": "Europe", "trv.ct.as": "Asia", "trv.ct.af": "Africa", "trv.ct.sa": "South America", "trv.ct.na": "North America", "trv.ct.oc": "Oceania",
      "steps.label": "Step by step", "steps.title": "How the work moves on site", "steps.sub": "Two examples: a drillship's five-year special periodic survey (SPS) and the erection of a fired heater. Scroll and the steps move on.",
      "hero.eyebrow": "Mechanical Engineer · Offshore · Construction",
      "hero.hello": "Hi, I'm",
      "hero.role": "Maintenance Operations Manager",
      "hero.lead": "I manage maintenance operations for offshore drillships. Before that I led mechanical construction and turnarounds on refineries and process plants, with a focus on fired heaters and reformers. I have been on site since 2008 and have worked in 9 countries across Türkiye, the Middle East, Africa and Asia.",
      "hero.seeProjects": "See projects", "hero.cv": "Download CV", "hero.contact": "Contact",
      "tb.location": "LOCATION", "tb.field": "ON SITE", "tb.focus": "FOCUS", "tb.focusVal": "Fired heaters · Reformers",
      "tb.since": "since 2008",
      "about.label": "About", "about.title": "I plan on site and deliver on site.",
      "now.label": "Now", "now.more": "Follow a five-year SPS step by step →", "now.title": "What I am working on", "now.since": "Since",
      "now.company": "Company", "now.role": "My role", "now.prev": "Previous role", "now.place": "Location", "now.focus": "What I am responsible for",
      "map.label": "Map", "map.title": "Where I have worked",
      "map.sub": "The size of each point shows how long I was there. Click a point or a place in the list for details.",
      "map.street": "Map", "map.sat": "Satellite", "map.approx": "approximate location", "map.visit": "site visit", "map.fair": "trade fair",
      "p.summary": "Experience summary", "p.location": "Location", "p.challenges": "Challenges and solutions", "p.gallery": "Photos and media",
      "p.challenge": "Challenge", "p.solution": "Solution", "p.case": "case", "p.cases": "cases",
      "case.situation": "Situation", "case.action": "What we did", "case.outcome": "Result", "p.duration": "Duration",
      "dur.y": "yr", "dur.ys": "yrs", "dur.m": "mo", "dur.ms": "mo",
      "projects.label": "Projects", "projects.title": "Projects I worked on",
      "projects.sub": "Click a card for details. You can also filter projects by clicking a marked topic in the Expertise section.",
      "projects.all": "All", "projects.details": "Details",
      "skills.label": "Expertise", "skills.title": "What I do",
      "skills.sub": "Click a dotted topic to list the related projects.",
      "ship.label": "Drillship SPS", "ship.title": "A drillship's five-year special periodic survey",
      "ship.sub": "The critical-path work of a five-year Special Periodic Survey on a schematic 3D model. Scroll to follow the steps; in the last one the ship goes out for sea trials.",
      "ship.note": "Schematic model; no vessel or project data.", "ship.bop": "BOP · on the quay", "ship.nogl": "This browser cannot show the 3D view; the steps are listed below.",
      "riser.label": "Riser recertification", "riser.title": "How a riser joint goes back to sea",
      "riser.sub": "The maintenance and recertification steps for drilling riser joints, on a schematic isometric drawing. Scroll to follow the steps.",
      "riser.note": "Schematic drawing; buoyancy modules, flanges and auxiliary lines are simplified.",
      "heater.label": "Fired heater erection", "heater.title": "How a fired heater goes up, step by step",
      "heater.sub": "A schematic isometric view of a natural-draft cabin heater. Scroll to follow the erection; in the last step the heater is fired.",
      "heater.note": "The front right corner is cut away to show the inside.",
      "logos.label": "Companies I worked for and project clients", "experience.label": "Experience", "experience.title": "My career",
      "experience.present": "Present", "experience.education": "Education",
      "contact.label": "Contact", "contact.title": "Let's stay in touch.",
      "contact.sub": "I am always glad to meet people from the industry and share experience. You can reach me on LinkedIn.",
      "modal.client": "Client / Owner", "modal.pmc": "PMC", "modal.epc": "EPC / Contractor", "modal.employer": "Employer", "modal.role": "My role",
      "modal.scope": "Scope and responsibilities",
      "footer.updated": "Last updated: December 2026",
      "draft": "to be added"
    }
  },

  /* ---------- Hakkımda ---------- */
  about: {
    tr: [
      "2008'den beri sahadayım. Makine mühendisi olarak rafineri, gübre ve un fabrikası projelerinde mekanik montajın planlanması, yürütülmesi ve teslimi üzerinde çalışıyorum.",
      "Kariyerimin büyük bölümü EPC projelerinde fired heater ve reformer montajı üzerine geçti: Tüpraş RUP, STAR, Al-Zour, BPCL Kochi ve Duqm rafinerileri. 2024'te Tüpraş İzmit ve STAR rafinerilerinde planlı duruş projelerinde Construction Manager olarak çalıştım. Çelik konstrüksiyon, statik ve dönen ekipman montajı, taşeron yönetimi, look-ahead programları ve hakediş kontrolü günlük işimin parçası.",
      "Türkiye, Libya, BAE, Sudan, Endonezya, Rusya, Kuveyt, Hindistan ve Umman'da çalıştım. Nisan 2025'ten beri Mod Offshore'dayım; Haziran 2026'dan beri Bakım Operasyonları Müdürü olarak sondaj gemilerinin bakım projelerini yönetiyorum."
    ],
    en: [
      "I have been on construction sites since 2008. As a mechanical engineer I plan, run and hand over mechanical construction on refinery, fertilizer and flour mill projects.",
      "Most of my career has been in fired heater and reformer construction on EPC projects: the Tüpraş RUP, STAR, Al-Zour, BPCL Kochi and Duqm refineries. In 2024 I was Construction Manager on turnarounds at the Tüpraş İzmit and STAR refineries. Steel structures, static and rotating equipment installation, subcontractor management, look-ahead schedules and progress payment control are part of my daily work.",
      "I have worked in Türkiye, Libya, the UAE, Sudan, Indonesia, Russia, Kuwait, India and Oman. I joined Mod Offshore in April 2025 and since June 2026 I have managed drillship maintenance projects as Maintenance Operations Manager."
    ]
  },

  stats: [
    { value: "auto-years", suffix: "+", label: { tr: "yıl saha deneyimi", en: "years on site" } },
    { value: 9, label: { tr: "ülke", en: "countries" } },
    { value: 5, label: { tr: "rafineri projesi", en: "refinery projects" } },
    { value: 41, suffix: "+", label: { tr: "teslim edilen fired heater", en: "fired heaters delivered" } }   // Duqm 11 + Al-Zour 19 + Kochi 3 + Tüpraş RUP 5 + Tüpraş 2024 reformer 1 + STAR 2024 DCU 2
  ],

  /* ---------- Şu an (güncel iş) ---------- */
  // Ana sayfadaki "Şu an" bölümü. İş değişince sadece burayı güncelle.
  current: {
    company: "Mod Offshore",
    since: { tr: "Nisan 2025", en: "April 2025" },
    role: { tr: "Bakım Operasyonları Müdürü (Haziran 2026'dan beri)", en: "Maintenance Operations Manager (since June 2026)" },
    previous: { tr: "Proje Müdürü (Nisan 2025 – Haziran 2026)", en: "Project Manager (April 2025 – June 2026)" },
    place: { tr: "Çaycuma, Zonguldak, Türkiye", en: "Çaycuma, Zonguldak, Türkiye" },
    intro: {
      tr: "Sondaj gemileri için bakım, riser bakımı ve reaktivasyon projeleri yapan bir offshore hizmet şirketindeyim. Bakım operasyonlarındaki tüm projeleri tek bir portföy olarak yönetiyorum.",
      en: "I work at an offshore services company that runs maintenance, riser maintenance and reactivation projects for drillships. I manage all maintenance operations projects as one portfolio."
    },
    // Her satır bir madde (kaynak: görev tanımı MOF-HR-JDS-0003, kısaltılmış; kişi adları, proje kodları ve ticari ayrıntılar bilerek yok)
    focus: {
      tr: [
        "Sondaj gemisi bakım ve riser yeniden sertifikalandırma projelerini proje müdürleriyle birlikte yönetmek; öncelik, kaynak, bütçe, risk ve program takibi",
        "Ticari yönetim: aylık hakedişler, ihale ve teklifler, sözleşmeler ve maliyet kontrolü",
        "Ekip kurmak ve yönetmek: işe alım, kaynak planlaması, Türk mühendislerin bakım uzmanı olarak yetiştirilmesi",
        "Kalite ve sistem kurulumu: QA/QC organizasyonu, doküman kontrolü, raporlama ve riser bütünlüğü için dijitalleşme projeleri"
      ],
      en: [
        "Manage drillship maintenance and riser recertification projects with the project managers: priorities, resources, budget, risk and schedule",
        "Commercial management: monthly progress payments, tenders and quotations, contracts and cost control",
        "Build and lead the team: recruitment, resource planning and training Turkish engineers as maintenance specialists",
        "Quality and systems: QA/QC organization, document control, reporting and digitalization projects for riser integrity"
      ]
    }
  },

  /* ---------- Çalıştığım yerler (ana sayfa arka planındaki harita) ---------- */
  // lat/lon: enlem/boylam. hub: true olan nokta merkezdir, diğerlerine ondan çizgi çekilir.
  // Yeni bir yer eklemek için listeye bir satır ekle.
  sites: [
    { name: { tr: "Türkiye", en: "Türkiye" }, cc: "TR", lat: 40.2, lon: 29.1, hub: true },
    { name: { tr: "Aberdeen", en: "Aberdeen" }, cc: "GB", lat: 57.1, lon: -2.1 },
    { name: { tr: "Misurata", en: "Misurata" }, cc: "LY", lat: 32.4, lon: 15.1 },
    { name: { tr: "Hartum", en: "Khartoum" }, cc: "SD", lat: 15.6, lon: 32.5 },
    { name: { tr: "Dubai", en: "Dubai" }, cc: "AE", lat: 25.2, lon: 55.3 },
    { name: { tr: "Al-Zour", en: "Al-Zour" }, cc: "KW", lat: 28.7, lon: 48.4 },
    { name: { tr: "Duqm", en: "Duqm" }, cc: "OM", lat: 19.7, lon: 57.7 },
    { name: { tr: "Kochi", en: "Kochi" }, cc: "IN", lat: 10.0, lon: 76.3 },
    { name: { tr: "Çelyabinsk", en: "Chelyabinsk" }, cc: "RU", lat: 55.2, lon: 61.4 },
    { name: { tr: "Cilegon", en: "Cilegon" }, cc: "ID", lat: -6.0, lon: 106.0 }
  ],


  /* ---------- Seyahatler (travels.html) ---------- */
  // Gittiğim yerler. Her satır bir yer; aynı ülkeden birden çok yer olabilir.
  // kind: work (iş) | visit (saha ziyareti) | fair (fuar) | trip (gezi)
  // cont: eu Avrupa | as Asya | af Afrika | sa Güney Amerika | na Kuzey Amerika | oc Okyanusya
  // start / end: "YYYY" ya da "YYYY-MM". Yeni yer eklemek için listeye bir satır ekle.
  travel: {
    home: { name: { tr: "Türkiye", en: "Türkiye" }, cc: "TR", lat: 40.2, lon: 29.1 },
    // Ülke fotoğrafları (ülke koduna göre). Kaynak: Site_Medya/14_seyahatler
    media: {
      KKTC: [
        { type: "image", src: "assets/travel/kktc/001.jpg", thumb: "assets/travel/kktc/001_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/002.jpg", thumb: "assets/travel/kktc/002_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/003.jpg", thumb: "assets/travel/kktc/003_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/004.jpg", thumb: "assets/travel/kktc/004_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/005.jpg", thumb: "assets/travel/kktc/005_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/006.jpg", thumb: "assets/travel/kktc/006_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/007.jpg", thumb: "assets/travel/kktc/007_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/008.jpg", thumb: "assets/travel/kktc/008_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/009.jpg", thumb: "assets/travel/kktc/009_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/010.jpg", thumb: "assets/travel/kktc/010_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/011.jpg", thumb: "assets/travel/kktc/011_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/012.jpg", thumb: "assets/travel/kktc/012_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/013.jpg", thumb: "assets/travel/kktc/013_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/014.jpg", thumb: "assets/travel/kktc/014_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/015.jpg", thumb: "assets/travel/kktc/015_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } },
        { type: "image", src: "assets/travel/kktc/016.jpg", thumb: "assets/travel/kktc/016_t.jpg", group: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" }, caption: { tr: "Gazimağusa, Kuzey Kıbrıs", en: "Famagusta, Northern Cyprus" } }
      ],
      SG: [
        { type: "image", src: "assets/travel/sg/001.jpg", thumb: "assets/travel/sg/001_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/002.jpg", thumb: "assets/travel/sg/002_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/003.jpg", thumb: "assets/travel/sg/003_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/004.jpg", thumb: "assets/travel/sg/004_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/005.jpg", thumb: "assets/travel/sg/005_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/006.jpg", thumb: "assets/travel/sg/006_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/007.jpg", thumb: "assets/travel/sg/007_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/008.jpg", thumb: "assets/travel/sg/008_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/009.jpg", thumb: "assets/travel/sg/009_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/010.jpg", thumb: "assets/travel/sg/010_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/011.jpg", thumb: "assets/travel/sg/011_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/012.jpg", thumb: "assets/travel/sg/012_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/013.jpg", thumb: "assets/travel/sg/013_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/014.jpg", thumb: "assets/travel/sg/014_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/015.jpg", thumb: "assets/travel/sg/015_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/016.jpg", thumb: "assets/travel/sg/016_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/017.jpg", thumb: "assets/travel/sg/017_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/018.jpg", thumb: "assets/travel/sg/018_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } },
        { type: "image", src: "assets/travel/sg/019.jpg", thumb: "assets/travel/sg/019_t.jpg", group: { tr: "Singapur", en: "Singapore" }, caption: { tr: "Singapur", en: "Singapore" } }
      ]
    },
    box: { L0: -95, L1: 125, T0: 66, T1: -22, k: 8 },     // arka plan haritasının boylam / enlem aralığı
    places: [
      { cc: "GB", cont: "eu", country: { tr: "Birleşik Krallık", en: "United Kingdom" }, city: { tr: "Aberdeen", en: "Aberdeen" },
        lat: 57.15, lon: -2.10, start: "2025-09", kind: "fair", note: { tr: "Offshore Europe fuarı", en: "Offshore Europe trade fair" } },
      // Pasaport listesinden (2019-04-15 - Passport _bhdrhn.xlsx), kullanıcıya tek tek sorularak eklendi (2026-12-13)
      { cc: "TH", cont: "as", country: { tr: "Tayland", en: "Thailand" }, city: { tr: "Phuket", en: "Phuket" },
        lat: 7.88, lon: 98.39, start: "2019-03", kind: "trip" },
      { cc: "SG", cont: "as", country: { tr: "Singapur", en: "Singapore" }, city: { tr: "Singapur", en: "Singapore" }, main: true,
        lat: 1.29, lon: 103.85, start: "2019-03", end: "2019-04", kind: "trip" },
      { cc: "ID", cont: "as", country: { tr: "Endonezya", en: "Indonesia" }, city: { tr: "Jakarta", en: "Jakarta" },
        lat: -6.2, lon: 106.85, start: "2019-03", end: "2019-04", kind: "trip", note: { tr: "Singapur, Malezya ve Tayland ile aynı seyahat", en: "Same trip as Singapore, Malaysia and Thailand" } },
      { cc: "ID", cont: "as", country: { tr: "Endonezya", en: "Indonesia" }, city: { tr: "Yogyakarta", en: "Yogyakarta" },
        lat: -7.8, lon: 110.36, start: "2019-03", end: "2019-04", kind: "trip" },
      { cc: "ID", cont: "as", country: { tr: "Endonezya", en: "Indonesia" }, city: { tr: "Bali", en: "Bali" },
        lat: -8.41, lon: 115.19, start: "2019-03", end: "2019-04", kind: "trip" },
      { cc: "MY", cont: "as", country: { tr: "Malezya", en: "Malaysia" }, city: { tr: "Kuala Lumpur", en: "Kuala Lumpur" },
        lat: 3.14, lon: 101.69, start: "2019-03", end: "2019-04", kind: "trip" },
      { cc: "KKTC", cont: "eu", country: { tr: "Kuzey Kıbrıs", en: "Northern Cyprus" }, city: { tr: "Girne", en: "Kyrenia" },
        lat: 35.34, lon: 33.32, start: "2016-02", end: "2016-03", kind: "trip" },
      { cc: "GE", cont: "as", country: { tr: "Gürcistan", en: "Georgia" }, city: { tr: "Batum", en: "Batumi" },
        lat: 41.64, lon: 41.64, start: "2015-07", kind: "trip", note: { tr: "Sarp sınır kapısından günübirlik", en: "Day trip through the Sarp border gate" } },
      { cc: "SG", cont: "as", country: { tr: "Singapur", en: "Singapore" }, city: { tr: "Singapur", en: "Singapore" },
        lat: 1.29, lon: 103.85, start: "2015-02", end: "2015-05", kind: "work", note: { tr: "Endonezya projesi sırasında kısa çıkışlar", en: "Short exits during the Indonesia project" } },
      { cc: "KKTC", cont: "eu", country: { tr: "Kuzey Kıbrıs", en: "Northern Cyprus" }, city: { tr: "Lefkoşa", en: "Nicosia" }, main: true,
        lat: 35.19, lon: 33.36, start: "2012-04", end: "2012-05", kind: "trip" },
      { cc: "KKTC", cont: "eu", country: { tr: "Kuzey Kıbrıs", en: "Northern Cyprus" }, city: { tr: "Gazimağusa", en: "Famagusta" },
        lat: 35.12, lon: 33.94, start: "2012-04", end: "2012-05", kind: "trip" },
      { cc: "OM", cont: "as", country: { tr: "Umman", en: "Oman" }, city: { tr: "Maskat", en: "Muscat" },
        lat: 23.59, lon: 58.41, start: "2020-07", end: "2022-06", kind: "trip", note: { tr: "İş döneminde", en: "During the project" } },
      { cc: "OM", cont: "as", country: { tr: "Umman", en: "Oman" }, city: { tr: "Duqm", en: "Duqm" }, main: true,
        lat: 19.73, lon: 57.65, start: "2020-07", end: "2022-06", kind: "work", note: { tr: "Duqm Rafinerisi", en: "Duqm Refinery" } },
      { cc: "IN", cont: "as", country: { tr: "Hindistan", en: "India" }, city: { tr: "Mumbai", en: "Mumbai" },
        lat: 19.08, lon: 72.88, start: "2018-12", end: "2020-06", kind: "trip", note: { tr: "İş döneminde", en: "During the project" } },
      { cc: "IN", cont: "as", country: { tr: "Hindistan", en: "India" }, city: { tr: "Varkala", en: "Varkala" },
        lat: 8.73, lon: 76.71, start: "2018-12", end: "2020-06", kind: "trip", note: { tr: "İş döneminde", en: "During the project" } },
      { cc: "IN", cont: "as", country: { tr: "Hindistan", en: "India" }, city: { tr: "Goa", en: "Goa" },
        lat: 15.3, lon: 74.12, start: "2018-12", end: "2020-06", kind: "trip", note: { tr: "İş döneminde", en: "During the project" } },
      { cc: "IN", cont: "as", country: { tr: "Hindistan", en: "India" }, city: { tr: "Kochi", en: "Kochi" }, main: true,
        lat: 9.97, lon: 76.40, start: "2018-12", end: "2020-06", kind: "work", note: { tr: "BPCL Kochi Rafinerisi", en: "BPCL Kochi Refinery" } },
      { cc: "KW", cont: "as", country: { tr: "Kuveyt", en: "Kuwait" }, city: { tr: "Kuveyt", en: "Kuwait" },
        lat: 28.71, lon: 48.33, start: "2017-09", end: "2018-12", kind: "work", note: { tr: "Rafineri projesi", en: "Refinery project" } },
      { cc: "ID", cont: "as", country: { tr: "Endonezya", en: "Indonesia" }, city: { tr: "Jakarta", en: "Jakarta" },
        lat: -6.2, lon: 106.85, start: "2014-10", end: "2015-09", kind: "work", note: { tr: "Cilegon işi sırasında", en: "During the Cilegon project" } },
      { cc: "ID", cont: "as", country: { tr: "Endonezya", en: "Indonesia" }, city: { tr: "Cilegon, Java", en: "Cilegon, Java" }, main: true,
        lat: -6.02, lon: 105.98, start: "2014-10", end: "2015-09", kind: "work", note: { tr: "Un fabrikası, proje müdürü", en: "Flour mill, project manager" } },
      { cc: "SD", cont: "af", country: { tr: "Sudan", en: "Sudan" }, city: { tr: "Hartum", en: "Khartoum" },
        lat: 15.35, lon: 32.74, start: "2014-07", end: "2014-10", kind: "work", note: { tr: "Un fabrikası ve silolar, proje müdürü", en: "Flour mill and silos, project manager" } },
      { cc: "AE", cont: "as", country: { tr: "Birleşik Arap Emirlikleri", en: "United Arab Emirates" }, city: { tr: "Dubai", en: "Dubai" },
        lat: 25.33, lon: 55.49, start: "2014-02", end: "2014-07", kind: "work", note: { tr: "Un fabrikası", en: "Flour mill" } },
      { cc: "RU", cont: "eu", country: { tr: "Rusya", en: "Russia" }, city: { tr: "Çelyabinsk", en: "Chelyabinsk" },
        lat: 55.16, lon: 61.44, start: "2014-09", kind: "visit", note: { tr: "Un fabrikası projesi", en: "Flour mill project" } },
      { cc: "PE", cont: "sa", country: { tr: "Peru", en: "Peru" }, city: { tr: "Lima", en: "Lima" },
        lat: -12.05, lon: -77.14, start: "2014-05", kind: "visit", note: { tr: "Satış teknik servisi", en: "Technical sales support" } },
      { cc: "IR", cont: "as", country: { tr: "İran", en: "Iran" }, city: { tr: "Tahran", en: "Tehran" },
        lat: 35.69, lon: 51.39, start: "2014", end: "2015", kind: "visit", note: { tr: "Satış teknik servisi", en: "Technical sales support" } },
      { cc: "NG", cont: "af", country: { tr: "Nijerya", en: "Nigeria" }, city: { tr: "Lagos", en: "Lagos" },
        lat: 6.52, lon: 3.38, start: "2014-07", end: "2014-08", kind: "visit", note: { tr: "Satış teknik servisi", en: "Technical sales support" } },
      { cc: "LY", cont: "af", country: { tr: "Libya", en: "Libya" }, city: { tr: "Trablus", en: "Tripoli" },
        lat: 32.89, lon: 13.19, start: "2009-06", end: "2011-03", kind: "work" },
      { cc: "LY", cont: "af", country: { tr: "Libya", en: "Libya" }, city: { tr: "Misurata", en: "Misurata" }, main: true,
        lat: 32.36, lon: 15.21, start: "2009-06", end: "2011-03", kind: "work", note: { tr: "Serbest bölge limanı", en: "Free zone port" } },
      { cc: "LY", cont: "af", country: { tr: "Libya", en: "Libya" }, city: { tr: "Leptis Magna", en: "Leptis Magna" },
        lat: 32.64, lon: 14.29, start: "2009", end: "2011", kind: "trip", note: { tr: "Antik kent", en: "Ancient city" } }
    ]
  },

  /* ---------- Proje kategorileri (filtre düğmeleri) ---------- */
  categories: {
    refinery:      { tr: "Rafineri", en: "Refinery" },
    fertilizer:    { tr: "Gübre", en: "Fertilizer" },
    food:          { tr: "Gıda / Un", en: "Food / Milling" },
    building:      { tr: "Bina / Tesisat", en: "Building / MEP" },
    marine:        { tr: "Liman", en: "Marine" },
    manufacturing: { tr: "İmalat", en: "Manufacturing" },
    offshore:      { tr: "Offshore", en: "Offshore" }
  },

  /* ---------- Projeler (yeniden eskiye) ---------- */
  projects: [
    {
      id: "mod", cat: "offshore", years: { tr: "2025 – Günümüz", en: "2025 – Present" }, cc: "TR",
      start: "2025-04", end: null,                      // devam ediyor
      locs: [
        { lat: 41.589964, lon: 32.085420, approx: false,   // 41°35'23.87"N 32°05'07.51"E
          label: { tr: "Mod Offshore, Filyos", en: "Mod Offshore, Filyos" } },
        // fair: true → fuar; date: yıl-ay (haritada "fuar · 09.2025" yazar)
        { lat: 57.146372, lon: -2.099322, visit: true, fair: true, date: "2025-09",   // 57°08'46.94"N 2°05'57.56"W
          label: { tr: "Offshore Europe, Aberdeen", en: "Offshore Europe, Aberdeen" } }
      ],
      // Fotoğraflar: Site_Medya/01_mod-offshore; gemi adı ve IMO numarası bulanıklaştırıldı
      media: [
        { type: "image", src: "assets/projects/mod/01.jpg", thumb: "assets/projects/mod/01_t.jpg", caption: { tr: "Sondaj gemisi rıhtımda, gün batımı", en: "The drillship at the quay, sunset" } },
        { type: "image", src: "assets/projects/mod/02.jpg", thumb: "assets/projects/mod/02_t.jpg", caption: { tr: "Sondaj gemisi, gece", en: "The drillship at night" } },
        { type: "image", src: "assets/projects/mod/03.jpg", thumb: "assets/projects/mod/03_t.jpg", caption: { tr: "Güvertede boru ve riser istif alanı", en: "Pipe and riser handling area on deck" } },
        { type: "image", src: "assets/projects/mod/04.jpg", thumb: "assets/projects/mod/04_t.jpg", caption: { tr: "Thruster dairesi", en: "Thruster room" } },
        { type: "image", src: "assets/projects/mod/05.jpg", thumb: "assets/projects/mod/05_t.jpg", caption: { tr: "BOP bakım alanında", en: "At the BOP maintenance area" } },
        { type: "image", src: "assets/projects/mod/06.jpg", thumb: "assets/projects/mod/06_t.jpg", caption: { tr: "Riser flanşları, bakım öncesi", en: "Riser flanges before maintenance" } },
        { type: "image", src: "assets/projects/mod/07.jpg", thumb: "assets/projects/mod/07_t.jpg", caption: { tr: "Ocak 2026: atölyede kaynak", en: "January 2026: welding in the workshop" } },
        { type: "image", src: "assets/projects/mod/08.jpg", thumb: "assets/projects/mod/08_t.jpg", caption: { tr: "Mart 2026: riser joint taşıma", en: "March 2026: moving a riser joint" } },
        { type: "image", src: "assets/projects/mod/09.jpg", thumb: "assets/projects/mod/09_t.jpg", caption: { tr: "Ağustos 2026: riser flanşında muayene", en: "August 2026: inspecting a riser flange" } }
      ],
      name: { tr: "Sondaj Gemisi Bakım ve Riser Projeleri", en: "Drillship Maintenance and Riser Projects" },
      place: { tr: "Filyos, Çaycuma, Zonguldak, Türkiye", en: "Filyos, Çaycuma, Zonguldak, Türkiye" },
      employer: "Mod Offshore",
      role: { tr: "Maintenance Operations Manager", en: "Maintenance Operations Manager" },
      tags: ["offshore", "maintenance", "riser", "e2e", "initiation", "client", "contractor", "team", "capex", "opex", "bizdev", "tenders", "contracts", "system", "lessons", "planning", "progctl", "risk", "mitigation", "simops", "kpidef", "kpiassign", "cost", "pnl", "procedures", "iso", "ai", "erp"],
      // Kişi adları, proje kodları ve ticari ayrıntılar bilerek yok.
      scope: {
        tr: [
          "Sondaj gemileri için bakım, riser bakımı / yeniden sertifikalandırma ve reaktivasyon projeleri",
          "Nisan 2025 – Haziran 2026 Proje Müdürü; Haziran 2026'dan beri tüm bakım projelerini tek portföy olarak yöneten Bakım Operasyonları Müdürü",
          "Öncelik, kaynak, bütçe, risk ve program takibi; aylık hakedişler, teklifler ve sözleşmeler",
          "Ekip kurulumu, QA/QC organizasyonu ve riser bütünlüğü için dijitalleşme çalışmaları",
          "Eylül 2025: Aberdeen'de Offshore Europe fuarına katılım"
        ],
        en: [
          "Maintenance, riser maintenance / recertification and reactivation projects for drillships",
          "Project Manager April 2025 – June 2026; since June 2026 Maintenance Operations Manager running all maintenance projects as one portfolio",
          "Priorities, resources, budget, risk and schedule; monthly progress payments, quotations and contracts",
          "Team building, QA/QC organization and digitalization work for riser integrity",
          "September 2025: attended Offshore Europe in Aberdeen"
        ]
      }
    },
    {
      id: "star-ta", cat: "refinery", years: "2024", cc: "TR",
      start: "2024-06", end: "2024-12",
      loc: { lat: 38.798956, lon: 26.932206, approx: false,   // 38°47'56.24"N 26°55'55.94"E (STAR ile aynı saha)
             label: { tr: "STAR Rafinerisi, Aliağa", en: "STAR Refinery, Aliağa" } },
      // Fotoğraflar: Site_Medya/02_star-2024-turnaround (tarih sırasıyla)
      media: [
        { type: "image", src: "assets/projects/star-ta/01.jpg", thumb: "assets/projects/star-ta/01_t.jpg", caption: { tr: "Mayıs 2024: ekipman kaldırma", en: "May 2024: equipment lift" } },
        { type: "image", src: "assets/projects/star-ta/02.jpg", thumb: "assets/projects/star-ta/02_t.jpg", caption: { tr: "Haziran 2024: pompa ve tahrik ünitesi", en: "June 2024: pump and driver" } },
        { type: "image", src: "assets/projects/star-ta/03.jpg", thumb: "assets/projects/star-ta/03_t.jpg", caption: { tr: "Haziran 2024: fraksiyonatör reflü pompası", en: "June 2024: fractionator reflux pump" } },
        { type: "image", src: "assets/projects/star-ta/04.jpg", thumb: "assets/projects/star-ta/04_t.jpg", caption: { tr: "Ekim 2024: boru ve vana bağlantıları", en: "October 2024: piping and valve connections" } },
        { type: "image", src: "assets/projects/star-ta/05.jpg", thumb: "assets/projects/star-ta/05_t.jpg", caption: { tr: "Ekim 2024: coker ünitesi", en: "October 2024: the coker unit" } },
        { type: "image", src: "assets/projects/star-ta/06.jpg", thumb: "assets/projects/star-ta/06_t.jpg", caption: { tr: "Ekim 2024: hat değişimi", en: "October 2024: line replacement" } },
        { type: "image", src: "assets/projects/star-ta/07.jpg", thumb: "assets/projects/star-ta/07_t.jpg", caption: { tr: "Ekim 2024: ünite yukarıdan", en: "October 2024: the unit from above" } },
        { type: "image", src: "assets/projects/star-ta/08.jpg", thumb: "assets/projects/star-ta/08_t.jpg", caption: { tr: "Ekim 2024: vana bakımı", en: "October 2024: valve maintenance" } },
        { type: "image", src: "assets/projects/star-ta/09.jpg", thumb: "assets/projects/star-ta/09_t.jpg", caption: { tr: "Ekim 2024: yeni hatlar ve ekipman", en: "October 2024: new lines and equipment" } },
        { type: "image", src: "assets/projects/star-ta/10.jpg", thumb: "assets/projects/star-ta/10_t.jpg", caption: { tr: "Ekim 2024: eşanjörler ve borular", en: "October 2024: exchangers and piping" } },
        { type: "image", src: "assets/projects/star-ta/11.jpg", thumb: "assets/projects/star-ta/11_t.jpg", caption: { tr: "Ekim 2024: ünitede kaldırma", en: "October 2024: lifting in the unit" } },
        { type: "image", src: "assets/projects/star-ta/12.jpg", thumb: "assets/projects/star-ta/12_t.jpg", caption: { tr: "Coker ünitesi, gündüz", en: "The coker unit by day" } },
        { type: "image", src: "assets/projects/star-ta/13.jpg", thumb: "assets/projects/star-ta/13_t.jpg", caption: { tr: "Coker ünitesi, gece", en: "The coker unit at night" } }
      ],
      name: { tr: "STAR Rafinerisi – Coker Ünitesi Planlı Duruşu", en: "STAR Refinery – Coker Unit Turnaround" },
      place: { tr: "Aliağa, İzmir, Türkiye", en: "Aliağa, İzmir, Türkiye" },
      client: "SOCAR – STAR Rafineri", epc: "Técnicas Reunidas",
      employer: "Técnicas Reunidas",                 // o dönemde çalıştığım şirket (kartta görevin önünde)
      role: { tr: "Construction Manager", en: "Construction Manager" },
      tags: ["mechanical", "turnaround", "e2e", "contractor"],
      scope: {
        tr: [
          "Haziran – Aralık 2024: coker ünitesinin planlı duruş projesi",
          "Duruş kapsamında coker ünitesinin kapasitesini %30 artıran projenin sahada uygulanması"
        ],
        en: [
          "June – December 2024: planned turnaround of the coker unit",
          "Delivered on site the project that raised the coker unit's capacity by 30% during the turnaround"
        ]
      }
    },
    {
      id: "rup-ta", cat: "refinery", years: "2024", cc: "TR",
      start: "2024-01", end: "2024-05",                 // "2024'ün ilk yarısı"; STAR duruşu Haziran'da başladı
      loc: { lat: 40.759594, lon: 29.762, approx: false,   // 40°45'34.54"N 29°45'43.20"E
             label: { tr: "Tüpraş İzmit Rafinerisi", en: "Tüpraş İzmit Refinery" } },
      // Fotoğraflar: Site_Medya/03_tupras-2024-turnaround (tarih sırasıyla)
      media: [
        { type: "image", src: "assets/projects/rup-ta/01.jpg", thumb: "assets/projects/rup-ta/01_t.jpg", caption: { tr: "Ocak 2014, inşaat dönemi: brülörler", en: "January 2014, during construction: burners" } },
        { type: "image", src: "assets/projects/rup-ta/02.jpg", thumb: "assets/projects/rup-ta/02_t.jpg", caption: { tr: "Ocak 2014: brülörler, fırının içinden", en: "January 2014: burners from inside the firebox" } },
        { type: "image", src: "assets/projects/rup-ta/03.jpg", thumb: "assets/projects/rup-ta/03_t.jpg", caption: { tr: "Ocak 2014: refrakter ve brülör yuvaları", en: "January 2014: refractory and burner openings" } },
        { type: "image", src: "assets/projects/rup-ta/04.jpg", thumb: "assets/projects/rup-ta/04_t.jpg", caption: { tr: "Ocak 2024: duruş öncesi fırın içi", en: "January 2024: inside the furnace before the turnaround" } },
        { type: "image", src: "assets/projects/rup-ta/05.jpg", thumb: "assets/projects/rup-ta/05_t.jpg", caption: { tr: "Şubat 2024: fırın altında boru hatları", en: "February 2024: piping under the furnace" } },
        { type: "image", src: "assets/projects/rup-ta/06.jpg", thumb: "assets/projects/rup-ta/06_t.jpg", caption: { tr: "Şubat 2024: fırın altında brülör hattı", en: "February 2024: burner row under the furnace" } },
        { type: "image", src: "assets/projects/rup-ta/07.jpg", thumb: "assets/projects/rup-ta/07_t.jpg", caption: { tr: "Şubat 2024: brülörler ve bağlantıları", en: "February 2024: burners and their connections" } },
        { type: "image", src: "assets/projects/rup-ta/08.jpg", thumb: "assets/projects/rup-ta/08_t.jpg", caption: { tr: "Şubat 2024: gözetleme deliğinden alev", en: "February 2024: the flame through a peephole" } },
        { type: "image", src: "assets/projects/rup-ta/09.jpg", thumb: "assets/projects/rup-ta/09_t.jpg", caption: { tr: "Mart 2024: brülör hattı ve platform", en: "March 2024: burner row and platform" } },
        { type: "image", src: "assets/projects/rup-ta/10.jpg", thumb: "assets/projects/rup-ta/10_t.jpg", caption: { tr: "Mart 2024: platformda ekipman", en: "March 2024: equipment on the platform" } },
        { type: "image", src: "assets/projects/rup-ta/11.jpg", thumb: "assets/projects/rup-ta/11_t.jpg", caption: { tr: "Mart 2024: baca ve fırın yapısı", en: "March 2024: stack and furnace structure" } }
      ],
      name: { tr: "Tüpraş İzmit – RUP Reformer Fırını Planlı Duruşu", en: "Tüpraş İzmit – RUP Reformer Turnaround" },
      place: { tr: "İzmit, Kocaeli, Türkiye", en: "İzmit, Kocaeli, Türkiye" },
      client: "Tüpraş", epc: "Técnicas Reunidas",
      employer: "Técnicas Reunidas",                 // o dönemde çalıştığım şirket (kartta görevin önünde)
      role: { tr: "Construction Manager", en: "Construction Manager" },
      tags: ["turnaround", "early", "heaters", "e2e", "contractor"],
      scope: {
        tr: [
          "2024'ün ilk yarısı: RUP tesisindeki reformer fırınının planlı duruş projesi",
          "2012 – 2013'te inşaatında çalıştığım tesise bu kez bakım için döndüm"
        ],
        en: [
          "First half of 2024: planned turnaround of the reformer furnace in the RUP plant",
          "A return to the plant I had helped build in 2012 – 2013, this time for maintenance"
        ]
      }
    },
    {
      id: "gemlik", cat: "fertilizer", years: "2022 – 2023", cc: "TR",
      start: "2022-07", end: "2023-12",                 // yıl-ay (CV v14.8.1)
      loc: { lat: 40.414183, lon: 29.109758, approx: false,   // 40°24'51.06"N 29°06'35.13"E
             label: { tr: "Gemlik Gübre Tesisi, Bursa", en: "Gemlik Gübre Plant, Bursa" } },
      name: { tr: "Gemlik Gübre Üre Tesisi", en: "Gemlik Gübre Urea Fertilizer Plant" },
      place: { tr: "Gemlik, Bursa, Türkiye", en: "Gemlik, Bursa, Türkiye" },
      client: "Gemlik Gübre", pmc: "ENPRO", epc: "Tecnimont",
      employer: "Tecnimont",                 // o dönemde çalıştığım şirket (kartta görevin önünde)
      role: { tr: "Construction Mechanical Superintendent", en: "Construction Mechanical Superintendent" },
      tags: ["mechanical", "static", "rotating", "piping"],
      scope: {
        tr: ["Üre gübre tesisinin mekanik montaj işlerinin yönetimi"],
        en: ["Management of the mechanical construction of the urea fertilizer plant"]
      }
    },
    {
      id: "duqm", cat: "refinery", years: "2020 – 2022", cc: "OM",
      start: "2020-07", end: "2022-06",                 // yıl-ay (CV v14.8.1)
      loc: { lat: 19.732589, lon: 57.651214, approx: false,   // 19°43'57.32"N 57°39'04.37"E
             label: { tr: "Duqm Rafinerisi, Umman", en: "Duqm Refinery, Oman" } },
      // GEÇİCİ ÖRNEK METİN (lorem ipsum): yalnızca tasarımı denemek için. Gerçek zorluklar/çözümler gelince değiştir.
      challenges: [
        { challenge: { tr: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", en: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
          solution: { tr: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.", en: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." } }
      ],
      // GEÇİCİ: örnek (placeholder) görseller. Gerçek fotoğraflar seçilince değiştir.
      media: [
        { type: "image", sample: true, src: "assets/projects/duqm/01.jpg", thumb: "assets/projects/duqm/01_t.jpg", caption: { tr: "Örnek görsel 1 (geçici)", en: "Placeholder image 1" } },
        { type: "image", sample: true, src: "assets/projects/duqm/02.jpg", thumb: "assets/projects/duqm/02_t.jpg", caption: { tr: "Örnek görsel 2 (geçici)", en: "Placeholder image 2" } },
        { type: "image", sample: true, src: "assets/projects/duqm/03.jpg", thumb: "assets/projects/duqm/03_t.jpg", caption: { tr: "Örnek görsel 3 (geçici)", en: "Placeholder image 3" } }
      ],
      name: { tr: "Duqm Rafinerisi – EPC-1", en: "Duqm Refinery – EPC-1" },
      place: { tr: "Duqm, Umman", en: "Duqm, Oman" },
      client: { tr: "Duqm Refinery (bugün OQ8)", en: "Duqm Refinery (now OQ8)" }, pmc: "Wood", epc: "Técnicas Reunidas – Daewoo E&C (TRD)",
      employer: "Técnicas Reunidas",                 // o dönemde çalıştığım şirket (kartta görevin önünde)
      role: { tr: "Construction Mechanical Superintendent (Heaters & Reformers)", en: "Construction Mechanical Superintendent (Heaters & Reformers)" },
      tags: ["early", "heaters", "static", "rotating", "steel", "liftplan", "heavylift", "commissioning", "troubleshoot", "client", "contractor", "planning", "progmeas", "material", "api", "itp", "ms", "procedures", "ptw", "mc", "contracts"],
      scope: {
        tr: [
          "Fired heater ve reformerlerin API 560'a göre tüm montaj işlerinden sorumlu superintendent",
          "6 forced draft ve 8 induced draft fanın API 686'ya göre montajı ve kontrolü",
          "Taşeronların HSES planını uygulaması: iş izni, toolbox, yangın gözcüleri, acil durum tatbikatları; method statement, risk değerlendirmesi ve JSA onayı",
          "Temel kabulü, grout, tambur ve kolon kabulü, eşanjör muayenesi, pompa montajı ve soğuk hizalama kontrollerinin ITP'ye göre yürütülmesi",
          "Tie-in, arayüz ve terminal noktaları programı; devreye alma için sistem sistem, alan alan teslim sırası",
          "Taşeronların planlama mühendisleriyle günlük ve haftalık iş planları; red-line as-built çizimlerin doğrulanması",
          "Kontrat şartnamesine göre kapsam, çizim revizyonu ve metrajların kontrolü; malzeme kabul, koruma ve depolama düzeni"
        ],
        en: [
          "Superintendent responsible for all construction of the fired heaters and reformers to API 560",
          "Installed and inspected 6 forced draft and 8 induced draft fans to API 686",
          "Made sure contractors applied the HSES plan: permit to work, toolbox talks, fire watch, emergency drills; agreed method statements, risk assessments and JSAs",
          "Ran foundation acceptance, grouting, drum and column acceptance, exchanger inspection, pump installation and cold alignment checks to the ITP",
          "Schedule of tie-in, interface and terminal points; handover sequence system by system and area by area for commissioning",
          "Daily and weekly work plans with the contractors' planning engineers; verified red-lined as-built drawings",
          "Checked scope, drawing revisions and quantities against the contract requisition; set up material receipt, preservation and storage"
        ]
      }
    },
    {
      id: "bpcl", cat: "refinery", years: "2018 – 2020", cc: "IN",
      start: "2018-12", end: "2020-06",                 // yıl-ay (CV v14.8.1)
      loc: { lat: 9.968042, lon: 76.400147, approx: false,   // 9°58'04.95"N 76°24'00.53"E
             label: { tr: "BPCL Kochi Rafinerisi, Hindistan", en: "BPCL Kochi Refinery, India" } },
      // GEÇİCİ ÖRNEK METİN (lorem ipsum): yalnızca tasarımı denemek için. Gerçek zorluklar/çözümler gelince değiştir.
      challenges: [
        { challenge: { tr: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", en: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
          solution: { tr: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.", en: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." } },
        { challenge: { tr: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.", en: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
          solution: { tr: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", en: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." } },
        { challenge: { tr: "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio, et tempus feugiat nisl pretium non.", en: "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio, et tempus feugiat nisl pretium non." } }
      ],
      media: [
        { type: "image", src: "assets/projects/bpcl/01.jpg", thumb: "assets/projects/bpcl/01_t.jpg", caption: { tr: "Kochi Rafinerisi ve heater sahası", en: "Kochi refinery and the heater area" } },
        { type: "image", src: "assets/projects/bpcl/02.jpg", thumb: "assets/projects/bpcl/02_t.jpg", caption: { tr: "CCR heater montajı, Nisan 2019", en: "CCR heater erection, April 2019" } },
        { type: "image", src: "assets/projects/bpcl/03.jpg", thumb: "assets/projects/bpcl/03_t.jpg", caption: { tr: "Radyant serpantin ve dönüş dirsekleri", en: "Radiant coils and return bends" } },
        { type: "image", src: "assets/projects/bpcl/04.jpg", thumb: "assets/projects/bpcl/04_t.jpg", caption: { tr: "CCR heater, Temmuz 2019", en: "CCR heater, July 2019" } },
        { type: "image", src: "assets/projects/bpcl/05.jpg", thumb: "assets/projects/bpcl/05_t.jpg", caption: { tr: "Hot Oil Heater (HOH), Temmuz 2019", en: "Hot Oil Heater (HOH), July 2019" } },
        { type: "image", src: "assets/projects/bpcl/06.jpg", thumb: "assets/projects/bpcl/06_t.jpg", caption: { tr: "Paletli vinçle modül montajı", en: "Module lift with a crawler crane" } },
        { type: "image", src: "assets/projects/bpcl/07.jpg", thumb: "assets/projects/bpcl/07_t.jpg", caption: { tr: "Modülün çok akslı taşıyıcıyla sahaya nakli", en: "Moving a module on multi-axle trailers" } },
        { type: "image", src: "assets/projects/bpcl/08.jpg", thumb: "assets/projects/bpcl/08_t.jpg", caption: { tr: "Konveksiyon modülünün kaldırılması", en: "Lifting a convection module" } },
        { type: "image", src: "assets/projects/bpcl/09.jpg", thumb: "assets/projects/bpcl/09_t.jpg", caption: { tr: "Heater üst kotlarından görünüm, Aralık 2019", en: "View from the heater top levels, December 2019" } },
        { type: "image", src: "assets/projects/bpcl/10.jpg", thumb: "assets/projects/bpcl/10_t.jpg", caption: { tr: "Fan kaidesinde terazi kontrolü (API 686)", en: "Level check on a fan base (API 686)" } }
      ],
      name: { tr: "BPCL Kochi Rafinerisi – MS Block Projesi", en: "BPCL Kochi Refinery – MS Block Project" },
      place: { tr: "Kochi, Kerala, Hindistan", en: "Kochi, Kerala, India" },
      client: "Bharat Petroleum Corporation Ltd. (BPCL)", pmc: "Engineers India Ltd. (EIL)", epc: "Técnicas Reunidas",
      employer: "Técnicas Reunidas",                 // o dönemde çalıştığım şirket (kartta görevin önünde)
      role: { tr: "Heaters Construction Superintendent", en: "Heaters Construction Superintendent" },
      tags: ["heaters", "rotating", "liftplan", "heavylift", "troubleshoot", "client", "contractor", "planning", "progctl", "material", "api", "itp", "wps"],
      scope: {
        tr: [
          "CCR heater, Hot Oil Heater (HOH) ve NHT heater'ın API 560'a göre tüm montaj işlerinden sorumluluk",
          "İmalat ve nakliye dahil tüm montaj adımlarının gözden geçirilmesi, planlanması ve takibi",
          "Gerektiğinde lifting ve saha mühendisleriyle kaldırma planlarının hazırlanması",
          "Forced draft (2) ve induced draft (1) fanların API 686'ya göre montajı ve kontrolü",
          "İşveren ve taşeronla günlük ve haftalık toplantılar; Progress Control Sheet (PCS) ile aylık hakediş kontrolü",
          "Malzeme durum tabloları ve malzemelerin sahaya zamanında gelmesinin organizasyonu",
          "Çelik, serpantin ve platformların Tekla çizimlerine göre kontrolü; kaynak işlerinin WPS ve ITP'ye göre kontrolü"
        ],
        en: [
          "Responsible for all construction of the CCR heater, Hot Oil Heater (HOH) and NHT heater to API 560",
          "Reviewed, planned and followed every construction step, including fabrication and transport",
          "Prepared lifting plans with the lifting and field engineers where needed",
          "Installed and inspected 2 forced draft fans and 1 induced draft fan to API 686",
          "Daily and weekly meetings with client and subcontractor; monthly progress payment control with the Progress Control Sheet (PCS)",
          "Material status logs and organizing materials to reach site on time",
          "Checked steel, coils and platforms against Tekla drawings; checked welding against the WPS and ITP"
        ]
      }
    },
    {
      id: "alzour", cat: "refinery", years: "2017 – 2018", cc: "KW",
      start: "2017-09", end: "2018-12",                 // yıl-ay (CV v14.8.1)
      // Haritadaki konum. approx: true iken "yaklaşık konum" notu görünür; tam koordinat gelince false yap.
      loc: { lat: 28.712153, lon: 48.328917, approx: false,   // 28°42'43.75"N 48°19'44.10"E
             label: { tr: "Al-Zour Rafinerisi, Kuveyt", en: "Al-Zour Refinery, Kuwait" } },
      // Zorluklar ve çözümler. Her madde: { challenge: { tr, en }, solution: { tr, en } }  (çözüm yoksa solution yazma)
      // GEÇİCİ ÖRNEK METİN (lorem ipsum): yalnızca tasarımı denemek için. Gerçek zorluklar/çözümler gelince değiştir.
      challenges: [
        { challenge: { tr: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", en: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
          solution: { tr: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.", en: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." } },
        { challenge: { tr: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.", en: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
          solution: { tr: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", en: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." } },
        { challenge: { tr: "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio, et tempus feugiat nisl pretium non.", en: "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio, et tempus feugiat nisl pretium non." } }
      ],
      // Fotoğraf ve medya. Dosyaları assets/projects/alzour/ klasörüne koy.
      //   { type: "image", src: "assets/projects/alzour/01.jpg", caption: { tr: "...", en: "..." } }
      //   { type: "video", src: "assets/projects/alzour/01.mp4", caption: { ... } }
      //   { type: "youtube", id: "VIDEO_ID", caption: { ... } }
      // Görsel boyutları sabit: büyük 1600×1200 (src), küçük 800×600 (thumb), 4:3, JPEG, meta veri silinmiş.
      media: [
        { type: "image", src: "assets/projects/alzour/01.jpg", thumb: "assets/projects/alzour/01_t.jpg", caption: { tr: "Sahanın havadan görünümü: pipe rack ve ekipman montajı", en: "Aerial view of the site: pipe racks and equipment erection" } },
        { type: "image", src: "assets/projects/alzour/02.jpg", thumb: "assets/projects/alzour/02_t.jpg", caption: { tr: "Şantiyenin kuşbakışı genel görünümü", en: "Bird's-eye view of the whole site" } },
        { type: "image", src: "assets/projects/alzour/03.jpg", thumb: "assets/projects/alzour/03_t.jpg", caption: { tr: "Konveksiyon modülü ve dönüş dirsekleri, imalat atölyesi", en: "Convection module with return bends in the fabrication shop" } },
        { type: "image", src: "assets/projects/alzour/04.jpg", thumb: "assets/projects/alzour/04_t.jpg", caption: { tr: "Konveksiyon modülünün atölyede montajı", en: "Convection module assembly in the shop" } },
        { type: "image", src: "assets/projects/alzour/05.jpg", thumb: "assets/projects/alzour/05_t.jpg", caption: { tr: "Breeching modülü, imalat", en: "Breeching module during fabrication" } },
        { type: "image", src: "assets/projects/alzour/06.jpg", thumb: "assets/projects/alzour/06_t.jpg", caption: { tr: "Baca (stack) modülü, imalat", en: "Stack module during fabrication" } },
        { type: "image", src: "assets/projects/alzour/07.jpg", thumb: "assets/projects/alzour/07_t.jpg", caption: { tr: "Merdiven ve platform elemanları", en: "Ladders and platform parts" } },
        { type: "image", src: "assets/projects/alzour/08.jpg", thumb: "assets/projects/alzour/08_t.jpg", caption: { tr: "Sevkiyata hazır konveksiyon modülü", en: "Convection module ready for shipment" } },
        { type: "image", src: "assets/projects/alzour/09.jpg", thumb: "assets/projects/alzour/09_t.jpg", caption: { tr: "Sahada radyant duvar montajı", en: "Radiant wall erection on site" } },
        { type: "image", src: "assets/projects/alzour/10.jpg", thumb: "assets/projects/alzour/10_t.jpg", caption: { tr: "Radyant duvarın vinçle yerine alınması", en: "Lifting a radiant wall into place" } }
      ],
      name: { tr: "Al-Zour Rafinerisi", en: "Al-Zour Refinery" },
      place: { tr: "Al-Zour, Kuveyt", en: "Al-Zour, Kuwait" },
      client: "KNPC / KIPIC", pmc: { tr: "Amec Foster Wheeler (bugün Wood)", en: "Amec Foster Wheeler (now Wood)" }, epc: "Técnicas Reunidas – Sinopec – Hanwha",
      employer: "Técnicas Reunidas",                 // o dönemde çalıştığım şirket (kartta görevin önünde)
      role: { tr: "Heaters Construction Supervisor", en: "Heaters Construction Supervisor" },
      tags: ["early", "heaters", "rotating", "steel", "liftplan", "heavylift", "troubleshoot", "planning", "progctl", "api", "itp", "wps", "ms"],
      facts: [
        { n: "19", l: { tr: "fired heater", en: "fired heaters" } },
        { n: "11", l: { tr: "APH sistemi", en: "APH systems" } },
        { n: "8", l: { tr: "FD / ID fan", en: "FD / ID fans" } }
      ],
      summary: {
        tr: "Kuveyt'in Al-Zour rafinerisinde 5 farklı ünitenin fırın montajından sorumluydum: CDU (3), ARDS (9), DHT (3), NHT (2) ve KHT (2) heater'ları ile 11 hava ön ısıtıcı (APH) sistemi. Tüm montaj API 560'a, fan montajları API 686'ya göre yapıldı.",
        en: "At Kuwait's Al-Zour refinery I was responsible for heater construction in five units: CDU (3), ARDS (9), DHT (3), NHT (2) and KHT (2) heaters, plus 11 air preheater (APH) systems. All work was to API 560, with fan installation to API 686."
      },
      scope: {
        tr: [
          "Toplam 19 fired heater ve 11 APH sisteminin API 560'a göre tüm montaj işleri",
          "Radyant serpantinlerin montajı ve hizalanması; radyant platform, merdiven ve iskele montajı",
          "Montaj çeliklerinin, serpantinlerin ve platformların Tekla çizimleri ve method statement'lara göre kontrolü",
          "Kaynak işlerinin kaynak prosedürü ve ITP'ye göre kontrolü",
          "4 forced draft ve 4 induced draft fanın API 686'ya göre montajı ve kontrolü",
          "PCS ile aylık hakediş kontrolü; satın alma, mühendislik ve imalat ekipleriyle saha sorunlarının çözümü"
        ],
        en: [
          "All construction of 19 fired heaters and 11 APH systems to API 560",
          "Installation and alignment of radiant coils; radiant platforms, ladders and stairs",
          "Checked steel, coils and platforms against Tekla drawings and method statements",
          "Checked welding against the welding procedures and ITP",
          "Installed and inspected 4 forced draft and 4 induced draft fans to API 686",
          "Monthly progress payment control with the PCS; solved site issues with procurement, engineering and fabrication"
        ]
      }
    },
    {
      id: "star", cat: "refinery", years: "2015 – 2017", cc: "TR",
      start: "2015-09", end: "2017-09",                 // yıl-ay (CV v14.8.1)
      loc: { lat: 38.798956, lon: 26.932206, approx: false,   // 38°47'56.24"N 26°55'55.94"E
             label: { tr: "STAR Rafinerisi, Aliağa", en: "STAR Refinery, Aliağa" } },
      // Video: YouTube, liste dışı (kullanıcının kanalı)
      media: [
        { type: "youtube", id: "hOnY5tBQ0X0", caption: { tr: "Gecikmeli coker ünitesi (Delayed Coker Unit)", en: "Delayed Coker Unit" } }
      ],
      name: { tr: "STAR Rafinerisi", en: "STAR Refinery" },
      place: { tr: "Aliağa, İzmir, Türkiye", en: "Aliağa, İzmir, Türkiye" },
      client: "SOCAR – STAR Rafineri", pmc: { tr: "Amec Foster Wheeler (bugün Wood)", en: "Amec Foster Wheeler (now Wood)" }, epc: "Técnicas Reunidas – Saipem – GS E&C – Itochu (TSGI)",
      employer: "Técnicas Reunidas",                 // o dönemde çalıştığım şirket (kartta görevin önünde)
      role: { tr: "Steel Structure Supervisor", en: "Steel Structure Supervisor" },
      tags: ["steel", "client", "contractor", "planning", "progmeas", "ms", "procedures", "ptw", "punch", "mc"],
      scope: {
        tr: [
          "Ham petrol ve vakum üniteleri ile coker ve kok depolama ünitelerinde toplam 18.000 ton çelik montajı (coke drum yapısı ve derrick'ler, platformlar, özel boru destekleri)",
          "Ekipman, boru ve elektrik disiplinleriyle koordinasyon; saha talimatları ve red-mark çizimler",
          "Kalite kontrol muayenelerinin takibi; punch list'in işverenle kapatılması",
          "İş izinlerinin incelenmesi ve onayı; HSE ile saha koşullarının iyileştirilmesi",
          "Taşeronun haftalık ilerlemesinin ve ek iş puantajlarının onayı; günlük insan gücü ve ekipman kontrolü"
        ],
        en: [
          "18,000 t of steel erection in the crude and vacuum units and the coker and coke storage units (coke drum structure and derricks, platforms, special pipe supports)",
          "Coordination with equipment, piping and electrical disciplines; site instructions and red-marked drawings",
          "Followed QC inspections; closed the punch list with the client",
          "Reviewed and approved work permits; worked with HSE to improve site conditions",
          "Approved the subcontractor's weekly progress and extra-work timesheets; checked daily manpower and equipment"
        ]
      }
    },
    {
      id: "alapala", cat: "food", years: "2014 – 2015", cc: "AE · SD · ID · RU",
      start: "2014-02", end: "2015-09",                 // yıl-ay (CV v14.8.1)
      // Birden çok saha: her birinin kendi koordinatı ve tarihleri var. (Rusya için koordinat yok.)
      locs: [
        // visit: true → kısa saha ziyareti, tarihi bilinmiyor; haritada süresiz, küçük işaretle görünür.
        { lat: -12.051381, lon: -77.138919, visit: true,   // 12°03'04.97"S 77°08'20.11"W
          label: { tr: "Alicorp, Lima (Peru)", en: "Alicorp, Lima (Peru)" } },
        { lat: 35.921525, lon: 50.834781, visit: true,   // 35°55'17.49"N 50°50'05.21"E
          label: { tr: "Akbari (İran)", en: "Akbari (Iran)" } },
        { lat: 6.5244, lon: 3.3792, visit: true, approx: true,   // şehir merkezi; kullanıcı tam yeri sonra verebilir
          label: { tr: "Dufil, Lagos (Nijerya)", en: "Dufil, Lagos (Nigeria)" } },
        { lat: 25.329664, lon: 55.489711, start: "2014-02", end: "2014-07",   // 25°19'46.79"N 55°29'22.96"E
          label: { tr: "Astarta un fabrikası, Dubai", en: "Astarta flour mill, Dubai" } },
        { lat: 55.1644, lon: 61.4368, visit: true, approx: true,   // şehir merkezi; tam koordinat yok
          label: { tr: "Çelyabinsk (Rusya)", en: "Chelyabinsk (Russia)" } },
        { lat: 15.352719, lon: 32.735231, start: "2014-07", end: "2014-10",   // 15°21'09.79"N 32°44'06.83"E
          label: { tr: "Royal Mills, Hartum", en: "Royal Mills, Khartoum" } },
        { lat: -6.017047, lon: 105.979853, start: "2014-10", end: "2015-09",  // 6°01'01.37"S 105°58'47.47"E
          label: { tr: "Mayora un fabrikası, Cilegon", en: "Mayora flour mill, Cilegon" } }
      ],
      // GEÇİCİ ÖRNEK METİN (lorem ipsum): yalnızca tasarımı denemek için. Gerçek zorluklar/çözümler gelince değiştir.
      challenges: [
        { challenge: { tr: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", en: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
          solution: { tr: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.", en: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." } }
      ],
      // Fotoğraflar: Site_Medya/09_alapala alt klasörleri, yer yer gruplu (group). Göç kartı fotoğrafı bilerek yok.
      media: [
        { type: "image", src: "assets/projects/alapala/001.jpg", thumb: "assets/projects/alapala/001_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/002.jpg", thumb: "assets/projects/alapala/002_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/003.jpg", thumb: "assets/projects/alapala/003_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/004.jpg", thumb: "assets/projects/alapala/004_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/005.jpg", thumb: "assets/projects/alapala/005_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/006.jpg", thumb: "assets/projects/alapala/006_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/007.jpg", thumb: "assets/projects/alapala/007_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/008.jpg", thumb: "assets/projects/alapala/008_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/009.jpg", thumb: "assets/projects/alapala/009_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/010.jpg", thumb: "assets/projects/alapala/010_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/011.jpg", thumb: "assets/projects/alapala/011_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/012.jpg", thumb: "assets/projects/alapala/012_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/013.jpg", thumb: "assets/projects/alapala/013_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/014.jpg", thumb: "assets/projects/alapala/014_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/015.jpg", thumb: "assets/projects/alapala/015_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/016.jpg", thumb: "assets/projects/alapala/016_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/017.jpg", thumb: "assets/projects/alapala/017_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/018.jpg", thumb: "assets/projects/alapala/018_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/019.jpg", thumb: "assets/projects/alapala/019_t.jpg", group: { tr: "Dubai, BAE", en: "Dubai, UAE" }, caption: { tr: "Dubai, BAE", en: "Dubai, UAE" } },
        { type: "image", src: "assets/projects/alapala/020.jpg", thumb: "assets/projects/alapala/020_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/021.jpg", thumb: "assets/projects/alapala/021_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/022.jpg", thumb: "assets/projects/alapala/022_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/023.jpg", thumb: "assets/projects/alapala/023_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/024.jpg", thumb: "assets/projects/alapala/024_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/025.jpg", thumb: "assets/projects/alapala/025_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/026.jpg", thumb: "assets/projects/alapala/026_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/027.jpg", thumb: "assets/projects/alapala/027_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/028.jpg", thumb: "assets/projects/alapala/028_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/029.jpg", thumb: "assets/projects/alapala/029_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/030.jpg", thumb: "assets/projects/alapala/030_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/031.jpg", thumb: "assets/projects/alapala/031_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/032.jpg", thumb: "assets/projects/alapala/032_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/033.jpg", thumb: "assets/projects/alapala/033_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/034.jpg", thumb: "assets/projects/alapala/034_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/035.jpg", thumb: "assets/projects/alapala/035_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/036.jpg", thumb: "assets/projects/alapala/036_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/037.jpg", thumb: "assets/projects/alapala/037_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/038.jpg", thumb: "assets/projects/alapala/038_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/039.jpg", thumb: "assets/projects/alapala/039_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/040.jpg", thumb: "assets/projects/alapala/040_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/041.jpg", thumb: "assets/projects/alapala/041_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/042.jpg", thumb: "assets/projects/alapala/042_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/043.jpg", thumb: "assets/projects/alapala/043_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/044.jpg", thumb: "assets/projects/alapala/044_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/045.jpg", thumb: "assets/projects/alapala/045_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/046.jpg", thumb: "assets/projects/alapala/046_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/047.jpg", thumb: "assets/projects/alapala/047_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/048.jpg", thumb: "assets/projects/alapala/048_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/049.jpg", thumb: "assets/projects/alapala/049_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/050.jpg", thumb: "assets/projects/alapala/050_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/051.jpg", thumb: "assets/projects/alapala/051_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/052.jpg", thumb: "assets/projects/alapala/052_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/053.jpg", thumb: "assets/projects/alapala/053_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/054.jpg", thumb: "assets/projects/alapala/054_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/055.jpg", thumb: "assets/projects/alapala/055_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/056.jpg", thumb: "assets/projects/alapala/056_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/057.jpg", thumb: "assets/projects/alapala/057_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/058.jpg", thumb: "assets/projects/alapala/058_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/059.jpg", thumb: "assets/projects/alapala/059_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/060.jpg", thumb: "assets/projects/alapala/060_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/061.jpg", thumb: "assets/projects/alapala/061_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/062.jpg", thumb: "assets/projects/alapala/062_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/063.jpg", thumb: "assets/projects/alapala/063_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/064.jpg", thumb: "assets/projects/alapala/064_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/065.jpg", thumb: "assets/projects/alapala/065_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/066.jpg", thumb: "assets/projects/alapala/066_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/067.jpg", thumb: "assets/projects/alapala/067_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/068.jpg", thumb: "assets/projects/alapala/068_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/069.jpg", thumb: "assets/projects/alapala/069_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/070.jpg", thumb: "assets/projects/alapala/070_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/071.jpg", thumb: "assets/projects/alapala/071_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/072.jpg", thumb: "assets/projects/alapala/072_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/073.jpg", thumb: "assets/projects/alapala/073_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/074.jpg", thumb: "assets/projects/alapala/074_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/075.jpg", thumb: "assets/projects/alapala/075_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/076.jpg", thumb: "assets/projects/alapala/076_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/077.jpg", thumb: "assets/projects/alapala/077_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/078.jpg", thumb: "assets/projects/alapala/078_t.jpg", group: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" }, caption: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" } },
        { type: "image", src: "assets/projects/alapala/079.jpg", thumb: "assets/projects/alapala/079_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/080.jpg", thumb: "assets/projects/alapala/080_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/081.jpg", thumb: "assets/projects/alapala/081_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/082.jpg", thumb: "assets/projects/alapala/082_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/083.jpg", thumb: "assets/projects/alapala/083_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/084.jpg", thumb: "assets/projects/alapala/084_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/085.jpg", thumb: "assets/projects/alapala/085_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/086.jpg", thumb: "assets/projects/alapala/086_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/087.jpg", thumb: "assets/projects/alapala/087_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/088.jpg", thumb: "assets/projects/alapala/088_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/089.jpg", thumb: "assets/projects/alapala/089_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/090.jpg", thumb: "assets/projects/alapala/090_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/091.jpg", thumb: "assets/projects/alapala/091_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/092.jpg", thumb: "assets/projects/alapala/092_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/093.jpg", thumb: "assets/projects/alapala/093_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/094.jpg", thumb: "assets/projects/alapala/094_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/095.jpg", thumb: "assets/projects/alapala/095_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/096.jpg", thumb: "assets/projects/alapala/096_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/097.jpg", thumb: "assets/projects/alapala/097_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/098.jpg", thumb: "assets/projects/alapala/098_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/099.jpg", thumb: "assets/projects/alapala/099_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/100.jpg", thumb: "assets/projects/alapala/100_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/101.jpg", thumb: "assets/projects/alapala/101_t.jpg", group: { tr: "Endonezya", en: "Indonesia" }, caption: { tr: "Endonezya", en: "Indonesia" } },
        { type: "image", src: "assets/projects/alapala/102.jpg", thumb: "assets/projects/alapala/102_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/103.jpg", thumb: "assets/projects/alapala/103_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/104.jpg", thumb: "assets/projects/alapala/104_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/105.jpg", thumb: "assets/projects/alapala/105_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/106.jpg", thumb: "assets/projects/alapala/106_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/107.jpg", thumb: "assets/projects/alapala/107_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/108.jpg", thumb: "assets/projects/alapala/108_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/109.jpg", thumb: "assets/projects/alapala/109_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/110.jpg", thumb: "assets/projects/alapala/110_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/111.jpg", thumb: "assets/projects/alapala/111_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/112.jpg", thumb: "assets/projects/alapala/112_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/113.jpg", thumb: "assets/projects/alapala/113_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/114.jpg", thumb: "assets/projects/alapala/114_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/115.jpg", thumb: "assets/projects/alapala/115_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/116.jpg", thumb: "assets/projects/alapala/116_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/117.jpg", thumb: "assets/projects/alapala/117_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/118.jpg", thumb: "assets/projects/alapala/118_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/119.jpg", thumb: "assets/projects/alapala/119_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/120.jpg", thumb: "assets/projects/alapala/120_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/121.jpg", thumb: "assets/projects/alapala/121_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/122.jpg", thumb: "assets/projects/alapala/122_t.jpg", group: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" }, caption: { tr: "Çelyabinsk, Rusya", en: "Chelyabinsk, Russia" } },
        { type: "image", src: "assets/projects/alapala/123.jpg", thumb: "assets/projects/alapala/123_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/124.jpg", thumb: "assets/projects/alapala/124_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/125.jpg", thumb: "assets/projects/alapala/125_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/126.jpg", thumb: "assets/projects/alapala/126_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/127.jpg", thumb: "assets/projects/alapala/127_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/128.jpg", thumb: "assets/projects/alapala/128_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/129.jpg", thumb: "assets/projects/alapala/129_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/130.jpg", thumb: "assets/projects/alapala/130_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/131.jpg", thumb: "assets/projects/alapala/131_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/132.jpg", thumb: "assets/projects/alapala/132_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/133.jpg", thumb: "assets/projects/alapala/133_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/134.jpg", thumb: "assets/projects/alapala/134_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/135.jpg", thumb: "assets/projects/alapala/135_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/136.jpg", thumb: "assets/projects/alapala/136_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/137.jpg", thumb: "assets/projects/alapala/137_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/138.jpg", thumb: "assets/projects/alapala/138_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/139.jpg", thumb: "assets/projects/alapala/139_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/140.jpg", thumb: "assets/projects/alapala/140_t.jpg", group: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" }, caption: { tr: "Lagos, Nijerya", en: "Lagos, Nigeria" } },
        { type: "image", src: "assets/projects/alapala/141.jpg", thumb: "assets/projects/alapala/141_t.jpg", group: { tr: "Tahran, İran", en: "Tehran, Iran" }, caption: { tr: "Tahran, İran", en: "Tehran, Iran" } },
        { type: "image", src: "assets/projects/alapala/142.jpg", thumb: "assets/projects/alapala/142_t.jpg", group: { tr: "Tahran, İran", en: "Tehran, Iran" }, caption: { tr: "Tahran, İran", en: "Tehran, Iran" } },
        { type: "image", src: "assets/projects/alapala/143.jpg", thumb: "assets/projects/alapala/143_t.jpg", group: { tr: "Tahran, İran", en: "Tehran, Iran" }, caption: { tr: "Tahran, İran", en: "Tehran, Iran" } },
        { type: "image", src: "assets/projects/alapala/144.jpg", thumb: "assets/projects/alapala/144_t.jpg", group: { tr: "Tahran, İran", en: "Tehran, Iran" }, caption: { tr: "Tahran, İran", en: "Tehran, Iran" } },
        { type: "image", src: "assets/projects/alapala/145.jpg", thumb: "assets/projects/alapala/145_t.jpg", group: { tr: "Tahran, İran", en: "Tehran, Iran" }, caption: { tr: "Tahran, İran", en: "Tehran, Iran" } },
        { type: "image", src: "assets/projects/alapala/146.jpg", thumb: "assets/projects/alapala/146_t.jpg", group: { tr: "Tahran, İran", en: "Tehran, Iran" }, caption: { tr: "Tahran, İran", en: "Tehran, Iran" } },
        { type: "image", src: "assets/projects/alapala/147.jpg", thumb: "assets/projects/alapala/147_t.jpg", group: { tr: "Tahran, İran", en: "Tehran, Iran" }, caption: { tr: "Tahran, İran", en: "Tehran, Iran" } },
        { type: "image", src: "assets/projects/alapala/148.jpg", thumb: "assets/projects/alapala/148_t.jpg", group: { tr: "Tahran, İran", en: "Tehran, Iran" }, caption: { tr: "Tahran, İran", en: "Tehran, Iran" } },
        { type: "image", src: "assets/projects/alapala/149.jpg", thumb: "assets/projects/alapala/149_t.jpg", group: { tr: "Tahran, İran", en: "Tehran, Iran" }, caption: { tr: "Tahran, İran", en: "Tehran, Iran" } },
        { type: "image", src: "assets/projects/alapala/150.jpg", thumb: "assets/projects/alapala/150_t.jpg", group: { tr: "Tahran, İran", en: "Tehran, Iran" }, caption: { tr: "Tahran, İran", en: "Tehran, Iran" } }
      ],
      name: { tr: "Anahtar teslim un fabrikaları", en: "Turn-key flour mills" },
      place: { tr: "BAE, Sudan, Endonezya, Rusya", en: "UAE, Sudan, Indonesia, Russia" },
      client: "Astarta FZC · Royal Mills · Mayora Group", epc: "Alapala Group",
      employer: "Alapala Group",                 // o dönemde çalıştığım şirket (kartta görevin önünde)
      // Endonezya ve Sudan'a proje müdürü olarak gitti; diğer sahalarda superintendent
      role: { tr: "Proje Müdürü (Endonezya, Sudan) · Construction & Commissioning Superintendent", en: "Project Manager (Indonesia, Sudan) · Construction & Commissioning Superintendent" },
      tags: ["mechanical", "commissioning", "e2e", "initiation", "client", "team", "bizdev", "planning", "progmeas", "cost", "procedures"],
      scope: {
        tr: [
          "Astarta un fabrikası, Dubai (BAE)",
          "Günde 600 ton kapasiteli un fabrikası ve 4 × 5.000 tonluk hububat siloları, Royal Mills, Hartum (Sudan)",
          "Günde 500 ton kapasiteli un fabrikası, Mayora Group, Cilegon, Java (Endonezya)",
          "Çelyabinsk (Rusya) projesi",
          "Haftalık ilerleme, bütçe ve kazanılmış değer raporlaması; kaynak planlaması; müşteri ve şirket yönetimiyle iletişim",
          "İran, Peru, BAE, Nijerya, Sudan, Rusya ve Endonezya'da satış teknik servisi",
          "Proje ekibinin kurulması ve düzenli değerlendirme toplantıları; şirket prosedürlerine uyum"
        ],
        en: [
          "Astarta flour mill, Dubai (UAE)",
          "600 t/day flour mill and 4 × 5,000 t grain silos, Royal Mills, Khartoum (Sudan)",
          "500 t/day flour mill, Mayora Group, Cilegon, Java (Indonesia)",
          "Chelyabinsk project (Russia)",
          "Weekly reporting of progress, budget and earned value; resource planning; communication with clients and company directors",
          "Technical sales support in Iran, Peru, the UAE, Nigeria, Sudan, Russia and Indonesia",
          "Built the project team and ran regular review sessions; compliance with company procedures"
        ]
      }
    },
    {
      id: "rup", cat: "refinery", years: "2012 – 2014", cc: "TR",
      start: "2012-06", end: "2014-02",                 // yıl-ay (CV v14.8.1)
      loc: { lat: 40.759594, lon: 29.762, approx: false,   // 40°45'34.54"N 29°45'43.20"E
             label: { tr: "Tüpraş İzmit Rafinerisi", en: "Tüpraş İzmit Refinery" } },
      // Fotoğraflar: Site_Medya/10_tupras-rup; 18-19: PDF çizimlerden kırpılmış görünümler (antet, numara, isim yok; kullanıcı onayı 2026-12-13)
      media: [
        { type: "image", src: "assets/projects/rup/01.jpg", thumb: "assets/projects/rup/01_t.jpg", caption: { tr: "Şantiyenin yukarıdan görünümü", en: "The site from above" } },
        { type: "image", src: "assets/projects/rup/02.jpg", thumb: "assets/projects/rup/02_t.jpg", caption: { tr: "Şantiye ve İzmit Körfezi", en: "The site and the Gulf of İzmit" } },
        { type: "image", src: "assets/projects/rup/03.jpg", thumb: "assets/projects/rup/03_t.jpg", caption: { tr: "Baca montajı, iskele ile", en: "Stack erection with scaffolding" } },
        { type: "image", src: "assets/projects/rup/04.jpg", thumb: "assets/projects/rup/04_t.jpg", caption: { tr: "Coker ünitesinde portal vinç montajı ve ağır kaldırma vinçleri", en: "Coker unit gantry crane erection and heavy-lift cranes" } },
        { type: "image", src: "assets/projects/rup/05.jpg", thumb: "assets/projects/rup/05_t.jpg", caption: { tr: "Pipe rack ve çelik yapılar", en: "Pipe racks and steel structures" } },
        { type: "image", src: "assets/projects/rup/06.jpg", thumb: "assets/projects/rup/06_t.jpg", caption: { tr: "Pipe rack ve ekipman alanı", en: "Pipe racks and the equipment area" } },
        { type: "image", src: "assets/projects/rup/07.jpg", thumb: "assets/projects/rup/07_t.jpg", caption: { tr: "Ünitelerin yukarıdan görünümü", en: "The units from above" } },
        { type: "image", src: "assets/projects/rup/08.jpg", thumb: "assets/projects/rup/08_t.jpg", caption: { tr: "Çelik yapılar ve kaldırma vinçleri", en: "Steel structures and lifting cranes" } },
        { type: "image", src: "assets/projects/rup/09.jpg", thumb: "assets/projects/rup/09_t.jpg", caption: { tr: "Coker ünitesinin portal vinç montajı", en: "Gantry crane erection at the coker unit" } },
        { type: "image", src: "assets/projects/rup/10.jpg", thumb: "assets/projects/rup/10_t.jpg", caption: { tr: "Heater çelik yapısı ve platformlar", en: "Heater steelwork and platforms" } },
        { type: "image", src: "assets/projects/rup/11.jpg", thumb: "assets/projects/rup/11_t.jpg", caption: { tr: "Tamamlanan üniteler", en: "Completed units" } },
        { type: "image", src: "assets/projects/rup/12.jpg", thumb: "assets/projects/rup/12_t.jpg", caption: { tr: "Tüpraş İzmit, gece", en: "Tüpraş İzmit at night" } },
        { type: "image", src: "assets/projects/rup/13.jpg", thumb: "assets/projects/rup/13_t.jpg", caption: { tr: "Heater yapısı, gece aydınlatması", en: "Heater structure lit at night" } },
        { type: "image", src: "assets/projects/rup/14.jpg", thumb: "assets/projects/rup/14_t.jpg", caption: { tr: "Üniteler ve boru hattı", en: "Units and piping" } },
        { type: "image", src: "assets/projects/rup/15.jpg", thumb: "assets/projects/rup/15_t.jpg", caption: { tr: "Sahada vinç ve ekip", en: "Crane and crew on site" } },
        { type: "image", src: "assets/projects/rup/16.jpg", thumb: "assets/projects/rup/16_t.jpg", caption: { tr: "Şantiye, geniş açı", en: "The site, wide angle" } },
        { type: "image", src: "assets/projects/rup/17.jpg", thumb: "assets/projects/rup/17_t.jpg", caption: { tr: "Kar altında çelik montajı", en: "Steel erection in the snow" } },
        { type: "image", src: "assets/projects/rup/18.jpg", thumb: "assets/projects/rup/18_t.jpg", caption: { tr: "SRU ünitesi ana pipe rack, 3D model (temsili çizim)", en: "SRU unit main pipe rack, 3D model (representative drawing)" } },
        { type: "image", src: "assets/projects/rup/19.jpg", thumb: "assets/projects/rup/19_t.jpg", caption: { tr: "Coker ünitesi portal vinci, erişim platformları montaj çizimi (temsili)", en: "Coker unit gantry crane, access platforms assembly drawing (representative)" } }
      ],
      name: { tr: "Tüpraş Fuel Oil Dönüşüm Projesi (RUP)", en: "Tüpraş Residuum Upgrading Project (RUP)" },
      place: { tr: "İzmit, Kocaeli, Türkiye", en: "İzmit, Kocaeli, Türkiye" },
      client: "Tüpraş", epc: "Técnicas Reunidas · Taşeron / Subcontractor: Tekfen İnşaat",
      employer: "Tekfen İnşaat",                 // o dönemde çalıştığım şirket (kartta görevin önünde)
      role: { tr: "Site Supervisor", en: "Site Supervisor" },
      tags: ["heaters", "static", "rotating", "steel", "liftplan", "heavylift", "piping", "troubleshoot", "contractor", "team", "planning", "progmeas", "progctl", "material", "itp", "wps", "ms", "ptw", "punch", "mc"],
      scope: {
        tr: [
          "Sorumluluğumdaki alanda toplam 4.400 ton montaj; bunun 1.600 tonu 5 adet endüstriyel fırın",
          "Unicracking heater'larında radyant duvar, taban ve kemer montajı; yaklaşık 250 ton radyant serpantin ve 500 ton platform",
          "Amin (ARU), kükürt (SRU) ve ekşi su (SWS) ünitelerinde pipe rack, ekipman platformu ve çelik montajı",
          "İzometrik çizimlere göre 500 ton boru montajı",
          "4 saha mühendisi, 2 tekniker, 3 iş güvenliği uzmanı ve 13 formenden oluşan ekip",
          "Pompa hizalama (eksenel / radyal), şim, ankraj cıvatası ve temel kontrolleri; ekipman koruma (preservation) kayıtları",
          "Hidrotest ekibi ve QC ile test programı; test paketlerindeki punch kalemlerinin kapatılması; mekanik (tork) onayları",
          "İşverenden günlük iş izinleri; QC ile RFI hazırlığı; aylık hakediş ve haftalık iş programı"
        ],
        en: [
          "4,400 t installed under my supervision, including 5 industrial furnaces totalling 1,600 t",
          "Unicracking heaters: radiant walls, floors and arches; about 250 t of radiant coils and 500 t of platforms",
          "Pipe racks, equipment platforms and steel structures in the amine (ARU), sulphur (SRU) and sour water (SWS) units",
          "500 t of piping installed to isometric drawings",
          "Team of 4 field engineers, 2 technicians, 3 safety specialists and 13 foremen",
          "Pump alignment (axial / radial), shimming, anchor bolt and foundation checks; equipment preservation logs",
          "Test schedule with the hydrotest team and QC; cleared punch items in the test packages; mechanical (torque) clearances",
          "Daily work permits from the client; RFIs with QC; monthly progress payments and a weekly look-ahead schedule"
        ]
      }
    },
    {
      id: "mertsan", cat: "building", years: "2011 – 2012", cc: "TR",
      start: "2011-04", end: "2012-06",                 // yıl-ay (CV v14.8.1)
      // İki saha; ayrı tarih bilinmediği için ikisi de projenin tarihlerini kullanır.
      locs: [
        { lat: 39.910239, lon: 28.987122,   // 39°54'36.86"N 28°59'13.64"E
          label: { tr: "Orhaneli Devlet Hastanesi", en: "Orhaneli State Hospital" } },
        { lat: 40.211131, lon: 28.956208,   // 40°12'40.07"N 28°57'22.35"E
          label: { tr: "PTT Hizmet Binası, Bursa", en: "PTT Building, Bursa" } }
      ],
      // Fotoğraflar: Site_Medya/11_mertsan
      media: [
        { type: "image", src: "assets/projects/mertsan/01.jpg", thumb: "assets/projects/mertsan/01_t.jpg", caption: { tr: "Yangın pompası kollektörü", en: "Fire pump manifold" } },
        { type: "image", src: "assets/projects/mertsan/02.jpg", thumb: "assets/projects/mertsan/02_t.jpg", caption: { tr: "Havalandırma kanalı şaftı", en: "Ventilation duct shaft" } },
        { type: "image", src: "assets/projects/mertsan/03.jpg", thumb: "assets/projects/mertsan/03_t.jpg", caption: { tr: "Kazan dairesi", en: "Boiler room" } }
      ],
      name: { tr: "Orhaneli Devlet Hastanesi ve PTT Hizmet Binası", en: "Orhaneli State Hospital and PTT Building" },
      place: { tr: "Bursa, Türkiye", en: "Bursa, Türkiye" },
      client: { tr: "T.C. Sağlık Bakanlığı · PTT", en: "Turkish Ministry of Health · PTT" }, epc: "Mertsan Mekanik ve Taahhüt A.Ş.",
      employer: "Mertsan Mekanik ve Taahhüt",                 // o dönemde çalıştığım şirket (kartta görevin önünde)
      role: { tr: "Şantiye Şefi ve Proje Yöneticisi", en: "Construction Supervisor and Project Executive" },
      tags: ["hvac", "piping", "commissioning", "initiation", "contractor", "tenders", "contracts", "planning", "progctl", "cost"],
      scope: {
        tr: [
          "Kazan dairesi, merkezi ısıtma ve HVAC sistemlerinin hesap ve tasarımı",
          "Teknik şartnameye göre teklif hazırlığı; imalat (shop) ve as-built çizimleri",
          "İşveren ve taşeron hakedişleri; iş programı; teknik ekibin yönetimi",
          "Taşeronların iş alanları, iş programları ve arayüzlerinin koordinasyonu; günlük ve haftalık iş planları"
        ],
        en: [
          "Calculation and design of boiler rooms, central heating and HVAC systems",
          "Offers to the technical specification; shop and as-built drawings",
          "Client and subcontractor progress payments; work schedule; managing the technical staff",
          "Coordinated contractors' work areas, schedules and interfaces; daily and weekly work plans"
        ]
      }
    },
    {
      id: "misurata", cat: "marine", years: "2009 – 2011", cc: "LY",
      start: "2009-06", end: "2011-03",                 // yıl-ay (CV v14.8.1)
      loc: { lat: 32.363064, lon: 15.214161, approx: false,   // 32°21'47.03"N 15°12'50.98"E
             label: { tr: "Misurata Serbest Bölge Limanı, Libya", en: "Misurata Free Zone Port, Libya" } },
      // Zorluklar ve kriz yönetimi: CV_Competations.docx'teki notlardan (kullanıcı, 2026-12-13). Fotoğraflar gelince visual'a eklenecek.
      cases: [
        { year: "2009",
          title: { tr: "Kazık imalatı: dar saha, yetişmeyen program", en: "Pile fabrication: no space, no time" },
          result: { tr: "7 ay erken bitti", en: "7 months early" },
          situation: { tr: "Limanın 1.220 mm çaplı çelik boru kazıkları sahada imal ediliyordu ve imalat %16'daydı. 150 m'lik portal vinç alanı ile 2 kaynak kabini yetmiyordu; iki gemi daha boru getiriyordu ve sahilde depolama yeri kalmamıştı.",
                       en: "The port's 1,220 mm steel pipe piles were fabricated on site, and fabrication stood at 16%. The 150 m portal crane area and two welding booths were not enough; two more ships were bringing pipe and there was no storage space left on the quay." },
          action: { tr: "Maliyet etkisini hesaplayıp portal vinç raylarını beton temeliyle bir haftada 50 m uzattım; bunun için bir yapının yıkılması gerekti. Bütçeyi aşan bu kararın riskini üstlendim. Boruları döndüren makaralı 3 yeni kaynak kabini kurduk ve kalite ekibiyle deneyimli fitter'lardan yeni kaynakçılar kalifiye ettik.",
                    en: "I worked out the cost impact and extended the portal crane rails by 50 m, on a concrete foundation, within a week; a building had to come down for it. I took on the risk of a decision that went over budget. We added three welding booths with pipe rollers, and with the quality team we qualified new welders from experienced fitters." },
          outcome: { tr: "48 m'lik, 2 dikişli 696 kazık 3 ayda imal edildi ve iş plandan 7 ay önce bitti. Ek maliyeti zaman kazancı karşıladı; işveren bize yeni bir iş verdi.",
                     en: "696 piles, each 48 m with two joints, were fabricated in three months and the work finished seven months ahead of plan. The time saved paid for the extra cost, and the client awarded us a new scope." },
          visual: { type: "facts", items: [
            { n: "2 → 5", l: { tr: "kaynak kabini", en: "welding booths" } },
            { n: "+50 m", l: { tr: "portal vinç rayı", en: "portal crane rail" } },
            { n: "696", l: { tr: "kazık, 3 ayda", en: "piles in 3 months" } },
            { n: "7 ay", l: { tr: "erken teslim", en: "early completion" } } ] } },
        { year: "2010",
          title: { tr: "Paletli vincin paletleri sahada yenilendi", en: "Crawler crane tracks rebuilt on site" },
          result: { tr: "Teklifin %25'i maliyetle", en: "At 25% of the quoted cost" },
          situation: { tr: "Sahadaki paletli vincin paletlerinin yaklaşık %70'i hasarlıydı. Değişim teklifi, ABD'den gelecek parçaların gümrük sorunlarıyla birlikte neredeyse yeni bir vinç fiyatındaydı. Sahada yalnız 3 vinç vardı ve ülkedeki belirsizlik yüzünden yeni vinç getirilemiyordu; üstelik dolgu için taş bloklar gelmeye başlamıştı.",
                       en: "About 70% of the track pads on the site's crawler crane were damaged. The replacement quote, with customs problems for parts from the US, was close to the price of a new crane. There were only three cranes on site and no way to bring in another, and the rock for the breakwater fill had started to arrive." },
          action: { tr: "Sahada onarımın maliyetini çıkarıp yönetime sunduk. Bakım bölümü de bendeydi: paletleri hızla söktük, kalite bölümüyle gereksinimleri belirledik, malzemeyi hemen tedarik ettik ve erimiş kenarları kaynakla onarıp yeni parçalar imal ettik.",
                    en: "We costed a site repair and put it to management. I also ran the maintenance department: we stripped the tracks fast, set the requirements with the quality department, sourced material at once, rebuilt the melted edges by welding and fabricated new pieces." },
          outcome: { tr: "Onarım, vinç firmasının teklifinin %25'ine tamamlandı ve vinç dolgunun en kritik döneminde çalışmaya devam etti. Yönetimden takdir belgesi aldık.",
                     en: "The repair was done at 25% of the crane company's quote and the crane kept working through the most critical stage of the fill. Management gave us a certificate of appreciation." },
          visual: { type: "facts", items: [
            { n: "%70", l: { tr: "hasarlı palet", en: "damaged track pads" } },
            { n: "3", l: { tr: "sahadaki vinç", en: "cranes on site" } },
            { n: "%25", l: { tr: "teklife göre maliyet", en: "of the quoted cost" } } ] } },
        { year: "2011",
          title: { tr: "İç savaşta 2.000 kişinin tahliyesi", en: "Evacuating 2,000 people in the civil war" },
          result: { tr: "2.000 kişi tahliye edildi", en: "2,000 people evacuated" },
          situation: { tr: "Libya'da iç savaş başladığında şantiyede ve kentte çok sayıda çalışanımız vardı ve güvenlik hızla bozuluyordu.",
                       en: "When the civil war broke out in Libya, many of our people were on site and in the city, and security was falling apart fast." },
          action: { tr: "Şantiyenin çevresini konteynerlerle bir kale gibi kapattık. Kent merkezinde zor durumda kalanları almaya gittik. Tahliyeyi T.C. Dışişleri Bakanlığı ile birlikte organize ettik.",
                    en: "We closed off the site with shipping containers like a fort, went into the city centre to bring out people caught in difficult situations, and organized the evacuation together with the Turkish Ministry of Foreign Affairs." },
          outcome: { tr: "2.000 kişi 38 saatlik bir feribot yolculuğuyla Akdeniz'i geçti. Türk vatandaşları evlerine ulaştı; yabancı çalışanlar uçuşları ayarlanana kadar otelde kaldı.",
                     en: "2,000 people crossed the Mediterranean on a 38-hour ferry trip. Turkish citizens travelled on to their homes, and foreign staff stayed in hotels until their flights were arranged." },
          visual: { type: "timeline", steps: [
            { tr: "Çatışmalar başlar, güvenlik bozulur", en: "Fighting starts, security collapses" },
            { tr: "Şantiye konteynerlerle kapatılır", en: "Site closed off with containers" },
            { tr: "Kentte kalanlar şantiyeye alınır", en: "People in the city brought to site" },
            { tr: "Dışişleri ile tahliye planı", en: "Evacuation planned with Foreign Affairs" },
            { tr: "38 saatlik feribot yolculuğu", en: "38-hour ferry crossing" },
            { tr: "Herkes evine ya da otele", en: "Everyone home or to a hotel" } ] } }
      ],
      // Fotoğraflar kullanıcının dosya numarası sırasıyla (Site_Medya/misurata)
      media: [
        { type: "image", src: "assets/projects/misurata/01.jpg", thumb: "assets/projects/misurata/01_t.jpg", caption: { tr: "Paletleri sahada yenilenen paletli vinç", en: "The crawler crane whose tracks were rebuilt on site" } },
        { type: "image", src: "assets/projects/misurata/02.jpg", thumb: "assets/projects/misurata/02_t.jpg", caption: { tr: "Kazık boruları stok sahasında", en: "Pile pipes in the stock yard" } },
        { type: "image", src: "assets/projects/misurata/03.jpg", thumb: "assets/projects/misurata/03_t.jpg", caption: { tr: "Misurata, 2011", en: "Misurata, 2011" } },
        { type: "image", src: "assets/projects/misurata/04.jpg", thumb: "assets/projects/misurata/04_t.jpg", caption: { tr: "Çatışmalarda hasar gören bir bina, Misurata", en: "A building damaged in the fighting, Misurata" } },
        { type: "image", src: "assets/projects/misurata/05.jpg", thumb: "assets/projects/misurata/05_t.jpg", caption: { tr: "Leptis Magna antik kenti, Libya", en: "Leptis Magna ancient city, Libya" } },
        { type: "image", src: "assets/projects/misurata/06.jpg", thumb: "assets/projects/misurata/06_t.jpg", caption: { tr: "Leptis Magna antik kenti, Libya", en: "Leptis Magna ancient city, Libya" } },
        { type: "image", src: "assets/projects/misurata/07.jpg", thumb: "assets/projects/misurata/07_t.jpg", caption: { tr: "Leptis Magna antik kentinde", en: "At Leptis Magna" } },
        { type: "image", src: "assets/projects/misurata/08.jpg", thumb: "assets/projects/misurata/08_t.jpg", caption: { tr: "Rıhtım dolgusu ve liman", en: "Quay fill and the port" } },
        { type: "image", src: "assets/projects/misurata/09.jpg", thumb: "assets/projects/misurata/09_t.jpg", caption: { tr: "Çakılmış kazıklar ve rıhtım hattı", en: "Driven piles along the quay line" } }
      ],
      name: { tr: "Misurata Serbest Bölge Liman ve Konteyner Terminali", en: "Misurata Free Zone Yard and Container Terminal" },
      place: { tr: "Misurata, Libya", en: "Misurata, Libya" },
      client: { tr: "Misurata Serbest Bölgesi", en: "Misurata Free Zone" }, epc: "TML İnşaat",
      employer: "TML İnşaat",                 // o dönemde çalıştığım şirket (kartta görevin önünde)
      role: { tr: "Mekanik Bölüm Şefi", en: "Mechanical Department Lead" },
      tags: ["mechanical", "planning", "progmeas", "progctl", "tenders", "cost", "iso"],
      scope: {
        tr: [
          "Kalıp ve imalat tasarımı; maliyet, adam-saat ve teklif hazırlığı",
          "Saha imalat programı; 3 haftalık look-ahead ve günlük ilerleme raporları",
          "ISO, OHSAS, çevre ve iş güvenliği kurallarına uygun çalışma; hakediş hazırlığı"
        ],
        en: [
          "Formwork and fabrication design; cost, man-hour and offer preparation",
          "Site fabrication schedule; 3-week look-ahead and daily progress reports",
          "Work to ISO, OHSAS, environmental and safety rules; progress payment preparation"
        ]
      }
    },
    {
      id: "ozdirenc", cat: "manufacturing", years: "2008 – 2009", cc: "TR",
      start: "2008-09", end: "2009-05",                 // yıl-ay (2019 CV)
      loc: { lat: 40.225236, lon: 28.956122, approx: false,   // 40°13'30.85"N 28°57'22.04"E
             label: { tr: "Özdirenç, Bursa", en: "Özdirenç, Bursa" } },
      name: { tr: "Endüstriyel güç direnci üretimi", en: "Industrial power resistor manufacturing" },
      place: { tr: "Bursa, Türkiye", en: "Bursa, Türkiye" },
      epc: "Özdirenç Endüstriyel Güç Dirençleri Ltd. Şti.",
      employer: "Özdirenç Endüstriyel Güç Dirençleri",                 // o dönemde çalıştığım şirket (kartta görevin önünde)
      role: { tr: "Montaj ve İmalat Mühendisi", en: "Assembly and Manufacturing Engineer" },
      tags: ["mechanical", "material"],
      scope: {
        tr: ["Üretim malzemelerinin seçimi ve satın alınması; son ürün testleri; üretim planlaması"],
        en: ["Selection and purchasing of production materials; final product testing; production planning"]
      }
    }
  ],

  /* ---------- Uzmanlık ---------- */
  // tag: projelerdeki "tags" ile eşleşirse konu tıklanabilir olur ve projeleri filtreler
  skills: [
    {
      title: { tr: "Montaj ve Devreye Alma", en: "Construction & Commissioning" },
      items: [
        { tr: "Planlı Duruşlar (Turnaround)", en: "Turnarounds", tag: "turnaround" },
        { tr: "Erken Teslim / Program Toparlama", en: "Early Completion / Schedule Recovery", tag: "early" },
        { tr: "Fired Heaters", en: "Fired Heaters", tag: "heaters" },
        { tr: "Statik Ekipman", en: "Static Equipment", tag: "static" },
        { tr: "Dönen Ekipman", en: "Rotating Equipment", tag: "rotating" },
        { tr: "Çelik Konstrüksiyon", en: "Steel Structures", tag: "steel" },
        { tr: "Kaldırma Planları", en: "Lifting Plans", tag: "liftplan" },
        { tr: "Ağır Kaldırma", en: "Heavy Lifting", tag: "heavylift" },
        { tr: "Boru İmalatı ve Montajı", en: "Piping Fabrication & Erection", tag: "piping" },
        { tr: "Devreye Alma", en: "Commissioning", tag: "commissioning" },
        { tr: "Riser Yeniden Sertifikalandırma", en: "Riser Recertification", tag: "riser" },
        { tr: "Arıza Tespiti ve Çözümü (Troubleshooting)", en: "Troubleshooting", tag: "troubleshoot" }
      ]
    },
    {
      title: { tr: "Proje Yönetimi", en: "Project Management" },
      items: [
        { tr: "Uçtan Uca Proje Yürütme", en: "End-to-End Execution", tag: "e2e" },
        { tr: "Proje Başlatma ve Planlama", en: "Project Initiation & Planning", tag: "initiation" },
        { tr: "İşveren İlişkileri", en: "Client Relations", tag: "client" },
        { tr: "Taşeron Yönetimi", en: "Contractor Management", tag: "contractor" },
        { tr: "Ekip Kurma", en: "Team Building", tag: "team" },
        { tr: "CAPEX", en: "CAPEX", tag: "capex" },
        { tr: "OPEX", en: "OPEX", tag: "opex" },
        { tr: "İş Geliştirme", en: "Business Development", tag: "bizdev" },
        { tr: "İhaleler ve Teklifler", en: "Tenders & Quotations", tag: "tenders" },
        { tr: "Sözleşmeler", en: "Contracts", tag: "contracts" },
        { tr: "Sistem Oluşturma", en: "System Generation", tag: "system" },
        { tr: "Lessons Learned", en: "Lessons Learned", tag: "lessons" }
      ]
    },
    {
      title: { tr: "Proje Kontrol", en: "Project Controls" },
      items: [
        { tr: "İş Programı (Scheduling)", en: "Scheduling", tag: "planning" },
        { tr: "İlerleme Ölçümü", en: "Progress Measurement", tag: "progmeas" },
        { tr: "İlerleme Kontrolü", en: "Progress Control", tag: "progctl" },
        { tr: "Risk Kaydı (Risk Register)", en: "Risk Register", tag: "risk" },
        { tr: "Risk Azaltma Planları", en: "Mitigation Plans", tag: "mitigation" },
        { tr: "SIMOPS", en: "SIMOPS", tag: "simops" },
        { tr: "KPI Belirleme", en: "Defining KPIs", tag: "kpidef" },
        { tr: "KPI Atama", en: "Assigning KPIs", tag: "kpiassign" },
        { tr: "Maliyet Kontrolü", en: "Cost Control", tag: "cost" },
        { tr: "Kâr / Zarar Analizi", en: "Profit & Loss Analysis", tag: "pnl" },
        { tr: "Malzeme ve Lojistik Takibi", en: "Material & Logistics Tracking", tag: "material" }
      ]
    },
    {
      title: { tr: "Standartlar ve Kalite", en: "Standards & Quality" },
      items: [
        { tr: "API Standartları: Tasarım Atıflarından Saha Uygulamasına", en: "API Standards: From Design References to Site Practice", tag: "api" },
        { tr: "ITP", en: "ITP", tag: "itp" },
        { tr: "WPS", en: "WPS", tag: "wps" },
        { tr: "Method Statement'lar", en: "Method Statements", tag: "ms" },
        { tr: "Prosedürler", en: "Procedures", tag: "procedures" },
        { tr: "İş İzni Sistemi (PTW)", en: "PTW System", tag: "ptw" },
        { tr: "Punch List'ler", en: "Punch Lists", tag: "punch" },
        { tr: "Mekanik Tamamlama", en: "Mechanical Completion", tag: "mc" },
        { tr: "ISO", en: "ISO", tag: "iso" }
      ]
    },
    {
      // Sertifikalar ve başarı belgeleri hazır olunca bu karta eklenecek.
      title: { tr: "Diller ve Dijital Araçlar", en: "Languages & Digital Tools" },
      items: [
        { tr: "Türkçe – Ana Dil", en: "Turkish – Native" },
        { tr: "İngilizce – İleri", en: "English – Advanced" },
        { tr: "MS Office", en: "MS Office" },
        { tr: "MS Project", en: "MS Project" },
        { tr: "AutoCAD · Tekla · Navisworks (Model İnceleme, Sahada Hızlı Düzeltme)", en: "AutoCAD · Tekla · Navisworks (Model Review, Site Mark-Ups)" },
        { tr: "AI Destekli, Uçtan Uca Sistem Tasarımı", en: "AI-Assisted End-to-End System Design", tag: "ai" },
        { tr: "Offshore Bakıma Özel ERP: Riser Modülü, CBM (Durum Bazlı Bakım)", en: "Tailor-Made ERP for Offshore Maintenance: Riser Module, CBM (Condition-Based Maintenance)", tag: "erp" }
      ]
    }
  ],

  /* ---------- Deneyim (yeniden eskiye) ---------- */
  // Sondaj gemisi 5 yıllık SPS animasyonu (Deneyim'den sonra, heater'dan önce). Adımlar L3 SPS planının
  // kritik yolundan derlendi; gemi adı, müşteri, doküman numarası ve tarihler bilerek yok.
  ship: {
    bop: {
      landed: { tr: "Rıhtıma indirildi", en: "Landed on the quay" },
      strip: { tr: "Söküm ve bakım", en: "Strip-down and maintenance" },
      ctrl: { tr: "Kontrol sistemi ve ön devreye alma", en: "Control system and pre-commissioning" },
      test: { tr: "Yüzey testi, gemiye dönüş", en: "Surface test, back on board" }
    },
    chain: [{ tr: "Yedek → #1", en: "Spare → #1" }, "#1 → #6", "#6 → #4", "#4 → #2", "#2 → #5", "#5 → #3"],
    steps: [
      { name: { tr: "Hazırlık", en: "Preparation" },
        text: { tr: "Yazılım yedekleri alınır. Drill floor'daki drill pipe ve el ekipmanları indirilir, tanklar temizlenip muayene edilir.",
                en: "Software is backed up. Drill pipe and handling equipment come off the drill floor, and the tanks are cleaned and inspected." } },
      { name: { tr: "BOP ve LMRP gemiden iner", en: "BOP and LMRP off the rig" },
        text: { tr: "BOP ve LMRP iskele tarafından rıhtıma indirilir. Bakımları gemideki işlerle paralel yürür.",
                en: "The BOP and LMRP are lifted off to the quay from the port side. Their maintenance runs in parallel with the work on board." } },
      { name: { tr: "Load path sökümü", en: "Load path removal" },
        text: { tr: "Tension ring, top drive, traveling block ve fingerboard'lar sökülür. Sheave cluster ile CMC ve AHC silindirleri atölyeye gider.",
                en: "The tension ring, top drive, traveling block and fingerboards come out. The sheave cluster and the CMC and AHC cylinders go to the workshop." } },
      { name: { tr: "Gövde", en: "Hull" },
        text: { tr: "Sea chest'ler izole edilip temizlenir, bottom plug'lar kontrol edilir. Gövdenin sualtı muayenesi (UWILD) yapılır.",
                en: "The sea chests are isolated and cleaned and the bottom plugs inspected. The hull gets its underwater inspection (UWILD)." } },
      { name: { tr: "Thruster overhaul", en: "Thruster overhaul" },
        text: { tr: "Altı thruster sırayla overhaul edilir. Yedek ünite ilk yuvaya takılır; sökülen her thruster overhaul edilip sıradaki yuvaya gider.",
                en: "The six thrusters are changed one by one. The capital spare goes into the first slot; each thruster that comes out is overhauled and goes into the next slot." } },
      { name: { tr: "Sondaj ekipmanı", en: "Drilling equipment" },
        text: { tr: "Drawworks overhaul edilip test edilir, choke & kill manifold yenilenir, drill floor substructure değiştirilir. Hydraracker'lar elden geçirilir.",
                en: "The drawworks is overhauled and tested, the choke and kill manifold replaced and the drill floor substructure renewed. The hydrarackers are overhauled." } },
      { name: { tr: "Vinçler", en: "Cranes" },
        text: { tr: "Dört knuckle boom vinç sırayla COS kapsamında bakımdan geçer ve upgrade edilir.",
                en: "The four knuckle boom cranes go through their COS scope with upgrades, one after another." } },
      { name: { tr: "Elektrik", en: "Electrical" },
        text: { tr: "Galley ve yaşam mahallinin LV panoları upgrade edilir.",
                en: "The LV switchboards for the galley and accommodation are upgraded." } },
      { name: { tr: "Geri montaj, BOP dönüşü", en: "Reinstallation, BOP back on board" },
        text: { tr: "Sheave cluster, yedek traveling block ve top drive, yeni drill line ve bakımlı fingerboard'lar takılır. BOP ve LMRP gemiye geri alınır, ön devreye alma ve yüzey testleri yapılır.",
                en: "The sheave cluster, the spare traveling block and top drive, a new drill line and the overhauled fingerboards go in. The BOP and LMRP come back on board for pre-commissioning and surface tests." } },
      { name: { tr: "Entegrasyon ve deniz testi", en: "Integration and sea trials" },
        text: { tr: "Load path BOP ağırlığıyla birlikte tüm sistemlerle test edilir. Ardından gemi deniz testine çıkar.",
                en: "The whole rig is integrated and tested, including the load path with the BOP weight. Then the ship goes out for sea trials." } }
    ]
  },

  // ŞİMDİLİK SİTEDE YOK (2026-12-06): kullanıcı adımlarda eksikler olduğunu söyledi, daha fazla ayrıntı verecek.
  // index.html'deki #riser bölümü kaldırıldı; kod (riserSVG, renderRiser) ve CSS (.rs-*) yeniden kullanılmak üzere duruyor.
  // Riser yeniden sertifikalandırma animasyonu (heater'dan önce). Adım sırası Mod Offshore sitesindeki
  // riser bakım akışıyla aynı; izometrik çizim temsili. Not, Mod Offshore sitesindeki yaklaşımdan özetlendi.
  riser: {
    parts: {
      buoyancy: { tr: "BUOYANCY MODÜLLERİ", en: "BUOYANCY MODULES" },
      weld: { tr: "KAYNAK BÖLGESİ", en: "WELD ZONE" },
      aux: { tr: "YARDIMCI HATLAR", en: "AUXILIARY LINES" },
      joint: { tr: "RİSER JOINT", en: "RISER JOINT" }
    },
    vision: {
      title: { tr: "Mod Offshore'un yaklaşımı", en: "Mod Offshore's approach" },
      text: { tr: "Riser bakımını, hizmet verdiği offshore operasyonun hemen yanında, Filyos Limanı'nda yapmak. Filyos, Türkiye'nin Karadeniz doğal gaz projesinin karadaki üssü; ekip ve ekipman gemi ile tesis arasında uzun kara taşıması olmadan gidip gelir. İşler Oil States Industries ortaklığıyla yürütülür; kumlama ve kaplama dahil tüm kapsam tek elden yönetilir, müşteri için sorumluluk tek noktada kalır.",
              en: "Maintain the risers right next to the offshore operation they serve, at Filyos Port, the onshore base of Türkiye's Black Sea gas project. Crews and equipment move between ship and facility without long road transport. The work is done in partnership with Oil States Industries, and the full scope, blasting and coating included, is managed in-house, so the client has a single point of responsibility." }
    },
    steps: [
      { name: { tr: "Söküm", en: "Disassembly" },
        text: { tr: "Buoyancy modülleri, clamp'ler ve aksesuarlar sökülür; joint'in her bileşenine erişilir.",
                en: "Buoyancy modules, clamps and fittings come off so every part of the joint can be reached." } },
      { name: { tr: "UHP yıkama", en: "UHP washing" },
        text: { tr: "Ultra yüksek basınçlı su, deniz kabuklarını ve eski birikintileri temizler.",
                en: "Ultra-high-pressure water strips marine growth and old deposits." } },
      { name: { tr: "Kumlama", en: "Blasting" },
        text: { tr: "Yüzeyler çıplak çeliğe kadar kumlanır ve muayeneye hazır hale gelir.",
                en: "Surfaces are blasted back to bare steel, ready for inspection." } },
      { name: { tr: "NDT", en: "NDT" },
        text: { tr: "Kaynaklar ve kritik bölgeler tahribatsız muayeneden (UT, MT) geçer, bulgular kayda alınır.",
                en: "Welds and critical areas go through non-destructive testing (UT, MT) and the findings are recorded." } },
      { name: { tr: "Kaynak onarımı", en: "Weld repair" },
        text: { tr: "Bulgular onaylı prosedürle kaynakla onarılır ve yeniden muayene edilir.",
                en: "Findings are repaired by welding to an approved procedure and inspected again." } },
      { name: { tr: "Basınç testi", en: "Pressure testing" },
        text: { tr: "Choke, kill, booster ve hidrolik hatlar basınç testine alınır, sonuçlar kaydedilir.",
                en: "The choke, kill, booster and hydraulic lines are pressure tested and the results recorded." } },
      { name: { tr: "Kaplama", en: "Coating" },
        text: { tr: "Yeni koruyucu kaplama uygulanır.",
                en: "A new protective coating is applied." } },
      { name: { tr: "Montaj", en: "Reassembly" },
        text: { tr: "Joint yeniden toplanır: clamp'ler ve buoyancy modülleri takılıp kontrol edilir.",
                en: "The joint is rebuilt: clamps and buoyancy modules go back on and are checked." } },
      { name: { tr: "COC kayıtları", en: "COC records" },
        text: { tr: "Muayene ve test kayıtları Certificate of Conformity (COC) için derlenir; joint denize dönmeye hazırdır.",
                en: "Inspection and test records are compiled for the Certificate of Conformity (COC); the joint is ready to go back to sea." } }
    ]
  },

  // Fired heater montaj animasyonu (Uzmanlık bölümünden sonra). Adım sırası: Al-Zour CDU heater montaj
  // prosedürü ve BPCL Kochi CCR heater montaj sunumu esas alındı; çizim temsili, proje bilgisi içermez.
  heater: {
    parts: {
      radiant: { tr: "RADYANT", en: "RADIANT" },
      convection: { tr: "KONVEKSİYON", en: "CONVECTION" },
      stack: { tr: "BACA", en: "STACK" },
      burners: { tr: "BRÜLÖRLER", en: "BURNERS" }
    },
    steps: [
      { name: { tr: "Temeller ve taban", en: "Foundations and floor" },
        text: { tr: "Kaidelerin kot ve aksları kontrol edilir, farklar şimle düzeltilir. Taban taşıyıcı kolonlar dikilir, taban panelleri yerleştirilip cıvatalanır.",
                en: "Pedestal levels and axes are checked and corrected with shims. The floor support columns go up and the floor panels are set and bolted." } },
      { name: { tr: "Radyant duvarlar", en: "Radiant walls" },
        text: { tr: "Prefabrik duvar panelleri köşeden başlanarak tek tek kaldırılır. Cıvatalama, düşeylik ve diyagonal kontrolünün ardından paneller arası sızdırmazlık kaynağı yapılır, kolon altlarına grout dökülür.",
                en: "Prefabricated wall panels are lifted one by one, starting from a corner. After bolting and plumb and diagonal checks, the panels are seal welded and the column bases grouted." } },
      { name: { tr: "Merdiven ve platformlar", en: "Stairs and platforms" },
        text: { tr: "Merdiven kulesi ve radyant platformlar erkenden kurulur. Erişim güvenli olur, iskele ihtiyacı azalır.",
                en: "The stair tower and radiant platforms go up early. Access is safe and less scaffolding is needed." } },
      { name: { tr: "Refrakter", en: "Refractory lining" },
        text: { tr: "Ankrajların yeri ve tipi kontrol edilir. İç iskele kurulur ve duvarlara refrakter püskürtülür (gunning).",
                en: "Anchor positions and types are checked. Internal scaffolding goes up and the walls are lined by gunning." } },
      { name: { tr: "Radyant serpantin", en: "Radiant coil" },
        text: { tr: "Boru destekleri takılır, prefabrik serpantin spool'ları kaldırılıp yerine oturtulur. Kaynaklar RT/PT ile kontrol edilir, tube skin termokuplları takılır.",
                en: "Tube supports are installed and the prefabricated coil spools are lifted into place. Welds are checked by RT/PT and tube skin thermocouples are fitted." } },
      { name: { tr: "Tavan (arch)", en: "Arch" },
        text: { tr: "Arch panelleri yerde birleştirilir, refrakteri de yerde yapılır. Tek parça kaldırılıp duvarlara kaynatılır.",
                en: "The arch panels are bolted together and lined at grade, then lifted in one piece and welded to the walls." } },
      { name: { tr: "Konveksiyon ve breeching", en: "Convection and breeching" },
        text: { tr: "Refrakterli gelen konveksiyon modülleri ve breeching ağır kaldırma ile yerine konur. Modüller arası serpantin kaynakları ve crossover'lar tamamlanır.",
                en: "The convection modules and breeching arrive lined and go up as heavy lifts. Coil joints between modules and the crossovers are welded." } },
      { name: { tr: "Baca", en: "Stack" },
        text: { tr: "Baca parçaları platformlarıyla birlikte yerde birleştirilir ve sırayla kaldırılır. Hizalama ve düşeylik kontrol edilir.",
                en: "Stack sections are assembled at grade with their platforms and lifted in sequence. Alignment and plumb are checked." } },
      { name: { tr: "Hidrostatik test", en: "Hydrostatic test" },
        text: { tr: "Radyant ve konveksiyon serpantini birlikte basınç testine alınır. Test suyu boşaltılır, serpantin kurutulur.",
                en: "The radiant and convection coil is pressure tested as one. The test water is then drained and the coil dried." } },
      { name: { tr: "Brülörler", en: "Burners" },
        text: { tr: "İç iskele söküldükten sonra brülörler takılır, tile'lar kontrol edilir ve taban refrakteri dökülür.",
                en: "Once the internal scaffolding is out, the burners go in, the tiles are checked and the floor refractory is poured." } },
      { name: { tr: "Kurutma ve ilk ateşleme", en: "Dry-out and first fire" },
        text: { tr: "Damperler ve gözetleme kapıları kontrol edilir, duman testiyle sızdırmazlık doğrulanır. Refrakter kontrollü ısıtmayla kurutulur ve fırın devreye alınır.",
                en: "Dampers and peep doors are checked and a smoke test proves the casing is tight. The refractory is dried out under controlled heating and the heater is brought on line." } }
    ]
  },

  // Kayan logo şeridi. Dosyalar assets/logos/ (kaynak kopyaları: 012_CV.../logolar/kaynak).
  // Logolar tek renge çevrilerek gösterilir, şirket sitelerine link verilmez.
  // pending: true → onay bekliyor, şeritte gösterilmez.
  // mono: tek renkli görünüm için ayrı dosya (orijinali tek renge çevrilince okunmayan logolar). Üzerine gelince orijinal renkli dosya görünür.
  // h: piksel cinsinden sabit yükseklik (otomatik boyut yerine).
  logos: [
    { name: "Mod Offshore", file: "mod-offshore.png" },
    { name: "TP-OTC", file: "tp-otc.svg" },
    { name: "Oil States (OSI)", file: "oil-states.png" },
    { name: "Técnicas Reunidas", file: "tecnicas-reunidas.svg", h: 56 },
    { name: "Tecnimont", file: "tecnimont.svg" },
    { name: "Tekfen İnşaat", file: "tekfen.svg", mono: "tekfen-mono.svg" },
    { name: "Alapala", file: "alapala.svg" },
    { name: "SOCAR (STAR Rafineri)", file: "socar.png" },
    { name: "Tüpraş", file: "tupras.svg" },
    { name: "KNPC", file: "knpc.svg" },
    { name: "BPCL", file: "bpcl.svg", mono: "bpcl-mono.svg" },
    { name: "OQ8", file: "oq8.png" },
    { name: "Gemlik Gübre", file: "gemlik-gubre.png" },
    { name: "Wood", file: "wood.svg" }
  ],

  experience: [
    {
      company: "Mod Offshore", start: "2025", end: null,
      role: { tr: "Proje Müdürü → Bakım Operasyonları Müdürü", en: "Project Manager → Maintenance Operations Manager" },
      place: { tr: "Çaycuma, Zonguldak, Türkiye", en: "Çaycuma, Zonguldak, Türkiye" },
      notes: { tr: ["2026 – Günümüz · Bakım Operasyonları Müdürü", "2025 – 2026 · Proje Müdürü",
                    "Sondaj gemileri için bakım, riser bakımı ve reaktivasyon projeleri"],
               en: ["2026 – Present · Maintenance Operations Manager", "2025 – 2026 · Project Manager",
                    "Maintenance, riser maintenance and reactivation projects for drillships"] }
    },
    {
      company: "Técnicas Reunidas", start: "2024", end: "2024",
      role: { tr: "Construction Manager – planlı duruş projeleri", en: "Construction Manager – turnarounds" },
      place: { tr: "Kocaeli · İzmir, Türkiye", en: "Kocaeli · İzmir, Türkiye" },
      notes: {
        tr: ["Haziran – Aralık 2024 · STAR Rafinerisi, Aliağa – coker ünitesi planlı duruşu ve %30 kapasite artışı",
             "2024 ilk yarı · Tüpraş İzmit – RUP reformer fırını planlı duruşu"],
        en: ["June – December 2024 · STAR Refinery, Aliağa – coker unit turnaround and 30% capacity increase",
             "First half of 2024 · Tüpraş İzmit – RUP reformer turnaround"]
      }
    },
    {
      company: "Tecnimont", start: "2022", end: "2023",
      role: { tr: "Construction Mechanical Superintendent", en: "Construction Mechanical Superintendent" },
      place: { tr: "Gemlik, Bursa, Türkiye", en: "Gemlik, Bursa, Türkiye" },
      notes: { tr: ["Gemlik Gübre üre tesisi"], en: ["Gemlik Gübre urea plant"] }
    },
    {
      company: "Técnicas Reunidas", start: "2020", end: "2022",
      role: { tr: "Construction Mechanical Superintendent (Heaters & Reformers)", en: "Construction Mechanical Superintendent (Heaters & Reformers)" },
      place: { tr: "Duqm Rafinerisi, Umman", en: "Duqm Refinery, Oman" },
      notes: {
        tr: [
               "Fired heater ve reformerlerin API 560'a göre montajı",
               "6 forced draft ve 8 induced draft fanın API 686'ya göre montajı ve kontrolü",
               "Taşeronların HSES planı ve iş izni sistemine uyumu; method statement, risk değerlendirmesi ve JSA onayı",
               "Tie-in programı; devreye alma için sistem sistem, alan alan teslim"],
        en: [
               "Fired heaters and reformers erected to API 560",
               "Installed and inspected 6 forced draft and 8 induced draft fans to API 686",
               "Contractors' compliance with the HSES plan and permit to work; agreed method statements, risk assessments and JSAs",
               "Tie-in schedule; system-by-system, area-by-area handover for commissioning"]
      }
    },
    {
      company: "Técnicas Reunidas", start: "2018", end: "2020",
      role: { tr: "Heaters Construction Superintendent", en: "Heaters Construction Superintendent" },
      place: { tr: "BPCL Kochi Rafinerisi, Hindistan", en: "BPCL Kochi Refinery, India" },
      notes: {
        tr: [
               "CCR heater, Hot Oil Heater (HOH) ve NHT heater'ın API 560'a göre montajı",
               "Kaldırma planları; malzeme takibi ve sahaya zamanında gelmesi",
               "İşveren ve taşeronla günlük ve haftalık toplantılar; PCS ile aylık hakediş kontrolü"],
        en: [
               "CCR heater, Hot Oil Heater (HOH) and NHT heater erected to API 560",
               "Lifting plans; material tracking and on-time delivery to site",
               "Daily and weekly meetings with client and subcontractor; monthly progress payment control with the PCS"]
      }
    },
    {
      company: "Técnicas Reunidas", start: "2017", end: "2018",
      role: { tr: "Heaters Construction Supervisor", en: "Heaters Construction Supervisor" },
      place: { tr: "Al-Zour Rafinerisi, Kuveyt", en: "Al-Zour Refinery, Kuwait" },
      notes: {
        tr: [
               "5 ünitede 19 fired heater ve 11 APH sisteminin API 560'a göre montajı",
               "Radyant serpantinlerin montajı ve hizalanması; radyant platform ve merdivenler",
               "4 forced draft ve 4 induced draft fanın API 686'ya göre montajı"],
        en: [
               "19 fired heaters and 11 APH systems in five units erected to API 560",
               "Radiant coil installation and alignment; radiant platforms and stairs",
               "Installed 4 forced draft and 4 induced draft fans to API 686"]
      }
    },
    {
      company: "Técnicas Reunidas", start: "2015", end: "2017",
      role: { tr: "Steel Structure Supervisor", en: "Steel Structure Supervisor" },
      place: { tr: "STAR Rafinerisi, Aliağa, İzmir", en: "STAR Refinery, Aliağa, İzmir" },
      notes: {
        tr: [
               "Ham petrol, vakum, coker ve kok depolama ünitelerinde 18.000 ton çelik montajı (coke drum yapısı ve derrick'ler dahil)",
               "Diğer disiplinlerle koordinasyon; saha talimatları ve red-mark çizimler",
               "Kalite kontrol takibi ve punch list'in işverenle kapatılması"],
        en: [
               "18,000 t of steel in the crude, vacuum, coker and coke storage units, including the coke drum structure and derricks",
               "Coordination with the other disciplines; site instructions and red-marked drawings",
               "Followed QC inspections and closed the punch list with the client"]
      }
    },
    {
      company: "Alapala Group", start: "2014", end: "2015",
      role: { tr: "Proje Müdürü", en: "Project Manager" },
      place: { tr: "Cilegon, Java, Endonezya", en: "Cilegon, Java, Indonesia" },
      notes: {
        tr: [
               "Mayora Group için günde 500 ton kapasiteli anahtar teslim un fabrikası",
               "Montaj ve devreye almanın yönetimi; kaynak planlaması",
               "Haftalık ilerleme, bütçe ve kazanılmış değer raporlaması; müşteri ve şirket yönetimiyle iletişim"],
        en: [
               "500 t/day turn-key flour mill for Mayora Group",
               "Managed construction and commissioning; resource planning",
               "Weekly reporting of progress, budget and earned value; communication with the client and company directors"]
      }
    },
    {
      company: "Alapala Group", start: "2014", end: "2014",
      role: { tr: "Proje Müdürü", en: "Project Manager" },
      place: { tr: "Hartum, Sudan", en: "Khartoum, Sudan" },
      notes: {
        tr: [
               "Royal Mills için günde 600 ton kapasiteli un fabrikası ve 4 × 5.000 tonluk hububat siloları, anahtar teslim",
               "Montaj ve devreye almanın yönetimi; saha ekibinin kurulması"],
        en: [
               "600 t/day flour mill and 4 × 5,000 t grain silos for Royal Mills, turn-key",
               "Managed construction and commissioning; set up the site team"]
      }
    },
    {
      company: "Alapala Group", start: "2014", end: "2015",
      role: { tr: "Construction & Commissioning Superintendent", en: "Construction & Commissioning Superintendent" },
      place: { tr: "BAE, Rusya", en: "UAE, Russia" },
      notes: {
        tr: [
               "Astarta un fabrikası, Dubai (BAE)",
               "Çelyabinsk (Rusya) projesi",
               "İran, Peru, BAE, Nijerya, Sudan, Rusya ve Endonezya'da satış teknik servisi"],
        en: [
               "Astarta flour mill, Dubai (UAE)",
               "Chelyabinsk project (Russia)",
               "Technical sales support in Iran, Peru, the UAE, Nigeria, Sudan, Russia and Indonesia"]
      }
    },
    {
      company: "Tekfen İnşaat", start: "2012", end: "2014",
      role: { tr: "Site Supervisor", en: "Site Supervisor" },
      place: { tr: "İzmit, Kocaeli, Türkiye", en: "İzmit, Kocaeli, Türkiye" },
      notes: {
        tr: [
               "Tüpraş RUP (ana yüklenici: Técnicas Reunidas): sorumluluğumdaki alanda 4.400 ton montaj; bunun 1.600 tonu 5 endüstriyel fırın",
               "Unicracking heater'larında radyant bölüm, serpantin, konveksiyon ve baca modülleri; izometrik çizimlere göre 500 ton boru montajı",
               "Amin, kükürt ve ekşi su ünitelerinde pipe rack, platform ve çelik montajı; pompa hizalama ve hidrotest koordinasyonu",
               "4 saha mühendisi, 2 tekniker, 3 iş güvenliği uzmanı ve 13 formenden oluşan ekip"],
        en: [
               "Tüpraş RUP (main contractor: Técnicas Reunidas): 4,400 t installed under my supervision, including 5 industrial furnaces totalling 1,600 t",
               "Unicracking heaters: radiant section, coils, convection and stack modules; 500 t of piping installed to isometric drawings",
               "Pipe racks, platforms and steel in the amine, sulphur and sour water units; pump alignment and hydrotest coordination",
               "Team of 4 field engineers, 2 technicians, 3 safety specialists and 13 foremen"]
      }
    },
    {
      company: "Mertsan Mekanik ve Taahhüt", start: "2011", end: "2012",
      role: { tr: "Şantiye Şefi ve Proje Yöneticisi", en: "Construction Supervisor and Project Executive" },
      place: { tr: "Bursa, Türkiye", en: "Bursa, Türkiye" },
      notes: {
        tr: [
               "Orhaneli Devlet Hastanesi ve Bursa PTT Hizmet Binası: kazan dairesi, merkezi ısıtma ve HVAC sistemlerinin hesap ve tasarımı",
               "Teknik şartnameye göre teklifler; shop ve as-built çizimleri; işveren ve taşeron hakedişleri",
               "Yönetim kuruluna proje uygulama planı ve periyodik raporlar; taşeronların koordinasyonu"],
        en: [
               "Orhaneli State Hospital and Bursa PTT Building: calculation and design of boiler rooms, central heating and HVAC systems",
               "Offers to the technical specification; shop and as-built drawings; client and subcontractor progress payments",
               "Project execution plan and periodic reports to the management board; coordination of subcontractors"]
      }
    },
    {
      company: "TML İnşaat", start: "2009", end: "2011",
      role: { tr: "Mekanik Bölüm Şefi", en: "Mechanical Department Lead" },
      place: { tr: "Misurata, Libya", en: "Misurata, Libya" },
      notes: {
        tr: [
               "Misurata Serbest Bölge liman ve konteyner terminali",
               "Kalıp ve imalat tasarımı; maliyet, adam-saat ve teklif hazırlığı",
               "Saha imalat programı, 3 haftalık look-ahead planları ve günlük ilerleme raporları",
               "ISO, OHSAS, çevre ve iş güvenliği kurallarına uygun çalışma"],
        en: [
               "Misurata Free Zone port and container terminal",
               "Formwork and fabrication design; cost, man-hour and offer preparation",
               "Site fabrication schedule, 3-week look-ahead plans and daily progress reports",
               "Work to ISO, OHSAS, environmental and safety rules"]
      }
    },
    {
      company: "Özdirenç Endüstriyel Güç Dirençleri", start: "2008", end: "2009",
      role: { tr: "Montaj ve İmalat Mühendisi", en: "Assembly and Manufacturing Engineer" },
      place: { tr: "Bursa, Türkiye", en: "Bursa, Türkiye" },
      notes: {
        tr: [
               "Üretim malzemelerinin seçimi, satın alınması ve montajı; son ürün testleri; üretim planlaması"],
        en: [
               "Selection, purchasing and installation of production materials; final product testing; production planning"]
      }
    }
  ],

  education: [
    {
      school: { tr: "Zonguldak Karaelmas Üniversitesi", en: "Zonguldak Karaelmas University" }, start: "2002", end: "2009",
      degree: { tr: "Makine Mühendisliği, Lisans", en: "B.Sc. Mechanical Engineering" }
    },
    {
      school: { tr: "Bursa Anadolu Lisesi", en: "Bursa Anatolian High School" }, start: "1994", end: "2001",
      degree: { tr: "Fen bilimleri", en: "Sciences" }
    }
  ]
};
