/*
  SITE CONTENT - the only file you edit for most changes
  -------------------------------------------------------
  Projects, experience, skills, certificates, the about text and the home page facts come from here.
  Save this file and every page updates by itself. (Blog posts live in posts.js.)

  Text fields can be written in two ways:
    "Plain text"                      -> same in Turkish and English (names, technology names)
    { tr: "Türkçe", en: "English" }   -> changes with the language
  If you leave out the English text, the Turkish one is shown.

  Where to add:
    - projects -> anywhere; the Projects page sorts them by the "commits" field (most first)
    - jobs     -> at the TOP of the list (newest first)
    - certs, skills  -> anywhere
*/
window.SITE = {

  /* ===================== LIST SIZES =====================
     projectsVisible: projects shown on the Projects page before the "Show more" button
     postsPerPage:    blog posts per page; page numbers appear when there are more */
  settings: {
    projectsVisible: 8,
    postsPerPage: 10
  },

  /* ===================== HOME PAGE / ABOUT ===================== */
  profile: {
    // Info box at the top right of the home page
    facts: [
      { label: { tr: "Okul", en: "School" },
        value: { tr: "OSTİM Teknik Üniversitesi · GNO 3.84", en: "OSTİM Technical University · GPA 3.84" } },
      { label: { tr: "Odak", en: "Focus" },
        value: { tr: "Full-stack web (React, Node.js/Express, Spring Boot), AI destekli geliştirme", en: "Full-stack web (React, Node.js/Express, Spring Boot), AI-assisted development" } },
      { label: { tr: "Konum", en: "Location" }, value: "Ankara / Etimesgut" },
      { label: { tr: "Diller", en: "Languages" },
        value: { tr: "Türkçe · İngilizce B1+", en: "Turkish · English B1+" } }
    ],

    // Paragraphs on the About page
    about: {
      tr: [
        "OSTİM Teknik Üniversitesi'nde Yazılım Mühendisliği okuyan, full-stack web alanında ilerleyen bir geliştirici adayıyım.",
        "React ve Node.js/Express ile tek başıma geliştirip canlıya aldığım bir web uygulamam ve 4 kişilik bir ekip projesinde Spring Boot ile uçtan uca özellik geliştirme deneyimim var; 2026 yazında HETABİL Yazılım'da staj yaptım.",
        "Yapay zekâ destekli geliştirme ve MCP entegrasyonları üzerine çalışıyorum."
      ],
      en: [
        "I am an aspiring developer studying Software Engineering at OSTİM Technical University, growing in full-stack web development.",
        "I built and shipped a web app on my own with React and Node.js/Express, and delivered end-to-end features with Spring Boot in a four-person team project; I interned at HETABİL Software in summer 2026.",
        "I work on AI-assisted development and MCP integrations."
      ]
    },

    education: [
      { date: { tr: "2024 – devam ediyor", en: "2024 – present" },
        title: { tr: "Yazılım Mühendisliği (Türkçe)", en: "Software Engineering (Turkish)" },
        place: { tr: "OSTİM Teknik Üniversitesi", en: "OSTİM Technical University" },
        note: { tr: "GNO: 3.84 / 4.00", en: "GPA: 3.84 / 4.00" } }
    ],

    languages: [
      { name: { tr: "Türkçe", en: "Turkish" }, level: { tr: "Ana dil", en: "Native" } },
      { name: { tr: "İngilizce", en: "English" }, level: "B1+" }
    ]
  },

  /* ============================ PROJECTS ============================
     To add a project, copy this template and paste it into the list.
     The site orders projects by their "commits" count (most first); this list
     order is only used for projects with the same count or no count.
     "commits" is written by: node scripts/build-posts.mjs --github  (no API calls on the page)
     Write both "desc" (full) and "summary" (one sentence, for phones); without a summary phones show
     the full desc, and the build script warns about it:

     {
       name: "Project Name",
       desc: { tr: "Ne yapıyor, kısaca.", en: "What it does, briefly." },   // full text, shown on desktop/tablet
       summary: { tr: "Tek cümlelik özet.", en: "A one-sentence summary." },  // shown on phones instead of desc (~100 characters)
       tech: "React · Vite · CSS",
       github: "https://github.com/berkaycinar-dev/project-repo",
       demo: "https://project.vercel.app",   // delete this line if there is no live URL
       live: true,                           // "Live" badge; shown automatically when demo is set
       featured: true                        // highlight on the home page (the first one wins)
     },
  ===================================================================== */
  projects: [
    {
      name: "Fullstack Atlas",
      desc: {
        tr: "Full stack temelleri için Türkçe çalışma sitesi: 16 bölgede 397 terim; her terimde benzetme, basit anlatım, örnek kod ve mülakat cevabı var. Flash kartlar (aralıklı tekrar), çoktan seçmeli test ve anlık arama içerir; ilerleme tarayıcıda tutulur. Build adımı ve bağımlılık yok, saf HTML, CSS ve ES modülleri.",
        en: "A Turkish study site for full-stack fundamentals: 397 terms in 16 categories, each with an analogy, a plain-language explanation, example code and an interview answer. It includes flashcards (spaced repetition), a multiple-choice quiz and instant search; progress is kept in the browser. No build step or dependencies, plain HTML, CSS and ES modules."
      },
      summary: {
        tr: "397 terimli flash kart, test ve aramalı full stack çalışma sitesi; derlemesiz, saf HTML, CSS ve JavaScript.",
        en: "A full-stack study site with 397 terms, flashcards, a quiz and search; no build step, plain HTML, CSS and JavaScript."
      },
      tech: "HTML5 · CSS3 · JavaScript (ES modules)",
      github: "https://github.com/berkaycinar-dev/fullstack-atlas",
      commits: 2,
      demo: "https://fullstack-atlas.vercel.app"
    },
    {
      name: "Anchorly",
      desc: {
        tr: "Görev ve alışkanlık takip uygulaması: tekrarlayan görevler, sürükle-bırak sıralama, aylık rutin tablosu, takvim, 6 tema ve Türkçe/İngilizce dil desteği. Vitest ile test edildi, Vercel'de yayında.",
        en: "A task and habit tracking app: recurring tasks, drag-and-drop ordering, a monthly routine table, a calendar, 6 themes and Turkish/English language support. Tested with Vitest and live on Vercel."
      },
      summary: {
        tr: "Tekrarlayan görevler, aylık rutin tablosu ve takvim içeren görev ve alışkanlık takip uygulaması.",
        en: "A task and habit tracker with recurring tasks, a monthly routine table and a calendar."
      },
      tech: "React 19 · Vite · CSS · Vitest",
      github: "https://github.com/berkaycinar-dev/Anchorly",
      commits: 261,
      demo: "https://anchorly-app.vercel.app/",
      live: true,
      featured: true
    },
    {
      name: "SameDesk",
      desc: {
        tr: "Kamerasız sanal birlikte çalışma odaları: kullanıcı temalı bir odaya girer, avatarıyla bir masaya oturur ve pomodoro sayacıyla çalışır. Oda sahneleri three.js ile çiziliyor, Spring Boot backend'i WebSocket ile gerçek zamanlı oda olaylarını taşıyor. Dört kişilik ekip projesi, Vercel'de yayında. Odalar, davet kodu, yarış modu, avatar kaydetme ve GitHub commit bonusu gibi özellikleri backend'den arayüze uçtan uca geliştirdim; frontend'i canlı backend'e bağlayan entegrasyonu da ben yaptım.",
        en: "Camera-free virtual coworking rooms: users enter a themed room, sit at a desk with their avatar and work with a pomodoro timer. Room scenes are rendered with three.js, and a Spring Boot backend carries real-time room events over WebSocket. A four-person team project, live on Vercel. I built features such as rooms, invite codes, race mode, avatar saving and the GitHub commit bonus end to end, from the backend to the UI, and I did the integration that connects the frontend to the live backend."
      },
      summary: {
        tr: "three.js sahneli, pomodoro sayaçlı kamerasız sanal çalışma odaları; dört kişilik ekip projesi.",
        en: "Camera-free virtual coworking rooms with three.js scenes and a pomodoro timer; a four-person team project."
      },
      tech: "React 19 · three.js · Spring Boot · PostgreSQL · WebSocket",
      github: "https://github.com/berkaycinar-dev/SameDesk",
      commits: 290,
      demo: "https://samedesk.vercel.app"
    },
    {
      name: "Anchorly API",
      desc: {
        tr: "Anchorly'nin arkasındaki REST API: kullanıcı hesaplarını, görevleri, rutinleri ve projeleri PostgreSQL'de saklar, böylece veriler cihazlar arasında taşınır. Argon2id ile şifreleme, kısa ömürlü JWT ve yenilenen refresh token, Zod ile doğrulama ve OpenAPI belgeleri içerir. Vitest ile test edildi.",
        en: "The REST API behind Anchorly: it stores user accounts, tasks, routines and projects in PostgreSQL so data follows the user across devices. It includes Argon2id password hashing, short-lived JWTs with rotating refresh tokens, Zod validation and OpenAPI docs. Tested with Vitest."
      },
      summary: {
        tr: "Anchorly'nin verilerini PostgreSQL'de saklayıp cihazlar arasında taşıyan REST API.",
        en: "The REST API that stores Anchorly's data in PostgreSQL so it follows the user across devices."
      },
      tech: "Node.js · Express · PostgreSQL · Drizzle · Vitest",
      github: "https://github.com/berkaycinar-dev/anchorly-api",
      commits: 65
    },
    {
      name: "Anchorly MCP",
      desc: {
        tr: "Claude Code'u ve diğer MCP istemcilerini Anchorly hesabına bağlayan MCP sunucusu: görevleri ve adımlarını okuyup ekler, düzenler, tamamlar; projeleri, günlük rutinleri ve takvimi okur. Kapsamlı ve iptal edilebilir kişisel erişim token'ıyla çalışır, tekrarlayan görev serilerini uygulamayla aynı şekilde üretir ve her girdiyi Zod ile doğrular. Tek satırla npx ile kurulur, Vitest ile test edildi.",
        en: "An MCP server that connects Claude Code and other MCP clients to an Anchorly account: it reads, adds, edits and completes tasks and their steps, and reads projects, daily routines and the calendar. It works with a scoped, revocable personal access token, creates repeating task series the same way the app does and validates every input with Zod. Installs in one line with npx, tested with Vitest."
      },
      summary: {
        tr: "Claude Code'un Anchorly görevlerini okuyup yönetmesini sağlayan MCP sunucusu.",
        en: "An MCP server that lets Claude Code read and manage Anchorly tasks."
      },
      tech: "Node.js · MCP SDK · Zod · Vitest",
      github: "https://github.com/berkaycinar-dev/anchorly-mcp",
      commits: 8
    },
    {
      name: { tr: "Portfolyo Sitesi", en: "Portfolio Site" },
      desc: {
        tr: "Bu kişisel portfolyo sitesi: çok sayfalı yapı, haftalık blog, Türkçe/İngilizce dil desteği, açık/karanlık tema ve telefon-tablet uyumlu tasarım. Saf HTML, CSS ve JavaScript ile yazıldı, Vercel'de yayında.",
        en: "This personal portfolio site: multi-page structure, weekly blog, Turkish/English language support, light/dark theme and a phone and tablet friendly design. Written in plain HTML, CSS and JavaScript, live on Vercel."
      },
      summary: {
        tr: "Bu site: blog, Türkçe/İngilizce dil desteği ve açık/karanlık tema; saf HTML, CSS ve JavaScript ile yazıldı.",
        en: "This site: a blog, Turkish/English support and light/dark themes, in plain HTML, CSS and JavaScript."
      },
      tech: "HTML5 · CSS3 · JavaScript",
      github: "https://github.com/berkaycinar-dev/portfolio-site",
      commits: 29,
      demo: "https://www.berkaycinar.dev"
    },
    {
      name: "Limit Panel",
      desc: {
        tr: "Claude Code kullanımını gösteren yerel gösterge paneli: Claude Code'un diske yazdığı transkript dosyalarını salt okunur olarak ayrıştırır, token kullanımını gün, proje, model ve oturum bazında toplar ve React arayüzünde gösterir. Token harcamaz, hiçbir yere veri göndermez.",
        en: "A local dashboard for Claude Code usage: it parses the transcript files Claude Code writes to disk (read-only), aggregates token usage by day, project, model and session, and shows it in a React UI. It spends no tokens and sends nothing anywhere."
      },
      summary: {
        tr: "Claude Code token kullanımını yerelde gösteren, salt okunur gösterge paneli.",
        en: "A local, read-only dashboard for Claude Code token usage."
      },
      tech: "React · Vite · Node.js · Express · Vitest",
      github: "https://github.com/berkaycinar-dev/limit-panel",
      commits: 1
    },
    {
      name: "Activity Tracking System",
      desc: {
        tr: "Aktif, boşta ve uyku durumlarını yerel veri tabanına kaydeden, günlük/haftalık rapor üreten Windows uygulaması. Veri dışarı gönderilmez.",
        en: "A Windows app that records active, idle and sleep states to a local database and produces daily/weekly reports. No data leaves the computer."
      },
      summary: {
        tr: "Aktif, boşta ve uyku sürelerini yerelde kaydedip rapor üreten Windows uygulaması.",
        en: "A Windows app that logs active, idle and sleep time locally and produces reports."
      },
      tech: "C# · WinForms · SQLite",
      github: "https://github.com/berkaycinar-dev/Activity_Tracking_System",
      commits: 7
    },
    {
      name: { tr: "STDERP Tanıtım Sitesi", en: "STDERP Promotional Site" },
      desc: {
        tr: "Savunma sanayii süreç takip yazılımını tanıtan, Türkçe ve İngilizce dokümantasyonlu statik site.",
        en: "A static site promoting a defense-industry process tracking software, with Turkish and English documentation."
      },
      summary: {
        tr: "Savunma sanayii süreç takip yazılımı için Türkçe/İngilizce dokümantasyonlu tanıtım sitesi.",
        en: "A promotional site with Turkish/English docs for a defense-industry process tracking software."
      },
      tech: "HTML5 · CSS3 · Bootstrap 5",
      github: "https://github.com/berkaycinar-dev/STDERP",
      commits: 4
    },
    {
      name: "EDonusumDemo",
      desc: {
        tr: "e-Fatura, e-Arşiv ve e-İrsaliye belgelerini oluşturup UBL-TR benzeri XML üreten masaüstü demosu (resmi e-belge değildir).",
        en: "A desktop demo that creates e-Invoice, e-Archive and e-Waybill documents and generates UBL-TR-like XML (not an official e-document)."
      },
      summary: {
        tr: "e-Fatura, e-Arşiv ve e-İrsaliye için UBL-TR benzeri XML üreten masaüstü demosu.",
        en: "A desktop demo that generates UBL-TR-like XML for e-Invoice, e-Archive and e-Waybill."
      },
      tech: "C# · .NET 9 · WPF · SQL Server",
      github: "https://github.com/berkaycinar-dev/EDonusumDemo",
      commits: 2
    },
    {
      name: "Tab Mixer",
      desc: {
        tr: "Chrome, Brave ve Firefox için sekmeler arası ses mikseri eklentisi: ses çıkaran sekmeleri tek listede gösterir, her sekmenin sesini ayrı ayrı yükseltip alçaltmayı, susturmayı ve sekmeye tek tıkla geçmeyi sağlar. Tek kod tabanından Manifest V3 ile iki tarayıcı ailesi için derlenir.",
        en: "A per-tab volume mixer extension for Chrome, Brave and Firefox: it lists the tabs playing audio and lets you boost or lower each tab's volume independently, mute it, or jump to it in one click. Built from a single codebase for both browser families with Manifest V3."
      },
      summary: {
        tr: "Ses çıkaran her sekmenin sesini ayrı ayarlamayı sağlayan Chrome, Brave ve Firefox eklentisi.",
        en: "A Chrome, Brave and Firefox extension that sets the volume of each audio-playing tab separately."
      },
      tech: "TypeScript · Preact · WXT · Manifest V3",
      github: "https://github.com/berkaycinar-dev/tab-mixer",
      commits: 13
    },
    {
      name: "devbrain",
      desc: {
        tr: "Claude Code için proje odaklı ikinci beyin ve kontrol merkezi: geçmiş projelerden stack'i, kararları, zevki ve çalışma akışını kanıtıyla öğrenir, yeni projelerde bunları varsayılan olarak uygular. Projeler tek klasörden yönetilir; kod proje klasöründe, hafıza beyinde kalır. Oturum başı bağlam özeti ve hafıza borcu uyarısı veren hook'lar, kurulum/analiz/yeni proje skill'leri ve salt okunur bir denetim betiği içerir.",
        en: "A project-focused second brain and control center for Claude Code: it learns your stack, decisions, taste and workflow from past projects with evidence, and applies them as defaults in new projects. Projects are managed from one folder; code stays in the project folder, memory stays in the brain. It includes hooks for a session-start context summary and memory-debt warnings, skills for setup, analysis and new projects, and a read-only audit script."
      },
      summary: {
        tr: "Claude Code için ikinci beyin: geçmiş projelerden stack'i ve kararları öğrenip yeni projelerde uygular.",
        en: "A second brain for Claude Code that learns stack and decisions from past projects and makes them defaults."
      },
      tech: "Node.js · Claude Code Hooks & Skills · Markdown",
      github: "https://github.com/berkaycinar-dev/devbrain",
      commits: 8
    }
  ],

  /* ============================ EXPERIENCE ============================
     Template for a new job or internship (paste at the TOP of the list):

     {
       date:    { tr: "Ocak 2027 – Mart 2027", en: "January 2027 – March 2027" },
       role:    { tr: "Stajyer", en: "Intern" },
       company: "Company Name",
       bullets: {
         tr: ["Yaptığım iş 1.", "Yaptığım iş 2."],
         en: ["What I did 1.", "What I did 2."]
       }
     },
     (Delete the bullets line if you do not want bullet points.)
  ===================================================================== */
  jobs: [
    {
      date: { tr: "Haziran – Temmuz 2026", en: "June – July 2026" },
      role: { tr: "Stajyer", en: "Intern" },
      company: "HETABİL Yazılım",
      bullets: {
        tr: [
          "Savunma sanayii süreç takip yazılımı STDERP için HTML, CSS ve Bootstrap ile tanıtım sitesi geliştirdim.",
          "C# ve WinForms ile bilgisayarın aktif, boşta ve uyku sürelerini SQLite'a kaydeden ve rapor üreten Windows sistem uygulaması prototipi hazırladım.",
          "C#, WPF ve SQL Server ile cari/stok kayıtlarını yöneten, e-Fatura, e-Arşiv ve e-İrsaliye için UBL-TR benzeri XML üreten bir e-Dönüşüm demosu hazırladım.",
          "Yapay zekâ destekli imalat yönetimi platformu için KOSGEB değerlendirmesine yönelik iş planı raporunu hazırladım; çalışmalarda yapay zekâ destekli geliştirme araçlarından yararlandım."
        ],
        en: [
          "I built a promotional site with HTML, CSS and Bootstrap for STDERP, a defense-industry process tracking software.",
          "I prototyped a Windows system app in C# and WinForms that records the computer's active, idle and sleep times to SQLite and produces reports.",
          "I built an e-Transformation demo in C#, WPF and SQL Server that manages account/stock records and generates UBL-TR-like XML for e-Invoice, e-Archive and e-Waybill.",
          "I prepared a business plan report for an AI-assisted manufacturing management platform, aimed at a KOSGEB evaluation; I used AI-assisted development tools in my work."
        ]
      }
    },
    {
      date: { tr: "Ocak 2026", en: "January 2026" },
      role: { tr: "Stajyer", en: "Intern" },
      company: "IPB Danışmanlık",
      bullets: {
        tr: ["İnternet sitesi üzerinde kullanıcı ve sistem testleri gerçekleştirdim ve Front-End sektörünün gelişimi üzerine bir sunum yaptım."],
        en: ["I ran user and system tests on a website and gave a presentation on the development of the Front-End industry."]
      }
    },
    {
      date: { tr: "Haziran – Eylül 2024", en: "June – September 2024" },
      role: { tr: "Kasa Çalışanı", en: "Cashier" },
      company: "LC Waikiki"
    }
  ],

  /* ============================ SKILLS ============================
     New category or item: { label: "Title", items: "Item, Item, Item" } */
  skills: [
    { label: "Web", items: "HTML5, CSS3, JavaScript, React, Bootstrap, Vite" },
    { label: { tr: "Masaüstü (temel)", en: "Desktop (basic)" }, items: "C#, .NET, WPF, WinForms" },
    { label: { tr: "Veritabanı", en: "Databases" }, items: "SQL, PostgreSQL, SQL Server, SQLite" },
    { label: { tr: "Araçlar", en: "Tools" }, items: "Git, GitHub, Vercel, Visual Studio" },
    { label: { tr: "Kişisel", en: "Personal" },
      items: {
        tr: "Proje yönetimi, analitik düşünme, zaman yönetimi, takım çalışması, etkili iletişim, eleştirel düşünme",
        en: "Project management, analytical thinking, time management, teamwork, effective communication, critical thinking"
      } }
  ],

  /* ========================== CERTIFICATES ==========================
     New certificate: { name: "Certificate name", issuer: "Issuing organization" },
     For a translated name: name: { tr: "…", en: "…" }  */
  certs: [
    { name: "APIs", issuer: "Meta" },
    { name: "Foundations of User Experience (UX) Design", issuer: "Google" },
    { name: "Generative AI: Introduction and Applications", issuer: "IBM" },
    { name: "Database Design and Basic SQL in PostgreSQL", issuer: "University of Michigan" },
    { name: { tr: "React ile Web Programcılığı", en: "Web Programming with React" }, issuer: "BTK Akademi" },
    { name: { tr: "Anthropic Claude Eğitimi", en: "Anthropic Claude Training" }, issuer: "BTK Akademi" },
    { name: { tr: "Front-End Eğitimi Sertifikası", en: "Front-End Training Certificate" }, issuer: { tr: "OSTİM Teknik Üniversitesi", en: "OSTİM Technical University" } },
    { name: { tr: "Siber Güvenliğe Giriş", en: "Introduction to Cybersecurity" }, issuer: "Cisco" },
    { name: { tr: "Microsoft ile C# Temelleri", en: "C# Fundamentals with Microsoft" }, issuer: "freeCodeCamp" }
  ]
};
