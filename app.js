/* ==========================================================================
   Ahmed Hamdoun — Interactive Portfolio Workbench Engine
   Multi-Device (1440px / 390px) · Multi-Theme (Light / Dark / RTL) · Zero 404s
   ========================================================================== */

(() => {
  "use strict";

  const HERO_STAGES = {
    musayyir: {
      url: "musayyir.com",
      supportsAr: true,
      modes: {
        light: {
          desktop: "./assets/verified-captures/musayyir-home-desktop-light.jpg",
          mobile: "./assets/verified-captures/musayyir-home-mobile-light.jpg",
          note: "Musayyir Daylight · Warm archival paper + approved y + terracotta shadda mark"
        },
        dark: {
          desktop: "./assets/verified-captures/musayyir-home-desktop-dark.jpg",
          mobile: "./assets/verified-captures/musayyir-home-mobile-dark.jpg",
          note: "Musayyir Nocturne · Charcoal dark ink + illuminated Ramadan campaign mockup"
        },
        ar: {
          desktop: "./assets/verified-captures/musayyir-home-desktop-ar.jpg",
          mobile: "./assets/verified-captures/musayyir-home-mobile-ar.jpg",
          note: "Musayyir العربية RTL · Native flipped layout & مسيّر wordmark lockup"
        }
      }
    },
    room: {
      url: "aroomtopray.com",
      supportsAr: false,
      modes: {
        light: {
          desktop: "./assets/verified-captures/room-home-desktop-light.jpg",
          mobile: "./assets/verified-captures/room-home-mobile-light.jpg",
          note: "A Room to Pray Daylight · Conceived architectural sanctuary overlooking airport concourse"
        },
        dark: {
          desktop: "./assets/verified-captures/room-home-desktop-dark.jpg",
          mobile: "./assets/verified-captures/room-home-mobile-dark.jpg",
          note: "A Room to Pray Night Sanctuary (:root[data-theme='dark']) · Cove glow & illuminated mihrab"
        }
      }
    },
    lit: {
      url: "lifeistemporary.com",
      supportsAr: true,
      modes: {
        light: {
          desktop: "./assets/verified-captures/lit-home-desktop-light.jpg",
          mobile: "./assets/verified-captures/lit-home-mobile-light.jpg",
          note: "Life Is Temporary Paper · Three-path emotional triage below engraved oak emblem"
        },
        dark: {
          desktop: "./assets/verified-captures/lit-home-desktop-dark.jpg",
          mobile: "./assets/verified-captures/lit-home-mobile-dark.jpg",
          note: "Life Is Temporary Sepia Dark · Calm evening reading polarity without visual fatigue"
        },
        ar: {
          desktop: "./assets/codex-proof/lit-about-light.jpg",
          mobile: "./assets/codex-proof/lit-arabic-mobile.jpg",
          note: "Life Is Temporary · English desktop About study + Arabic RTL mobile capture"
        }
      }
    },
    firstadhan: {
      url: "firstadhan.com",
      supportsAr: false,
      modes: {
        light: {
          desktop: "./assets/verified-captures/firstadhan-home-desktop-light.jpg",
          mobile: "./assets/verified-captures/firstadhan-home-mobile-light.jpg",
          note: "First Adhān Dawn · Warm sunlit arch, 7th-day newborn calculator & Rahaf name card"
        },
        dark: {
          desktop: "./assets/verified-captures/firstadhan-home-desktop-dark.jpg",
          mobile: "./assets/verified-captures/firstadhan-home-mobile-dark.jpg",
          note: "First Adhān Indigo Night · Moonlit arch theme with glowing gold typographic hierarchy"
        }
      }
    }
  };

  const TRACK_COPY = {
    all: {
      badge: "Associate developer · Product QA",
      title: 'I turn design decisions into <span class="accent-word">working interfaces.</span>',
    },
    design: {
      badge: "Frontend · Bilingual interfaces",
      title: 'Bilingual <span class="accent-word">frontend &amp; design systems.</span>',
    },
    ecom: {
      badge: "E-commerce · Next.js",
      title: 'Storefronts built for <span class="accent-word">product discovery.</span>',
    },
    ops: {
      badge: "Quality assurance · Python",
      title: 'Evidence-led <span class="accent-word">product QA.</span>',
    }
  };

  const PROJECTS = [
    {
      id: "musayyir",
      num: "01",
      title: "Musayyir — Bilingual Nonprofit Studio & Brand System",
      scopeLabel: "Live Shipped · US Nonprofits",
      scopeClass: "is-live",
      tracks: ["design", "ops"],
      summary: "Designed the approved y + terracotta shadda mark, built the first bilingual light/dark website (<code>musayyir.com</code>), protected responsive header mark scale from mobile regressions, and shaped nonprofit campaign storytelling.",
      attribution: "<strong>Attribution:</strong> Brand mark &amp; v1/bilingual UI foundation owned by Ahmed (credited on <code>musayyir.com/about</code>). Ongoing platform &amp; client engineering scaled jointly with <strong>Hamza Abdul-Tawwaab</strong>.",
      bullets: [
        "<strong>Approved Mark Ownership (<code>3,280px → 112px</code>):</strong> Paired Latin <code>y</code> with a double-prong terracotta Arabic <em>shadda</em> (<code>#BE4A26</code> paper / <code>#D26240</code> charcoal), maintaining legibility across EN LTR &amp; مسيّر RTL lockups.",
        "<strong>Mobile Logo Regression Fix:</strong> Isolated a production regression shrinking the mark on narrow screens while preserving Hamza's spacing upgrades.",
        "<span class='deep-detail'><strong>Nonprofit Storytelling Architecture:</strong> Directed the warm architectural card system on <code>/work/almaun</code> (<code>almaunlv.org</code>) plus the 3-step <em>Friday Groceries</em> pantry walkthrough (<code>Make giving feel simple.</code>).</span>",
        "<span class='deep-detail'><strong>Interactive Campaign &amp; v15 Operating Core:</strong> Co-shaped live palette swatches (<code>Green & Gold</code>, Navy, Plum, Teal) and the <code>v15</code> <code>Operating core</code> flow preview.</span>"
      ],
      tags: ["EN / AR RTL", "Light & Dark Tokens", "Brand Identity", "Client Case Study UX"],
      links: [
        { label: "Visit musayyir.com ↗", href: "https://musayyir.com" },
        { label: "View /work/almaun ↗", href: "https://musayyir.com/work/almaun" }
      ],
      defaultRoute: 0,
      defaultViewport: "both",
      defaultMode: "light",
      routes: [
        {
          label: "Homepage (/)",
          url: "musayyir.com",
          modes: {
            light: { desktop: "./assets/verified-captures/musayyir-home-desktop-light.jpg", mobile: "./assets/verified-captures/musayyir-home-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/musayyir-home-desktop-dark.jpg", mobile: "./assets/verified-captures/musayyir-home-mobile-dark.jpg" },
            ar: { desktop: "./assets/verified-captures/musayyir-home-desktop-ar.jpg", mobile: "./assets/verified-captures/musayyir-home-mobile-ar.jpg" }
          }
        },
        {
          label: "About (/about)",
          url: "musayyir.com/about",
          modes: {
            light: { desktop: "./assets/verified-captures/musayyir-about-desktop-light.jpg", mobile: "./assets/verified-captures/musayyir-about-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/musayyir-about-desktop-dark.jpg", mobile: "./assets/verified-captures/musayyir-about-mobile-dark.jpg" }
          }
        },
        {
          label: "Al-Maun (/work/almaun)",
          url: "musayyir.com/work/almaun",
          modes: {
            light: { desktop: "./assets/verified-captures/musayyir-almaun-desktop-light.jpg", mobile: "./assets/verified-captures/musayyir-almaun-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/musayyir-almaun-desktop-dark.jpg", mobile: "./assets/verified-captures/musayyir-almaun-mobile-dark.jpg" }
          }
        },
        {
          label: "Friday Groceries (Codex)",
          url: "codex-archive / musayyir-friday-groceries",
          modes: {
            light: { desktop: "./assets/codex-proof/musayyir-friday-groceries.png", mobile: "./assets/verified-captures/musayyir-home-mobile-light.jpg" },
            dark: { desktop: "./assets/codex-proof/musayyir-v15-operating-core.png", mobile: "./assets/verified-captures/musayyir-home-mobile-dark.jpg" }
          }
        }
      ]
    },
    {
      id: "room",
      num: "02",
      title: "A Room to Pray — Spatial Search Sanctuary & Global Portals",
      scopeLabel: "Live Shipped · 4 Languages",
      scopeClass: "is-live",
      tracks: ["design"],
      summary: "Conceived the foundational spatial prayer-room concept ('The room was my idea'), placing search directly onto a calm sunlit airport sanctuary wall, later scaled across Universities (77 places) and Hospitals (32 places).",
      attribution: "<strong>Attribution:</strong> Core sanctuary room concept, wall search placement &amp; lighting direction by Ahmed; Astro architecture, interactive dotted maps &amp; multilingual indexing built with <strong>Hamza Abdul-Tawwaab</strong>.",
      bullets: [
        "<strong>Spatial Search Over Sterile Forms:</strong> Replaced bare search boxes with an architectural sanctuary window overlooking terminal concourses (<code>Supanut Arunoprayote, CC BY 4.0</code>).",
        "<strong>Daylight (<code>rgb(247,245,240)</code>) ↔ Night Sanctuary (<code>rgb(12,21,35)</code>):</strong> Toggling <code>:root[data-theme='dark']</code> illuminates the ceiling cove and softly backlights the recessed <code>الله</code> calligraphy.",
        "<span class='deep-detail'><strong>Portal Extension (<code>CategoryArrival.astro</code>):</strong> Carried Ahmed's search + dotted atlas architecture across Airports, Universities (<code>#4d6440</code> -> <code>#19251f</code>), and Hospitals (<code>#1b6379</code>) in <code>EN / FR / AR / ES</code>.</span>"
      ],
      tags: ["Spatial UI", "Day / Night Room", "Astro", "EN / FR / AR / ES"],
      links: [
        { label: "Visit aroomtopray.com ↗", href: "https://aroomtopray.com" },
        { label: "Universities Portal ↗", href: "https://aroomtopray.com/universities/" }
      ],
      defaultRoute: 0,
      defaultViewport: "both",
      defaultMode: "light",
      routes: [
        {
          label: "Sanctuary Wall (/)",
          url: "aroomtopray.com",
          modes: {
            light: { desktop: "./assets/verified-captures/room-home-desktop-light.jpg", mobile: "./assets/verified-captures/room-home-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/room-home-desktop-dark.jpg", mobile: "./assets/verified-captures/room-home-mobile-dark.jpg" }
          }
        },
        {
          label: "London (?q=LHR)",
          url: "aroomtopray.com/?q=LHR",
          modes: {
            light: { desktop: "./assets/verified-captures/room-lhr-desktop-light.jpg", mobile: "./assets/verified-captures/room-lhr-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/room-lhr-desktop-dark.jpg", mobile: "./assets/verified-captures/room-lhr-mobile-dark.jpg" }
          }
        },
        {
          label: "Universities (77)",
          url: "aroomtopray.com/universities/",
          modes: {
            light: { desktop: "./assets/verified-captures/room-universities-desktop-light.jpg", mobile: "./assets/verified-captures/room-universities-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/room-universities-desktop-dark.jpg", mobile: "./assets/verified-captures/room-universities-mobile-dark.jpg" }
          }
        },
        {
          label: "Hospitals (32)",
          url: "aroomtopray.com/hospitals/",
          modes: {
            light: { desktop: "./assets/verified-captures/room-hospitals-desktop-light.jpg", mobile: "./assets/verified-captures/room-hospitals-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/room-hospitals-desktop-dark.jpg", mobile: "./assets/verified-captures/room-hospitals-mobile-dark.jpg" }
          }
        },
        {
          label: "2027 Kiosk Study",
          url: "concept-study / 2027-kiosk",
          modes: {
            light: { desktop: "./assets/generated/room-2027-concept.jpg", mobile: "./assets/verified-captures/room-home-mobile-dark.jpg" },
            dark: { desktop: "./assets/generated/room-2027-concept.jpg", mobile: "./assets/verified-captures/room-home-mobile-dark.jpg" }
          }
        }
      ]
    },
    {
      id: "lit",
      num: "03",
      title: "Life Is Temporary — Bereavement Triage, Care & State Atlas",
      scopeLabel: "Live + Codex Design",
      scopeClass: "is-live",
      tracks: ["design", "ops"],
      summary: "Staged Hamza's engraved oak tree emblem into a calm three-path urgency triage (<code>Someone has died</code>, <code>Carrying grief</code>, <code>Here to help</code>), directed the Nov 12 Care Courtyard Light/Dark/Mobile surfaces, and shaped state licensing continuity.",
      attribution: "<strong>Attribution:</strong> Engraved tree identity authored by <strong>Hamza Abdul-Tawwaab</strong>. Three-path staging, Care Courtyard (<code>There is room for you here.</code>), 4 Remembrance card identities &amp; State Selector continuity directed by Ahmed.",
      bullets: [
        "<strong>Zero-Friction Emotional Triage:</strong> Surfaces urgent first-hours help in terracotta <code>#c55132</code> above grief and helper doorways without modal fatigue.",
        "<strong>Warm Etching Paper (<code>rgb(245,240,230)</code>) ↔ Evening Sepia (<code>rgb(38,32,25)</code>):</strong> Dual-mode readability across Desktop, <code>390px</code> Mobile, and Arabic RTL (<code>الدليل بالعربية</code>).",
        "<span class='deep-detail'><strong>State Atlas -> Guide Continuity:</strong> Connected <code>/funeral-careers/states/?state=california</code> directly to clean licensing guides (<code>/california/</code>) across 23+ verified US boards.</span>",
        "<span class='deep-detail'><strong>Codex Care &amp; Remembrance Studies:</strong> Designed distinct architectural courtyard archways (<code>care-dark</code>, <code>care-light</code>, <code>care-mobile</code>) and <code>4 Remembrance Covers</code> (<code>Qur'an · Hadith · Du'a · Care</code>).</span>"
      ],
      tags: ["Emotional UX", "Dark & Light Etching", "Arabic RTL", "State Map Flow"],
      links: [
        { label: "Visit lifeistemporary.com ↗", href: "https://lifeistemporary.com" },
        { label: "California State Guide ↗", href: "https://lifeistemporary.com/funeral-careers/states/california/" }
      ],
      defaultRoute: 0,
      defaultViewport: "both",
      defaultMode: "light",
      routes: [
        {
          label: "Three-Path Home (/)",
          url: "lifeistemporary.com",
          modes: {
            light: { desktop: "./assets/verified-captures/lit-home-desktop-light.jpg", mobile: "./assets/verified-captures/lit-home-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/lit-home-desktop-dark.jpg", mobile: "./assets/verified-captures/lit-home-mobile-dark.jpg" },
            ar: { desktop: "./assets/codex-proof/lit-about-light.jpg", mobile: "./assets/codex-proof/lit-arabic-mobile.jpg" }
          }
        },
        {
          label: "Care Courtyard (Codex)",
          url: "codex-archive / care-and-support",
          modes: {
            light: { desktop: "./assets/codex-proof/care-light.png", mobile: "./assets/codex-proof/care-mobile.png" },
            dark: { desktop: "./assets/codex-proof/care-dark.png", mobile: "./assets/codex-proof/care-mobile.png" }
          }
        },
        {
          label: "4 Remembrance Cards",
          url: "codex-archive / remembrance-cards",
          modes: {
            light: { desktop: "./assets/codex-proof/remembrance-light.png", mobile: "./assets/codex-proof/lit-arabic-mobile.jpg" },
            dark: { desktop: "./assets/codex-proof/remembrance-dark.png", mobile: "./assets/codex-proof/care-mobile.png" }
          }
        },
        {
          label: "US State Atlas",
          url: "lifeistemporary.com/funeral-careers/states/?state=california",
          modes: {
            light: { desktop: "./assets/verified-captures/lit-states-desktop-light.jpg", mobile: "./assets/verified-captures/lit-states-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/lit-states-desktop-dark.jpg", mobile: "./assets/verified-captures/lit-states-mobile-dark.jpg" }
          }
        },
        {
          label: "California Guide",
          url: "lifeistemporary.com/funeral-careers/states/california/",
          modes: {
            light: { desktop: "./assets/verified-captures/lit-california-desktop-light.jpg", mobile: "./assets/verified-captures/lit-california-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/lit-california-desktop-dark.jpg", mobile: "./assets/verified-captures/lit-california-mobile-dark.jpg" }
          }
        }
      ]
    },
    {
      id: "inheriting",
      num: "04",
      title: "Inheriting Islam, Qur'an & First Adhān — House of Apps",
      scopeLabel: "Live Umbrella · 4 Free Tools",
      scopeClass: "is-live",
      tracks: ["design"],
      summary: "Designed the founding Cormorant Garamond visual language, open Qur'an navigation drawer, scroll-driven parchment depth, distinct Podcast vs. Study atmospheres, and unified Light Paper ↔ Lamplight / Indigo Night systems.",
      attribution: "<strong>Attribution:</strong> Early visual direction, scroll motion studies, Qur'an navigation bar &amp; tool atmosphere separation by Ahmed; production refinements across Inheriting Islam and First Adhān by <strong>Hamza Abdul-Tawwaab</strong>.",
      bullets: [
        "<strong>Paper Cream (<code>rgb(247,243,234)</code>) ↔ Lamplight Dark (<code>rgb(12,19,16)</code>):</strong> Preserves print-grade serif legibility across <code>inheritingislam.com</code>, <code>/apps/</code>, <code>/podcast/</code>, and <code>inheritingquran.com</code>.",
        "<strong>First Adhān Daylight ↔ Indigo Night (<code>rgb(21,26,51)</code>):</strong> Built-in 7th-day <code>'aqīqah</code> date calculator paired with vocalized <code>رَهَفْ / Rahaf</code> Name of the Day cards.",
        "<span class='deep-detail'><strong>Clean Navigation &amp; Atmospheric Separation:</strong> Open dropdown matrix (<code>Find your level</code>, <code>Try the first lesson</code>, <code>Meet your teacher</code>) cleanly separating live podcast rooms (<code>Make room for a story</code>) from static tools.</span>"
      ],
      tags: ["Editorial Systems", "Indigo Night & Lamplight", "Interactive Nav", "Multi-App Family"],
      links: [
        { label: "inheritingislam.com ↗", href: "https://inheritingislam.com" },
        { label: "firstadhan.com ↗", href: "https://firstadhan.com" }
      ],
      defaultRoute: 0,
      defaultViewport: "both",
      defaultMode: "dark",
      routes: [
        {
          label: "Inheriting Islam (/)",
          url: "inheritingislam.com",
          modes: {
            light: { desktop: "./assets/verified-captures/ii-home-desktop-light.jpg", mobile: "./assets/verified-captures/ii-home-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/ii-home-desktop-dark.jpg", mobile: "./assets/verified-captures/ii-home-mobile-dark.jpg" }
          }
        },
        {
          label: "Four Tools (/apps)",
          url: "inheritingislam.com/apps/",
          modes: {
            light: { desktop: "./assets/verified-captures/ii-apps-desktop-light.jpg", mobile: "./assets/verified-captures/ii-apps-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/ii-apps-desktop-dark.jpg", mobile: "./assets/verified-captures/ii-apps-mobile-dark.jpg" }
          }
        },
        {
          label: "Podcast (/podcast)",
          url: "inheritingislam.com/podcast/",
          modes: {
            light: { desktop: "./assets/verified-captures/ii-podcast-desktop-light.jpg", mobile: "./assets/verified-captures/ii-podcast-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/ii-podcast-desktop-dark.jpg", mobile: "./assets/verified-captures/ii-podcast-mobile-dark.jpg" }
          }
        },
        {
          label: "Inheriting Qur'an",
          url: "inheritingquran.com",
          modes: {
            light: { desktop: "./assets/verified-captures/iq-home-desktop-light.jpg", mobile: "./assets/verified-captures/iq-home-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/iq-home-desktop-dark.jpg", mobile: "./assets/verified-captures/iq-home-mobile-dark.jpg" }
          }
        },
        {
          label: "First Adhān",
          url: "firstadhan.com",
          modes: {
            light: { desktop: "./assets/verified-captures/firstadhan-home-desktop-light.jpg", mobile: "./assets/verified-captures/firstadhan-home-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/firstadhan-home-desktop-dark.jpg", mobile: "./assets/verified-captures/firstadhan-home-mobile-dark.jpg" }
          }
        },
        {
          label: "Qur'an Nav (Codex)",
          url: "codex-archive / quran-navigation-editorial",
          modes: {
            light: { desktop: "./assets/codex-proof/navigation-unified.png", mobile: "./assets/verified-captures/iq-home-mobile-dark.jpg" },
            dark: { desktop: "./assets/codex-proof/quran-navigation-editorial.png", mobile: "./assets/verified-captures/iq-home-mobile-dark.jpg" }
          }
        }
      ]
    },
    {
      id: "wonder",
      num: "05",
      title: "The Wonder Bazzar — Next.js 16 Storefront & Etsy Print Label",
      scopeLabel: "Co-Founded Venture · Live Etsy",
      scopeClass: "is-owned",
      tracks: ["ecom", "design"],
      summary: "Co-founded a 3-person literary mythology art label using Next.js 16 App Router, TypeScript, Tailwind CSS v4 tokens (<code>#0d0c0a</code> ink / <code>#eee8da</code> ivory / <code>#a88a55</code> antique gold), and a Shopify-ready <code>lib/commerce</code> abstraction.",
      attribution: "<strong>Attribution:</strong> Co-founder, brand voice owner, frontend developer &amp; Etsy merchandiser alongside two partners (<strong>10 curated SKUs · 12 early sales verified</strong>).",
      bullets: [
        "<strong>Honesty Over Fake E-Com Gimmicks (<code>BRAND.md</code>):</strong> Zero fake testimonials, countdown timers, or AI hype overlays—only genuine museum-grade copy and real Etsy checkout.",
        "<strong>Clean Commerce Provider Layer (<code>lib/commerce</code>):</strong> UI components (<code>The Complete Cabinet</code>, Wishlist, Cart Drawer) talk to an abstract provider supporting Etsy handoff today and Shopify Storefront API tomorrow.",
        "<span class='deep-detail'><strong>Verified Live SKUs:</strong> <code>Too Close to the Sun</code> ($21.99), <code>Icarus Falling</code> ($24.99), <code>The Greek Pantheon</code> ($26.50), <code>I Require Books</code> Tee, <code>Reading Frogs</code> Tee.</span>"
      ],
      tags: ["Next.js 16", "TypeScript", "Tailwind v4", "Etsy / Shopify Ready"],
      links: [
        { label: "Live Storefront Demo ↗", href: "https://a7mad7amdoun.github.io/the-wonder-bazzar/" }
      ],
      defaultRoute: 0,
      defaultViewport: "both",
      defaultMode: "dark",
      routes: [
        {
          label: "Storefront Home (/)",
          url: "a7mad7amdoun.github.io/the-wonder-bazzar/",
          modes: {
            dark: { desktop: "./assets/verified-captures/wonder-home-desktop-light.jpg", mobile: "./assets/verified-captures/wonder-home-mobile-light.jpg" },
            light: { desktop: "./assets/verified-captures/wonder-home-desktop-light.jpg", mobile: "./assets/verified-captures/wonder-home-mobile-light.jpg" }
          }
        },
        {
          label: "Complete Cabinet (/shop)",
          url: "a7mad7amdoun.github.io/the-wonder-bazzar/shop/",
          modes: {
            dark: { desktop: "./assets/verified-captures/wonder-shop-desktop-light.jpg", mobile: "./assets/verified-captures/wonder-shop-mobile-light.jpg" },
            light: { desktop: "./assets/verified-captures/wonder-shop-desktop-light.jpg", mobile: "./assets/verified-captures/wonder-shop-mobile-light.jpg" }
          }
        },
        {
          label: "Product Page ($21.99)",
          url: ".../products/too-close-to-the-sun/",
          modes: {
            dark: { desktop: "./assets/verified-captures/wonder-product-desktop-light.jpg", mobile: "./assets/verified-captures/wonder-product-mobile-light.jpg" },
            light: { desktop: "./assets/verified-captures/wonder-product-desktop-light.jpg", mobile: "./assets/verified-captures/wonder-product-mobile-light.jpg" }
          }
        }
      ]
    },
    {
      id: "tetoutalk",
      num: "06",
      title: "TetouTalk — Offline-First Tetouani Darija Learning App",
      scopeLabel: "Owned & Architected",
      scopeClass: "is-owned",
      tracks: ["design", "ops"],
      summary: "Solo-designed and built a zero-build SPA teaching authentic Northern Moroccan Darija (<code>Tetouan / Mdini</code>), combining IndexedDB offline persistence, Supabase RLS outbox sync, SM-2 spaced repetition, and dual Light/Dark themes.",
      attribution: "<strong>Attribution:</strong> 100% Owned &amp; Architected by Ahmed Hamdoun (<code>teacher and owner</code>) — curriculum taxonomy, phonetics system, trilingual UI, and offline sync engine.",
      bullets: [
        "<strong>Buildless Local-First Stack:</strong> Vanilla ES browser modules + <code>IndexedDB</code> mutation outbox syncing against <code>Supabase Row-Level Security</code> with zero framework overhead.",
        "<strong>Trilingual Phonetic + Vocalized Arabic Cards:</strong> Pairs <code>sa-LAM</code> Latin stress syllables directly with vocalized <code>السَّلام</code> (<code>HELLO</code>) over custom arched White Medina photography.",
        "<span class='deep-detail'><strong>Mint Daylight (<code>rgb(244,247,245)</code>) ↔ Emerald Nocturne (<code>rgb(10,20,17)</code>):</strong> Full <code>[data-theme='dark']</code> toggle tested across desktop &amp; mobile (<code>88efb1c</code>).</span>"
      ],
      tags: ["IndexedDB + Outbox", "Supabase RLS", "SM-2 SRS", "Light & Dark Themes"],
      links: [
        { label: "Launch TetouTalk ↗", href: "https://a7mad7amdoun.github.io/darija-tetouan/" }
      ],
      defaultRoute: 0,
      defaultViewport: "both",
      defaultMode: "light",
      routes: [
        {
          label: "Medina SPA (/)",
          url: "a7mad7amdoun.github.io/darija-tetouan/",
          modes: {
            light: { desktop: "./assets/verified-captures/tetoutalk-desktop-light.jpg", mobile: "./assets/verified-captures/tetoutalk-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/tetoutalk-desktop-dark.jpg", mobile: "./assets/verified-captures/tetoutalk-mobile-dark.jpg" }
          }
        }
      ]
    },
    {
      id: "scholarcomp",
      num: "07",
      title: "ScholarComp — Citation QA & Deterministic Python Verifier",
      scopeLabel: "QA & Tooling Audit",
      scopeClass: "is-live",
      tracks: ["ops"],
      summary: "Audited 320 claim-bearing rows in the live ScholarComp catalog (<code>1,311 competitions · 806 with results</code>), caught narrow-window subtitle truncation, authored <code>evidence-checker-fetch.py</code>, and issued the 3-rule <code>DATE-EVIDENCE-RULING.md</code> policy.",
      attribution: "<strong>Attribution:</strong> Live platform &amp; catalog built by <strong>Hamza Abdul-Tawwaab</strong>; 320-row DMV verification, 305 contiguous quote checks, <code>evidence-checker-fetch.py</code> &amp; <code>DATE-EVIDENCE-RULING.md</code> authored by Ahmed.",
      bullets: [
        "<strong>Deterministic Contiguous Verifier (<code>evidence-checker-fetch.py</code>):</strong> Strips HTML comments <em>before</em> tags, injects <code>\\x00</code> block boundaries so adjacent tags cannot fake quotes, splits PDF pages, and caps cache at 120MB with <code>%EOF</code> checks.",
        "<strong>Policy &amp; Data Rulings (<code>DATE-EVIDENCE-RULING.md</code>):</strong> Audited 50 context-dated DMV rows (<code>12</code> re-quoted verbatim, <code>34</code> flagged, <code>4</code> cleared), overriding two Black Nurses Association projected dates using primary cycle tables.",
        "<span class='deep-detail'><strong>Structural Bug Escalations:</strong> Flagged <code>120 Hours</code> subtitle clipping at narrow viewports plus broken org records (<code>UIL A+ Academics</code>, <code>tjas.org</code>, <code>VHSL</code> split) and resolved 40 verification defects.</span>"
      ],
      tags: ["Python Verifier", "320 DMV Rows", "DATE-EVIDENCE-RULING", "Viewport QA"],
      links: [
        { label: "scholarcomp.com/catalog ↗", href: "https://scholarcomp.com/competitions/catalog" }
      ],
      defaultRoute: 0,
      defaultViewport: "both",
      defaultMode: "dark",
      routes: [
        {
          label: "Catalog (1,311 Items)",
          url: "scholarcomp.com/competitions/catalog",
          modes: {
            light: { desktop: "./assets/verified-captures/scholarcomp-cat-desktop-light.jpg", mobile: "./assets/verified-captures/scholarcomp-cat-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/scholarcomp-cat-desktop-dark.jpg", mobile: "./assets/verified-captures/scholarcomp-cat-mobile-dark.jpg" }
          }
        },
        {
          label: "Editorial Home (/)",
          url: "scholarcomp.com",
          modes: {
            light: { desktop: "./assets/verified-captures/scholarcomp-home-desktop-light.jpg", mobile: "./assets/verified-captures/scholarcomp-home-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/scholarcomp-home-desktop-dark.jpg", mobile: "./assets/verified-captures/scholarcomp-home-mobile-dark.jpg" }
          }
        }
      ]
    },
    {
      id: "camp",
      num: "08",
      title: "Camp ISMAH Astra Redesign & ICNA GLA Concept Study",
      scopeLabel: "Redesigned Preview & Concept",
      scopeClass: "is-study",
      tracks: ["design", "ecom"],
      summary: "Reimagined Camp ISMAH as an 11-page woodland WordPress Astra child-theme static prototype (<code>Auto / Light / Dark</code> toggle, illustrated safety/lodging cards, tuition estimator), shown beside live <code>campismah.com</code> and the ICNA Greater LA civic concept.",
      attribution: "<strong>Attribution:</strong> Woodland Astra child-theme prototype &amp; Care cards designed by Ahmed (<code>camp-ismah-astra</code>); shown transparently alongside live <code>campismah.com</code> &amp; <code>ICNA GLA Concept</code> study.",
      bullets: [
        "<strong>Heavy Gradient -> Calm Botanical Clarity:</strong> Replaced heavy violet-fuchsia marketing slabs with airy forest sage, botanical rose accents, Cormorant Garamond type, and 18 woodland wayfinding stickers.",
        "<strong>Illustrated Parent Trust Section (<code>care.png</code>):</strong> Paired warm spot illustrations with practical parent questions (<code>Health & waterfront staff</code>, <code>Around the table</code>, <code>Where she sleeps</code>, <code>A short walk outdoors</code>).",
        "<span class='deep-detail'><strong>ICNA Greater LA Concept:</strong> Demonstrated multi-community event discovery (<code>A place to belong. A way to give back.</code>) with 3-step onboarding for volunteers and coordinators.</span>"
      ],
      tags: ["WordPress Astra", "Auto/Light/Dark", "11-Page Redesign", "Client Concept Study"],
      links: [
        { label: "Live Reference campismah.com ↗", href: "https://campismah.com" }
      ],
      defaultRoute: 0,
      defaultViewport: "both",
      defaultMode: "light",
      routes: [
        {
          label: "Woodland Redesign (Light/Dark)",
          url: "camp-ismah-astra / 11-page-preview",
          modes: {
            light: { desktop: "./assets/verified-captures/camp-ismah-desktop-light.jpg", mobile: "./assets/verified-captures/camp-ismah-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/camp-ismah-desktop-dark.jpg", mobile: "./assets/verified-captures/camp-ismah-mobile-dark.jpg" }
          }
        },
        {
          label: "Care Cards (Codex)",
          url: "codex-archive / camp-ismah-care",
          modes: {
            light: { desktop: "./assets/codex-proof/camp-ismah-desktop-mobile.jpg", mobile: "./assets/verified-captures/camp-ismah-mobile-light.jpg" },
            dark: { desktop: "./assets/codex-proof/camp-ismah-care.png", mobile: "./assets/verified-captures/camp-ismah-mobile-dark.jpg" }
          }
        },
        {
          label: "Live campismah.com",
          url: "campismah.com (live reference)",
          modes: {
            light: { desktop: "./assets/verified-captures/camp-ismah-live-baseline-desktop.jpg", mobile: "./assets/verified-captures/camp-ismah-live-baseline-mobile.jpg" },
            dark: { desktop: "./assets/verified-captures/camp-ismah-live-baseline-desktop.jpg", mobile: "./assets/verified-captures/camp-ismah-live-mobile-dark.jpg" }
          }
        },
        {
          label: "ICNA GLA Concept",
          url: "icna-gla-concept / dist",
          modes: {
            light: { desktop: "./assets/verified-captures/icna-gla-desktop-light.jpg", mobile: "./assets/verified-captures/icna-gla-mobile-light.jpg" },
            dark: { desktop: "./assets/verified-captures/icna-gla-desktop-light.jpg", mobile: "./assets/verified-captures/icna-gla-mobile-light.jpg" }
          }
        }
      ]
    }
  ];

  const CODEX_PROOFS = [
    {
      tag: "Life Is Temporary · Codex Nov 12",
      title: "Care & Support Courtyard (Evening Dark)",
      desc: "Warm architectural archway with lantern lighting balancing practical bereavement contact without clinical coldness.",
      img: "./assets/codex-proof/care-dark.png"
    },
    {
      tag: "Life Is Temporary · Codex",
      title: "4 Remembrance Identities (Qur'an · Hadith · Du'a · Care)",
      desc: "Four distinct visual card identities tested in Dark & Light modes for A place for the heart.",
      img: "./assets/codex-proof/remembrance-dark.png"
    },
    {
      tag: "Musayyir · Nonprofit Flow",
      title: "Friday Groceries (Make giving feel simple.)",
      desc: "Three-step nonprofit campaign clarity showing donors exactly what every dollar accomplishes.",
      img: "./assets/codex-proof/musayyir-friday-groceries.png"
    },
    {
      tag: "Musayyir · v15 Motion Preview",
      title: "The Operating Core (Your technology department.)",
      desc: "Interactive Enquiry -> Operating Core (Design / Build / Run / Improve) -> Named Output state diagram.",
      img: "./assets/codex-proof/musayyir-v15-operating-core.png"
    },
    {
      tag: "Camp ISMAH · Parent Trust",
      title: "Woodland Care & Safety Illustrations",
      desc: "Custom spot illustrations answering parent questions across health, dining, lodging, and grounds.",
      img: "./assets/codex-proof/camp-ismah-care.png"
    },
    {
      tag: "Inheriting Islam · Editorial Nav",
      title: "Open Qur'an Navigation Drawer",
      desc: "Three-column reading entry console (Begin learning, Read & practice, Learn with a teacher).",
      img: "./assets/codex-proof/quran-navigation-editorial.png"
    }
  ];

  const QA_CASES = {
    bna: {
      badgeClass: "is-override",
      badgeText: "POLICY OVERRIDE · DATE-EVIDENCE-RULING.MD",
      title: "Black Nurses Association Scholarship — Primary Cycle Override",
      summary: "Two unquoted future projections were reversed after Ahmed cross-checked primary historical cycle tables across all 50 context-dated DMV rows (12 re-quoted verbatim, 34 flagged, 4 cleared).",
      code: `# Rule 1: Verbatim primary cycle table overrides secondary inference
ROW_STATUS = "OVERRIDDEN -> RE-QUOTED"
verified_dates = check_primary_cycle_table(source_pdf)  # True verbatim span`
    },
    nullbyte: {
      badgeClass: "is-pass",
      badgeText: "VERIFIER GUARD · evidence-checker-fetch.py",
      title: "Stripping HTML Comments + Injecting \\x00 DOM Block Boundaries",
      summary: "Prevents adjacent DOM tags or hidden comments from stitching together into false contiguous quotes; caps downloaded HTML/PDF cache at 120MB with strict <code>%EOF</code> PDF footer validation.",
      code: `text = re.sub(r"<!--.*?-->", " ", html, flags=re.S)  # strip comments FIRST
text = re.sub(r"</?(p|div|li|td|tr|h[1-6])[^>]*>", "\\x00", text)
assert quote.lower() in normalized_contiguous_block  # no cross-node false pass`
    },
    hedged: {
      badgeClass: "is-override",
      badgeText: "HEDGED SENTENCE REJECTION · DMV AUDIT (320 ROWS)",
      title: "Automatic Rejection of Hedged 'Expected / Typically' Claims",
      summary: "Across 320 claim-bearing DMV rows & 305 contiguous checks, hedged future statements (<code>typically opens in spring</code>) were disqualified as verifiable dates unless paired with an anchored cycle table.",
      code: `if contains_hedged_qualifier(sentence) and not has_cycle_anchor(page):
    flag_row(row_id, reason="UNANCHORED_DATE_PROJECTION")`
    }
  };

  const LIT_PLATES = {
    "care-dark": {
      img: "./assets/codex-proof/care-dark.png",
      caption: "Nov 12 Codex review: 'There is room for you here.' courtyard in warm evening dark mode."
    },
    "care-light": {
      img: "./assets/codex-proof/care-light.png",
      caption: "Daylight archival paper etching version of the Care & Support courtyard."
    },
    "rem-dark": {
      img: "./assets/codex-proof/remembrance-dark.png",
      caption: "Four distinct visual card identities ('Qur'an', 'Hadith', 'Du'a', 'Care') — Dark theme."
    },
    "rem-light": {
      img: "./assets/codex-proof/remembrance-light.png",
      caption: "Four distinct visual card identities — Light parchment mode."
    },
    "covers": {
      img: "./assets/codex-proof/four-reading-covers.png",
      caption: "Unified reading cover study developed during Codex grief-reader sprints."
    },
    "scroll": {
      img: "./assets/verified/scroll.gif",
      caption: "Original recorded scroll-driven calligraphy parallax depth motion test from Inheriting Islam."
    }
  };

  const OUTREACH_TEMPLATES = {
    email: `Subject: [Role] — Ahmed Hamdoun | [Relevant project]

Hi [Name],

I’m Ahmed, an associate developer and bilingual design practitioner based in Tetouan, Morocco. I’m interested in [specific role or team] because [one genuine reason].

[Replace this line with a specific example from the relevant case study and explain how it relates to the job.]

Could we arrange a brief conversation about the role? I’d be glad to walk through the evidence and distinguish my contribution from the shared production work.

Best,
Ahmed Hamdoun`,
    loom: `[0:00–0:12] HOOK — "Hi [Name], I'm Ahmed from Tetouan (UTC+1). Instead of reading a resume, let me toggle two live systems I worked on."
[0:12–0:32] VISUAL PROOF — Open Musayyir EN -> Dark -> Arabic RTL switch, then A Room to Pray Light -> Dark sanctuary cove glow on both 1440px desktop and 390px mobile.
[0:32–0:52] SYSTEMS & QA — Show Wonder Bazzar Next.js 16 catalog + ScholarComp's evidence-checker-fetch.py (explain how \\x00 DOM boundary splitting prevented false quote matches across 320 DMV rows).
[0:52–1:15] CLOSE — "I work calmly across Figma, Tailwind/Next.js, Arabic RTL, and Python verification scripts with full EST morning overlap. Happy to run a free UX/QA audit on one of your live pages this week."`,
    teardown: `PERMISSIONLESS VALUE-FIRST TEARDOWN CHECKLIST
1. Pick 1 live product page or checkout/filter view on the hiring company's domain.
2. Test 390px mobile overflow, dark-mode contrast ratio, and long-title card clipping (like ScholarComp's 120 Hours subtitle catch).
3. Record a crisp 60–90s Loom showing:
   • What already works well (zero ego, specific praise)
   • One concrete viewport/theme/copy defect with DevTools repro
   • One minimal CSS/React patch snippet ready to paste
4. Attach your tailored portfolio link after verifying the public deployment: ?track=design | ?track=ecom | ?track=ops`
  };

  /* ---------- Utilities ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(text) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = text;
    t.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => { t.hidden = true; }, 2200);
  }

  function resolveModeObj(route, mode) {
    if (route.modes[mode]) return route.modes[mode];
    if (mode === "ar" && route.modes.light) return route.modes.light;
    return route.modes.light || route.modes.dark || Object.values(route.modes)[0];
  }

  /* ---------- 1. Global Site Theme & Brief Toggle ---------- */
  const themeBtn = $("#site-theme-toggle");
  const themeLabel = $("#site-theme-label");
  function setTheme(next, persist = true) {
    document.documentElement.dataset.siteTheme = next;
    themeBtn?.setAttribute("aria-pressed", String(next === "dark"));
    if (themeLabel) themeLabel.textContent = next === "dark" ? "Daylight" : "Dark mode";
    if (persist) { try { localStorage.setItem("ahmed-showcase-theme", next); } catch {} }
  }
  try {
    const saved = localStorage.getItem("ahmed-showcase-theme");
    if (saved === "light" || saved === "dark") setTheme(saved, false);
  } catch {}
  setTheme(document.documentElement.dataset.siteTheme === "dark" ? "dark" : "light", false);
  themeBtn?.addEventListener("click", () => setTheme(document.documentElement.dataset.siteTheme === "dark" ? "light" : "dark"));

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const header = $(".site-header");
  function updateHeader() {
    header?.classList.toggle("is-scrolled", scrollY > 48);
    const inner = $(".header-inner");
    if (inner) document.documentElement.style.setProperty("--header-offset",
      Math.ceil(inner.getBoundingClientRect().bottom + 24) + "px");
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", updateHeader);
  if ("ResizeObserver" in window && header) new ResizeObserver(updateHeader).observe($(".header-inner"));
  updateHeader();

  function toggleBriefMode(forceState) {
    const html = document.documentElement;
    const isNext = typeof forceState === "boolean" ? forceState : !html.classList.contains("is-brief-mode");
    html.classList.toggle("is-brief-mode", isNext);
    $$("#brief-toggle, #mobile-brief-toggle").forEach(b => b.setAttribute("aria-pressed", String(isNext)));
    showToast(isNext ? "60s Executive Brief enabled" : "Full deep-dive bullets shown");
  }
  $("#brief-toggle")?.addEventListener("click", () => toggleBriefMode());
  $("#mobile-brief-toggle")?.addEventListener("click", () => toggleBriefMode());

  /* ---------- 2. Mobile Navigation Drawer ---------- */
  const menuBtn = $("#menu-btn");
  const mobileDrawer = $("#mobile-drawer");
  function setMenu(open, restore = false) {
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.hidden = !open;
    header?.classList.toggle("is-menu-open", open);
    menuBtn?.setAttribute("aria-expanded", String(open));
    if (restore) menuBtn?.focus();
  }
  menuBtn?.addEventListener("click", () => setMenu(mobileDrawer.hidden));
  $$("#mobile-drawer a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  window.addEventListener("resize", () => { if (innerWidth >= 1200) setMenu(false); });
  document.addEventListener("click", e => {
    if (!mobileDrawer.hidden && !header?.contains(e.target)) setMenu(false);
  });

  /* ---------- 3. Hero Interactive Stage ---------- */
  // Public captures only. Keep the visible panel and its credit together.
  const studio = {
    musayyir: ["Musayyir", "I paired the Latin y with an Arabic shadda. Compare the mark in the desktop header and mobile navigation.", "#d88558"],
    room: ["A Room to Pray", "I proposed placing search on the wall of the prayer room. Hamza Abdul-Tawwaab worked on the maps and Astro implementation.", "#70adbf"],
    lit: ["Life Is Temporary", "I organized the homepage around three needs. Hamza Abdul-Tawwaab created the engraved oak above them.", "#9caa75"],
    firstadhan: ["First Adhān", "I explored daylight and indigo for the newborn guide. Hamza Abdul-Tawwaab refined the production interface.", "#9386d9"],
    wonder: ["The Wonder Bazzar", "I built the storefront with two partners. Compare how the product grid uses the available space on desktop and mobile.", "#e2a96d"],
    scholarcomp: ["ScholarComp", "Hamza Abdul-Tawwaab built the catalog. I audited citations and wrote a Python verifier to flag quotations stitched from separate passages.", "#62bba8"]
  };
  const studioKeys = Object.keys(studio);
  for (const key of ["wonder","scholarcomp"]) {
    const project = PROJECTS.find(p => p.id === key);
    const route = project.routes.find(r => key === "wonder" ? r.url.endsWith("the-wonder-bazzar/") : r.url.endsWith("/catalog"));
    const modes = {};
    for (const mode of key === "wonder" ? ["light"] : ["light","dark"]) {
      modes[mode] = { ...route.modes[mode], note: key === "wonder" ? "Storefront · original appearance" : "Competition catalog · " + mode };
    }
    HERO_STAGES[key] = { url: studio[key][0], modes, supportsAr:false };
  }
  function stepStudio(delta) {
    const i = studioKeys.indexOf(heroState.proj);
    heroState.proj = studioKeys[(i + delta + studioKeys.length) % studioKeys.length];
    syncHeroStage();
  }
  $("#studio-prev").onclick = () => stepStudio(-1);
  $("#studio-next").onclick = () => stepStudio(1);
  $("#hero-mobile-zoom").onclick = () => {
    const img = $("#hero-mobile-img");
    openLightbox(img.src, img.alt);
  };
  $("#studio-case").addEventListener("click",()=>showStory(stories.findIndex((_,i)=>caseKey(i)===heroState.proj)));
  $(".studio-tools").prepend($("#hero-zoom-btn"));
  const heroState = { proj: "musayyir", mode: "light" };
  function syncHeroStage() {
    const cfg = HERO_STAGES[heroState.proj];
    if (!cfg) return;
    const [title,decision,tint] = studio[heroState.proj];
    $("#studio-count").textContent = "0"+(studioKeys.indexOf(heroState.proj)+1)+" / 06";
    $("#studio-title").textContent = title;
    $("#studio-decision").textContent = decision;
    $("#studio-case").href = "#process";
    $(".hero-stage").style.setProperty("--tint", tint);
    const arBtn = $("#hero-ar-btn");
    if (arBtn) {
      arBtn.disabled = !cfg.supportsAr;
      arBtn.style.opacity = cfg.supportsAr ? "1" : "0.4";
    }
    if (heroState.mode === "ar" && !cfg.supportsAr) heroState.mode = "light";

    $('[data-hero-mode="dark"]').disabled = !cfg.modes.dark;
    if (!cfg.modes[heroState.mode]) heroState.mode = "light";
    const modeObj = cfg.modes[heroState.mode] || cfg.modes.light;
    $("#hero-desktop-img").src = modeObj.desktop;
    $("#hero-mobile-img").src = modeObj.mobile;
    const mixed = heroState.proj === "lit" && heroState.mode === "ar";
    $("#hero-desktop-img").alt = `${cfg.url} desktop ${mixed ? "English About study" : heroState.mode} capture`;
    $("#hero-mobile-img").alt = `${cfg.url} mobile ${heroState.mode === "ar" ? "Arabic RTL" : heroState.mode} capture`;
    $("#hero-url").textContent = `${cfg.url} · ${mixed ? "EN desktop / AR mobile" : heroState.mode.toUpperCase()} (1440px + 390px)`;
    $("#hero-stage-note").textContent = modeObj.note;
    for (const b of $$("[data-hero-proj], [data-hero-mode]")) {
      b.setAttribute("aria-pressed", String(b.dataset.heroProj === heroState.proj || b.dataset.heroMode === heroState.mode));
    }

    $$("[data-hero-proj]").forEach(b => b.classList.toggle("is-active", b.dataset.heroProj === heroState.proj));
    $$("[data-hero-mode]").forEach(b => b.classList.toggle("is-active", b.dataset.heroMode === heroState.mode));
  }
  $$("[data-hero-proj]").forEach(b => b.addEventListener("click", () => { heroState.proj = b.dataset.heroProj; syncHeroStage(); }));
  $$("[data-hero-mode]").forEach(b => b.addEventListener("click", () => { heroState.mode = b.dataset.heroMode; syncHeroStage(); }));
  $("#hero-zoom-btn")?.addEventListener("click", () => {
    const desktopSrc = $("#hero-desktop-img").src;
    openLightbox(desktopSrc, $("#hero-stage-note").textContent);
  });

  /* ---------- 4. Track Role Filtering (?track=all|design|ecom|ops) ---------- */
  let currentTrack = "all";
  function applyTrack(track, pushUrl = true) {
    currentTrack = Object.hasOwn(TRACK_COPY, track) ? track : "all";
    const info = TRACK_COPY[currentTrack];
    $("#hero-track-badge").textContent = info.badge;
    $("#hero-title").innerHTML = info.title;
    const [lead, action, target, chapter] = {
      all: ["I build English/Arabic interfaces, Next.js storefronts and Python verification tools. Based in Tetouan / Tangier, Morocco.", "See my contributions ↓", "#selected-work", 1],
      design: ["I created Musayyir’s bilingual mark and first English/Arabic website, then traced a mobile logo sizing regression.", "See frontend evidence ↓", "#selected-work", 2],
      ecom: ["I co-founded The Wonder Bazzar with two partners and built its Next.js storefront, with Etsy handling checkout.", "See storefront evidence ↓", "#selected-work", 6],
      ops: ["I audited 320 claim-bearing rows for ScholarComp and wrote a Python verifier for quotations. I also have 14 months of live multilingual support experience.", "See QA evidence ↓", "#selected-work", 7]
    }[currentTrack];
    $("#hero-lead").textContent = lead;
    const primary = $(".hero-cta-row .primary-btn");
    primary.textContent = action;
    primary.href = target;
    const slides = $("#role-deck") || document.createElement("a");
    slides.id = "role-deck";
    slides.className = "hero-brief-link";
    slides.href = "./pitch-deck.html#slide-" + chapter;
    slides.textContent = currentTrack === "all" ? "View slide deck ↗" : "Open related slides ↗";
    if (!slides.isConnected) $(".hero-cta-row").append(slides);
    $("#role-brief").href = "./recruiter-brief.html" + (currentTrack === "all" ? "" : "?track=" + currentTrack);
    $("#contact-brief").href = $("#role-brief").getAttribute("href");
    const role = {all:"Portfolio role",design:"Frontend and bilingual design",ecom:"E-commerce frontend",ops:"QA and operations"}[currentTrack];
    $("#contact-email").href = "mailto:aissatiahmed2@gmail.com?subject="+encodeURIComponent(role+" inquiry");
    $("#contact-context").textContent = currentTrack === "all" ? "Open to local and remote associate frontend, web production and product QA roles. Share the role or problem your team needs help solving." : "Interested in "+role.toLowerCase()+"? Share the role, scope or problem your team needs help solving.";
    for(const link of $$("[data-proof-case]")){
      const q=new URLSearchParams();
      if(currentTrack!=="all") q.set("track",currentTrack);
      q.set("case",link.dataset.proofCase);
      link.href="?"+q.toString()+"#process";
    }
    for (const heading of document.querySelectorAll(".lab-title")) heading.style.scrollMarginTop = "8rem";

    $$("[data-track-btn], [data-hiring-track]").forEach(btn => {
      const selected = (btn.dataset.trackBtn || btn.dataset.hiringTrack) === currentTrack;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });
    heroState.proj = ({ecom:"wonder",ops:"scholarcomp"})[currentTrack] || "musayyir";
    syncHeroStage();
    showStory(stories.findIndex((_,i)=>caseKey(i)===heroState.proj));
    const featured = $(".featured-grid");
    const order = ["design", "ecom", "ops"];
    const cases = $$(".featured-case", featured);
    cases.sort((a, b) => Number(b.dataset.featuredTrack === currentTrack) - Number(a.dataset.featuredTrack === currentTrack)
      || order.indexOf(a.dataset.featuredTrack) - order.indexOf(b.dataset.featuredTrack));
    cases.forEach(card => featured.append(card));

    const mount = $("#projects-mount");
    const cards = $$(".project-card", mount);
    cards.forEach(card => {
      const cardTracks = (card.dataset.tracks || "").split(",");
      const matches = currentTrack === "all" || cardTracks.includes(currentTrack);
      card.classList.toggle("is-dimmed", !matches);

    });

    // Keep visual and keyboard order aligned, with original order within each group.
    const ranked = [...cards].sort((a, b) =>
      Number(a.classList.contains("is-dimmed")) - Number(b.classList.contains("is-dimmed")) ||
      PROJECTS.findIndex(p => p.id === a.dataset.projId) - PROJECTS.findIndex(p => p.id === b.dataset.projId));
    ranked.forEach(card => mount.append(card));
    renderPitch(activePitch);

    if (pushUrl) {
      const url = new URL(window.location.href);
      url.searchParams.delete("case");
      if (currentTrack === "all") url.searchParams.delete("track");
      else url.searchParams.set("track", currentTrack);
      window.history.replaceState({}, "", url.toString());
    }
  }
  $$("[data-track-btn], [data-hiring-track]").forEach(b => b.addEventListener("click", () => applyTrack(b.dataset.trackBtn || b.dataset.hiringTrack, true)));

  /* ---------- 5. Render All 8 Project Workbenches ---------- */
  const projStates = {};
  function renderProjectMedia(p) {
    const st = projStates[p.id];
    const route = p.routes[st.routeIdx] || p.routes[0];
    const modes = Object.keys(route.modes).filter((key, i, keys) =>
      !keys.slice(0, i).some(other => route.modes[other].desktop === route.modes[key].desktop
        && route.modes[other].mobile === route.modes[key].mobile));
    if (!modes.includes(st.mode)) st.mode = modes.includes("light") ? "light" : modes[0];
    const pair = resolveModeObj(route, st.mode);
    const one = modes.length === 1;
    const shared = device => modes.some(key => key !== st.mode && route.modes[key][device] === pair[device]);
    const appearance = one ? "recorded appearance" : st.mode;
    const desktopMode = p.id === "lit" && st.mode === "ar" ? "English About study" : shared("desktop") ? "shared study across selections" : appearance;
    const mobileMode = route.label.includes("Kiosk") ? "related home screen" : route.label.includes("Qur'an Nav") ? "related learning homepage" : p.id === "lit" && route.label.includes("Remembrance") ? "related mobile study (not a matching card capture)" :
      shared("mobile") ? "shared mobile study across selections" : appearance;
    const captureLabel = st.viewport === "desktop" ? desktopMode : st.viewport === "mobile" ? mobileMode : `${desktopMode} desktop / ${mobileMode} mobile`;

    let frameHtml = "";
    if (st.viewport === "desktop") {
      frameHtml = `
        <div class="browser-frame">
          <div class="browser-chrome">
            <div class="chrome-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="chrome-url">${route.url} · Desktop 1440×900</div>
          </div>
          <div class="browser-viewport" data-zoom-src="${pair.desktop}" data-zoom-cap="${p.title} — ${route.label} Desktop">
            <img src="${pair.desktop}" alt="${p.title} ${route.label} desktop ${desktopMode}" loading="lazy" decoding="async" />
          </div>
        </div>`;
    } else if (st.viewport === "mobile") {
      frameHtml = `
        <div class="phone-frame solo-phone" data-zoom-src="${pair.mobile}" data-zoom-cap="${p.title} — ${route.label} Mobile (390px)">
          <div class="phone-viewport">
            <img src="${pair.mobile}" alt="${p.title} ${route.label} mobile 390px ${mobileMode}" loading="lazy" decoding="async" />
          </div>
        </div>`;
    } else {
      frameHtml = `
        <div class="dual-frame-wrap">
          <div class="browser-frame">
            <div class="browser-chrome">
              <div class="chrome-dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <div class="chrome-url">${route.url}</div>
            </div>
            <div class="browser-viewport" data-zoom-src="${pair.desktop}" data-zoom-cap="${p.title} — ${route.label} Desktop">
              <img src="${pair.desktop}" alt="${p.title} ${route.label} desktop ${desktopMode}" loading="lazy" decoding="async" />
            </div>
          </div>
          <div class="phone-frame" data-zoom-src="${pair.mobile}" data-zoom-cap="${p.title} — ${route.label} Mobile (390px)">
            <div class="phone-viewport">
              <img src="${pair.mobile}" alt="${p.title} ${route.label} mobile 390px ${mobileMode}" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>`;
    }

    const modeButtons = modes.map(key => `<button class="seg-btn ${st.mode === key ? "is-active" : ""}" type="button" data-proj-mode="${key}"${key === "ar" ? ' lang="ar" dir="rtl"' : ""}>${one ? "Recorded appearance" : key === "ar" ? "العربية" : key === "light" ? "Light" : "Dark"}</button>`).join("");

    const routeButtons = p.routes.map((r, i) =>
      `<button class="route-btn ${i === st.routeIdx ? "is-active" : ""}" type="button" data-proj-route="${i}">${r.label}</button>`
    ).join("");

    return `
      <div class="workbench-controls">
        <div class="ctrl-row">
          <div class="segmented-control" role="group" aria-label="Viewport for ${p.title}">
            <button class="seg-btn ${st.viewport === "both" ? "is-active" : ""}" type="button" data-proj-vp="both">Both</button>
            <button class="seg-btn ${st.viewport === "desktop" ? "is-active" : ""}" type="button" data-proj-vp="desktop">Desktop</button>
            <button class="seg-btn ${st.viewport === "mobile" ? "is-active" : ""}" type="button" data-proj-vp="mobile">Mobile 390px</button>
          </div>
          <div class="segmented-control" role="group" aria-label="Theme for ${p.title}">
            ${modeButtons}
          </div>
        </div>
        ${p.routes.length > 1 ? `<div class="route-pills" role="group" aria-label="Routes for ${p.title}">${routeButtons}</div>` : ""}
      </div>
      <div class="workbench-stage">
        ${frameHtml}
      </div>
      <div class="media-footnote">
        <span>Active capture: <strong>${route.label}</strong> (${captureLabel})</span>
        <button class="pill-btn" type="button" data-zoom-src="${st.viewport === "mobile" ? pair.mobile : pair.desktop}" data-zoom-cap="${p.title} — ${route.label}">Zoom ↗</button>
      </div>
    `;
  }

  function buildProjects() {
    const mount = $("#projects-mount");
    if (!mount) return;
    mount.innerHTML = PROJECTS.map((p, idx) => {
      projStates[p.id] = { routeIdx: p.defaultRoute, viewport: p.defaultViewport, mode: p.defaultMode };
      const rev = idx % 2 === 1 ? "is-reverse" : "";
      const story = stories.find(item=>item[1]===p.id);
      const bulletsHtml = p.bullets.map(b => `<li${b.includes("deep-detail") ? ' class="deep-detail"' : ""}>${b}</li>`).join("");
      const tagsHtml = p.tags.map(t => `<span class="tech-tag">${t}</span>`).join("");
      const linksHtml = p.links.map(l => `<a class="ext-link" href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`).join("");

      return `
        <article id="proj-${p.id}" class="project-card ${rev}" data-proj-id="${p.id}" data-tracks="${p.tracks.join(",")}">
          <div class="project-media-col" id="media-${p.id}">
            ${renderProjectMedia(p)}
          </div>
          <div class="project-body-col">
            <div class="project-meta-top">
              <span class="proj-index">${p.num}</span>
              <span class="scope-pill ${p.scopeClass}">${p.scopeLabel}</span>
            </div>
            <h3 class="proj-title">${story[0]}${p.id==="inheriting"?" &amp; First Adhān":""}</h3>
            <strong class="case-role">${story[8]}</strong>
            <p class="proj-summary">${story[6]}</p>
            <div class="proj-attribution">${story[7]}</div>
            <details class="case-notes"><summary>Design and technical details</summary>
            <ul class="decision-list">${bulletsHtml}</ul>
            <div class="tag-cloud">${tagsHtml}</div>
            </details><div class="proj-links">${linksHtml}</div>
          </div>
        </article>`;
    }).join("");

    mount.addEventListener("click", e => {
      const vpBtn = e.target.closest("[data-proj-vp]");
      const modeBtn = e.target.closest("[data-proj-mode]");
      const routeBtn = e.target.closest("[data-proj-route]");
      const zoomEl = e.target.closest("[data-zoom-src]");

      if (zoomEl) {
        openLightbox(zoomEl.dataset.zoomSrc, zoomEl.dataset.zoomCap || "Screenshot");
        return;
      }

      const card = e.target.closest("[data-proj-id]");
      if (!card) return;
      const p = PROJECTS.find(x => x.id === card.dataset.projId);
      if (!p) return;
      const st = projStates[p.id];

      if (vpBtn) st.viewport = vpBtn.dataset.projVp;
      else if (modeBtn) st.mode = modeBtn.dataset.projMode;
      else if (routeBtn) st.routeIdx = Number(routeBtn.dataset.projRoute);
      else return;

      const mediaCol = $(`#media-${p.id}`);
      if (mediaCol) {
        const pressed = vpBtn || modeBtn || routeBtn;
        const attr = vpBtn ? "data-proj-vp" : modeBtn ? "data-proj-mode" : "data-proj-route";
        const value = pressed.getAttribute(attr);
        mediaCol.innerHTML = renderProjectMedia(p);
        enhanceControls(mediaCol);
        mediaCol.querySelector(`[${attr}="${value}"]`)?.focus({ preventScroll: true });
      }
    });
  }

  /* ---------- 6. Render Codex Proof Grid ---------- */
  function buildCodexArchive() {
    const mount = $("#codex-mount");
    if (!mount) return;
    mount.innerHTML = CODEX_PROOFS.map(item => `
      <article class="codex-card">
        <div class="codex-thumb" data-zoom-src="${item.img}" data-zoom-cap="${item.title}">
          <img src="${item.img}" alt="${item.title}" loading="lazy" decoding="async" />
        </div>
        <div class="codex-card-body">
          <span class="codex-tag">${item.tag}</span>
          <h3 class="codex-card-title">${item.title}</h3>
          <p class="codex-card-desc">${item.desc}</p>
        </div>
      </article>
    `).join("");

    mount.addEventListener("click", e => {
      const z = e.target.closest("[data-zoom-src]");
      if (z) openLightbox(z.dataset.zoomSrc, z.dataset.zoomCap);
    });
  }

  function enhanceControls(root = document) {
    $$(".seg-btn, .lens-pill, .route-btn, .swatch-btn", root).forEach(btn =>
      btn.setAttribute("aria-pressed", String(btn.classList.contains("is-active"))));
    $$("[data-zoom-src]:not(button)", root).forEach(el => {
      el.tabIndex = 0;
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", `Inspect ${el.dataset.zoomCap || "capture"} fullscreen`);
    });
  }
  document.addEventListener("click", () => enhanceControls());
  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-zoom-src]:not(button)")) {
      e.preventDefault(); e.target.click();
    }
  });

  /* ---------- 7. Interactive Decision & QA Labs ---------- */
  // Lab 1: Room Compare
  const roomStage = $("#room-compare-stage");
  $("#room-split-range")?.addEventListener("input", e => {
    roomStage.style.setProperty("--split", `${e.target.value}%`);
  });
  function setRoomSplit(e) {
    const rect = roomStage.getBoundingClientRect();
    const range = $("#room-split-range");
    range.value = Math.max(Number(range.min), Math.min(Number(range.max), Math.round((e.clientX - rect.left) / rect.width * 100)));
    range.dispatchEvent(new Event("input", { bubbles: true }));
  }
  roomStage?.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0) return;
    roomStage.setPointerCapture(e.pointerId);
    setRoomSplit(e);
  });
  roomStage?.addEventListener("pointermove", e => {
    if (roomStage.hasPointerCapture(e.pointerId)) setRoomSplit(e);
  });
  $$("[data-room-preset]").forEach(btn => btn.addEventListener("click", () => {
    $$("[data-room-preset]").forEach(b => b.classList.toggle("is-active", b === btn));
    const mode = btn.dataset.roomPreset;
    const labels = { night: ["Daylight sanctuary", "Night sanctuary"], warmday: ["Warm wall study", "Day wall study"], kiosk: ["Live daylight sanctuary", "2027 kiosk concept"] };
    $("#room-compare-top").alt = labels[mode][0];
    $("#room-compare-base").alt = labels[mode][1];
    $("#room-left-label").textContent = labels[mode][0];
    $("#room-right-label").textContent = labels[mode][1];
    if (mode === "warmday") {
      $("#room-compare-base").src = "./assets/featured/day.webp";
      $("#room-compare-top").src = "./assets/featured/warm.webp";
    } else if (mode === "night") {
      $("#room-compare-base").src = "./assets/verified-captures/room-home-desktop-dark.jpg";
      $("#room-compare-top").src = "./assets/verified-captures/room-home-desktop-light.jpg";
    } else {
      $("#room-compare-base").src = "./assets/generated/room-2027-concept.jpg";
      $("#room-compare-top").src = "./assets/verified-captures/room-home-desktop-light.jpg";
    }
  }));

  // Lab 2: Musayyir Mark Scale & Palette
  const markStage = $("#mark-stage");
  $("#mark-size-range")?.addEventListener("input", e => {
    markStage.style.setProperty("--mark-w", `${e.target.value}px`);
    $("#mark-px-readout").textContent = `Width: ${e.target.value}px`;
  });
  $$("[data-mark-mode]").forEach(btn => btn.addEventListener("click", () => {
    $$("[data-mark-mode]").forEach(b => b.classList.toggle("is-active", b === btn));
    const m = btn.dataset.markMode;
    markStage.classList.toggle("is-dark-surface", m === "dark");
    $("#mark-preview-img").src =
      m === "dark" ? "./assets/featured/lockup-night.webp"
      : m === "ar" ? "./assets/featured/lockup-ar.webp"
      : "./assets/featured/lockup-en.webp";
  }));
  $$("[data-swatch]").forEach(btn => btn.addEventListener("click", () => {
    $$("[data-swatch]").forEach(b => b.classList.toggle("is-active", b === btn));
    const [bg, fg, label] = btn.dataset.swatch.split("|");
    const c = $("#mark-sample-card");
    c.style.background = bg;
    c.style.color = fg;
    c.textContent = `Southside Neighbors Pantry · ${label}`;
  }));

  // Lab 3: ScholarComp Evidence Verifier & Truncation
  function renderQaCase(key) {
    const c = QA_CASES[key] || QA_CASES.bna;
    $("#qa-verdict-box").innerHTML = `
      <span class="verdict-pill ${c.badgeClass}">${c.badgeText}</span>
      <div style="font-weight:700;margin-bottom:0.35rem;">${c.title}</div>
      <div style="color:var(--ink-soft);">${c.summary}</div>
      <pre class="code-snippet"><code>${c.code.replace(/</g, "&lt;")}</code></pre>
    `;
  }
  $$("[data-qa-case]").forEach(btn => btn.addEventListener("click", () => {
    $$("[data-qa-case]").forEach(b => b.classList.toggle("is-active", b === btn));
    renderQaCase(btn.dataset.qaCase);
  }));
  $("#trunc-width-range")?.addEventListener("input", e => {
    $("#trunc-sim").style.setProperty("--sim-w", `${e.target.value}%`);
  });

  // Lab 4: Life Is Temporary Care & Parallax Plate Switcher
  $$("[data-lit-plate]").forEach(btn => btn.addEventListener("click", () => {
    $$("[data-lit-plate]").forEach(b => b.classList.toggle("is-active", b === btn));
    const p = LIT_PLATES[btn.dataset.litPlate];
    if (p) {
      $("#lit-lab-img").src = p.img;
      $("#lit-lab-caption").textContent = p.caption;
    }
  }));

  // TetouTalk offline architecture model. Intentionally in memory; never contacts production.
  (() => {
    const lab = $("#sync-lab");
    if (!lab) return;
    const local = $("#sync-local"), pending = $("#sync-pending"), remote = $("#sync-remote");
    const connect = $("#sync-connect"), send = $("#sync-send"), loss = $("#sync-loss");
    const status = $("#sync-status"), history = $("#sync-history");
    let online = false, sequence = 0, queue = [], accepted = new Set();
    function render(message) {
      local.textContent = String(sequence);
      pending.textContent = String(queue.length);
      remote.textContent = String(accepted.size);
      connect.textContent = "Connection: " + (online ? "online" : "offline");
      connect.setAttribute("aria-pressed", String(online));
      send.disabled = !online || queue.length === 0;
      status.textContent = message;
      history.replaceChildren();
      const recent = Array.from({length: Math.min(5, sequence)}, (_, i) => sequence - i);
      if (!recent.length) history.textContent = "No changes yet.";
      recent.forEach(id => {
        const pill = document.createElement("span");
        const awaiting = queue.includes(id);
        pill.textContent = "Change " + id + " · " + (awaiting ? (accepted.has(id) ? "reply lost" : "queued") : "acknowledged");
        pill.dataset.state = awaiting ? "pending" : "accepted";
        history.append(pill);
      });
    }
    $("#sync-practice").addEventListener("click", () => {
      queue.push(++sequence);
      render(online ? "Practice saved locally. Sync to send the queued delta." : "Practice saved locally. Change queued while offline.");
    });
    connect.addEventListener("click", () => {
      online = !online;
      render(online ? "Connection restored. Sync now to send pending changes." : "Offline again. Local practice still works.");
    });
    send.addEventListener("click", () => {
      if (!online || !queue.length) return;
      const previous = accepted.size;
      queue.forEach(id => accepted.add(id));
      const applied = accepted.size - previous;
      const duplicates = queue.length - applied;
      if (loss.checked) {
        loss.checked = false;
        render("Server applied " + applied + " new change(s), but the reply was lost. Pending IDs are retained for retry.");
      } else {
        queue = [];
        render("Sync acknowledged. " + applied + " new change(s) applied; " + duplicates + " duplicate(s) ignored.");
      }
    });
    $("#sync-reset").addEventListener("click", () => {
      online = false; sequence = 0; queue = []; accepted = new Set(); loss.checked = false;
      render("Offline. Record practice to queue a change.");
    });
    render("Offline. Record practice to queue a change.");
  })();

  // Wonder Bazzar commerce decision model. Synthetic example; no transaction.
  (() => {
    if (!$("#commerce-lab")) return;
    const color = $("#commerce-color"), size = $("#commerce-size"), route = $("#commerce-route");
    const money = new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"});
    function render() {
      const adjustment = {"2XL":2,"3XL":4}[size.value] || 0;
      const available = !(color.value === "ink" && size.value === "3XL");
      const etsy = route.value === "etsy";
      $("#commerce-id").textContent = "sample-" + color.value + "-" + size.value.toLowerCase();
      $("#commerce-availability").textContent = available ? "Available" : "Unavailable";
      $("#commerce-price").textContent = money.format(24 + adjustment);
      $("#commerce-price-rule").textContent = "$24 base + $" + adjustment + " size adjustment";
      $("#commerce-cta").textContent = etsy ? "View on Etsy" : available ? "Add to Cart (local)" : "Sold Out (local)";
      $("#commerce-explanation").textContent = etsy
        ? "The listing controls actual options, stock, shipping and payment. Local sample availability is not live Etsy inventory."
        : available ? "The variant can enter a local cart. A cart does not prove that payment is implemented."
        : "The purchase panel disables adding an unavailable variant to the local cart.";
      $("#commerce-checkout-status").textContent = route.value === "flag"
        ? "Configuration flag present ≠ payment ready. The native checkout function is still a stub."
        : "Native checkout is not connected.";
    }
    [color,size,route].forEach(el => el.addEventListener("change",render));
    $("#commerce-reset").addEventListener("click",() => {
      color.value="ink";size.value="M";route.value="etsy";render();
    });
    render();
  })();

  /* ---------- 8. Live 4-Zone Timezone Clock ---------- */
  function updateClocks() {
    const now = new Date();
    const fmt = tz => new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      weekday: "short"
    }).format(now);
    const ma = $("#tz-ma");
    const uk = $("#tz-uk");
    const ny = $("#tz-ny");
    const sf = $("#tz-sf");
    if (ma) ma.textContent = fmt("Africa/Casablanca");
    if (uk) uk.textContent = fmt("Europe/London");
    if (ny) ny.textContent = fmt("America/New_York");
    if (sf) sf.textContent = fmt("America/Los_Angeles");
  }
  updateClocks();
  setInterval(updateClocks, 30000);

  /* ---------- 9. FAQ Accordion & Outreach Studio ---------- */
  $$("#faq-list .faq-trigger").forEach(trig => trig.addEventListener("click", () => {
    const exp = trig.getAttribute("aria-expanded") === "true";
    trig.setAttribute("aria-expanded", String(!exp));
    trig.querySelector("span[aria-hidden]").textContent = exp ? "+" : "−";
    trig.nextElementSibling.hidden = exp;
  }));

  let activePitch = "email";
  function pitchText(tab) {
    const url = new URL(location.href);
    url.hash = "";
    url.search = "";
    if (currentTrack !== "all") url.searchParams.set("track", currentTrack);
    const share = url.protocol === "https:" && !["localhost", "127.0.0.1"].includes(url.hostname)
      ? url.href : "[verified public portfolio URL]";
    const examples = {
      all: "My work spans the original bilingual Musayyir website, a co-founded Next.js storefront, and Python citation QA.",
      design: "I built the initial Musayyir bilingual site and brand mark, and diagnosed a mobile logo regression. Production evolved with Hamza Abdul-Tawwaab.",
      ecom: "As co-founder of The Wonder Bazzar, I implemented the Next.js storefront and commerce-provider abstraction alongside two partners.",
      ops: "For ScholarComp, I audited 320 claim-bearing rows and wrote a Python citation verifier for the platform built by Hamza Abdul-Tawwaab."
    };
    const message = tab === "email" ? OUTREACH_TEMPLATES.email.replace("[Replace this line with a specific example from the relevant case study and explain how it relates to the job.]", examples[currentTrack] + " [Connect this to the job.]") : OUTREACH_TEMPLATES[tab];
    return message + "\n\nPortfolio: " + share;
  }
  function renderPitch(tab) {
    activePitch = tab;
    $("#outreach-body").textContent = pitchText(tab);
    $$("[data-pitch-tab]").forEach(b => b.classList.toggle("is-active", b.dataset.pitchTab === tab));
  }
  $$("[data-pitch-tab]").forEach(b => b.addEventListener("click", () => renderPitch(b.dataset.pitchTab)));
  $("#copy-pitch-btn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pitchText(activePitch));
      showToast("Template copied to clipboard");
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents($("#outreach-body"));
      selection?.removeAllRanges();
      selection?.addRange(range);
      showToast("Template selected — use Copy");
    }
  });

  /* ---------- 10. Lightbox & Command Palette ---------- */
  const lightbox = $("#lightbox-modal");
  let activeModal = null, returnFocus = null, previousOverflow = "";
  function showModal(modal, focusTarget) {
    if (activeModal) closeModal();
    if (!mobileDrawer.hidden) setMenu(false, true);
    returnFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    $$("body > header, body > main, body > footer, body > .skip-link").forEach(el => el.inert = true);
    activeModal = modal;
    modal.hidden = false;
    focusTarget?.focus();
  }
  function closeModal(restore = true) {
    if (!activeModal) return;
    activeModal.hidden = true;
    activeModal = null;
    document.body.style.overflow = previousOverflow;
    $$("body > header, body > main, body > footer, body > .skip-link").forEach(el => el.inert = false);
    if (restore && returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  }
  function openLightbox(src, title) {
    $("#lightbox-img").src = src;
    $("#lightbox-img").alt = title || "Project capture";
    $("#lightbox-title").textContent = title || "Capture Preview";
    showModal(lightbox, $("#lightbox-close"));
  }
  $("#lightbox-close")?.addEventListener("click", () => closeModal());
  lightbox?.addEventListener("click", e => { if (e.target === lightbox) closeModal(); });

  const CMD_ITEMS = [
    ...PROJECTS.map(p => ({ label: `${p.num} · ${p.title}`, kind: "PROJECT", action: () => $(`#proj-${p.id}`)?.scrollIntoView({ behavior: reduceMotion.matches ? "instant" : "smooth" }) })),
    { label: "Filter: Product & Design Engineering (?track=design)", kind: "LENS", action: () => { applyTrack("design"); $("#works")?.scrollIntoView({ behavior: reduceMotion.matches ? "instant" : "smooth" }); } },
    { label: "Filter: Brand, Next.js & E-Commerce (?track=ecom)", kind: "LENS", action: () => { applyTrack("ecom"); $("#works")?.scrollIntoView({ behavior: reduceMotion.matches ? "instant" : "smooth" }); } },
    { label: "Filter: QA, Data & Bilingual Ops (?track=ops)", kind: "LENS", action: () => { applyTrack("ops"); $("#works")?.scrollIntoView({ behavior: reduceMotion.matches ? "instant" : "smooth" }); } },
    { label: "Jump to Decision Labs (Lighting / Mark Scale / ScholarComp)", kind: "SECTION", action: () => $("#labs")?.scrollIntoView({ behavior: reduceMotion.matches ? "instant" : "smooth" }) },
    { label: "Toggle Portfolio Daylight / Nocturne Dark Mode", kind: "ACTION", action: () => themeBtn?.click() },
    { label: "Toggle 60s Executive Brief Scan Mode", kind: "ACTION", action: () => toggleBriefMode() }
  ];

  const cmdModal = $("#cmd-modal");
  const cmdInput = $("#cmd-input");
  const cmdResults = $("#cmd-results");

  function renderCmd(filter = "") {
    const q = filter.trim().toLowerCase();
    const list = CMD_ITEMS.filter(i => !q || i.label.toLowerCase().includes(q) || i.kind.toLowerCase().includes(q));
    cmdResults.innerHTML = list.map((item, i) => `
      <button class="cmd-item" type="button" data-cmd-idx="${i}">
        <span>${item.label}</span>
        <span class="cmd-kind">${item.kind}</span>
      </button>
    `).join("") || '<p class="cmd-empty" role="status">No matching commands.</p>';
    $$("[data-cmd-idx]", cmdResults).forEach((btn, i) => btn.addEventListener("click", () => {
      closeModal();
      list[i].action();
    }));
  }

  function openCmd() {
    cmdInput.value = "";
    renderCmd();
    showModal(cmdModal, cmdInput);
  }
  $("#cmd-trigger")?.addEventListener("click", openCmd);
  $("#mobile-cmd-trigger")?.addEventListener("click", openCmd);
  $("#cmd-close")?.addEventListener("click", () => closeModal());
  cmdModal?.addEventListener("click", e => { if (e.target === cmdModal) closeModal(); });
  cmdInput?.addEventListener("input", e => renderCmd(e.target.value));

  document.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (activeModal === cmdModal) closeModal();
      else openCmd();
    } else if (e.key === "Escape") {
      if (activeModal) closeModal();
      else if (!mobileDrawer.hidden) setMenu(false, true);
    } else if (activeModal && e.key === "Tab") {
      const items = $$('button:not([disabled]), input:not([disabled]), a[href]', activeModal);
      const first = items[0], last = items.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    } else if (activeModal === cmdModal && ["ArrowDown", "ArrowUp", "Enter"].includes(e.key)) {
      const items = $$(".cmd-item", cmdResults);
      const idx = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const next = idx < 0 ? (e.key === "ArrowDown" ? 0 : items.length - 1) :
          (idx + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        items[next]?.focus();
      } else if (document.activeElement === cmdInput && items.length) { e.preventDefault(); items[0].click(); }
    }
  });

  function initReveals() {
    if (reduceMotion.matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.add("is-visible");
        observer.unobserve(target);
      }
    }), { threshold: 0.08 });
    $$(".section-header, .project-card, .codex-card, .lab-panel, .timeline-item, .timezone-card, .faq-list, .outreach-studio").forEach(el => {
      el.classList.add("reveal"); observer.observe(el);
    });
  }

  // Pair related artifacts without inferring authorship or chronology from filenames.
  // Name, project, paired assets, captions, contribution, context, role, credit label.
  const stories = [
    ["Musayyir","musayyir","./assets/featured/lockup-en.webp","./assets/verified-captures/musayyir-home-desktop-light.jpg","Approved wordmark","Homepage in use","I paired a Latin y with an Arabic shadda and built the first English and Arabic site. When the mark shrank on mobile, I traced the sizing problem.","Hamza Abdul-Tawwaab and I continued the production work together. The header shows how the mark fits beside the navigation.","Brand design & frontend","Shared production"],
    ["A Room to Pray","room","./assets/featured/warm.webp","./assets/verified-captures/room-home-desktop-light.jpg","Warm wall study","Daylight search","I put the search field on the prayer room wall so a traveler could start searching inside a familiar scene.","Hamza Abdul-Tawwaab worked on Astro, maps and multilingual indexing. The site covers airports, universities and hospitals. Airport photo by Supanut Arunoprayote (CC BY 4.0).","Concept & interaction design","Production engineering"],
    ["Life Is Temporary","lit","./assets/codex-proof/care-light.png","./assets/verified-captures/lit-home-desktop-light.jpg","Care courtyard study","Three paths on the homepage","I organized the page around the visitor’s situation, whether someone died, they were grieving or they wanted to help. I also directed the care courtyard.","Hamza Abdul-Tawwaab drew the engraved oak. The homepage uses it above the choices. The live site also offers planning guides and a directory.","Art direction & navigation","Illustration & product"],
    ["Inheriting Islam","inheriting","./assets/codex-proof/quran-navigation-editorial.png","./assets/verified-captures/iq-home-desktop-dark.jpg","Navigation study","Qur’an learning interface","I designed the early visual system and explored how an open Qur’an menu could keep lessons and teacher information within reach.","Hamza Abdul-Tawwaab refined the production interfaces. Compare my navigation study with the learning screen, each serving a different task.","Visual design & prototyping","Production refinement"],
    ["First Adhān","inheriting","./assets/verified-captures/firstadhan-home-desktop-light.jpg","./assets/verified-captures/firstadhan-home-desktop-dark.jpg","Dawn theme","Indigo theme","I explored how the newborn guide could move from warm daylight to indigo at night while keeping its reading hierarchy familiar.","Hamza Abdul-Tawwaab helped refine the production interface. The guide groups advice by moments such as the first hours and seventh day. Both images are theme variants.","Theme design","Production refinement"],
    ["ScholarComp","scholarcomp","./assets/verified-captures/scholarcomp-home-desktop-light.jpg","./assets/verified-captures/scholarcomp-cat-desktop-dark.jpg","Editorial homepage","Competition catalog","I wrote a Python verifier that rejects quotations stitched from unrelated passages. I audited 320 rows, checked 305 quotations and corrected 40 link or copy issues.","Hamza Abdul-Tawwaab built the catalog. The screens show what I audited. The interactive quote test demonstrates my verification rule.","QA & Python development","Catalog engineering"],
    ["The Wonder Bazzar","wonder","./assets/verified-captures/wonder-shop-desktop-light.jpg","./assets/verified-captures/wonder-product-desktop-light.jpg","Browse the collection","Inspect a product","I co-founded the label and built the Next.js storefront with two partners. I kept product browsing on our site and handed checkout to Etsy.","Three of us worked on the brand and store. These are two steps in the shopping flow. Etsy handles the transaction.","Co-founder & frontend developer","Team of three"],
    ["TetouTalk","tetoutalk","./assets/verified-captures/tetoutalk-desktop-light.jpg","./assets/verified-captures/tetoutalk-mobile-light.jpg","Desktop lesson view","Mobile lesson view","I wrote the Tetouani Darija curriculum and built the study app. I used IndexedDB so learners can keep practicing offline.","I designed the lessons, review schedule and teacher tools. The two screens show how the same product fits different devices.","Solo developer & curriculum author","Independent build"],
    ["Camp ISMAH","camp","./assets/verified-captures/camp-ismah-live-baseline-desktop.jpg","./assets/verified-captures/camp-ismah-desktop-light.jpg","Existing website","My redesign prototype","I developed an 11-page Astra prototype with illustrated care cards, a tuition estimator and a printable packing list.","The redesign is a concept. Drag the comparison slider to inspect the change in layout and typography.","UX design & prototyping","Concept only"]
  ];
  const annotations = [
  [
    "Bilingual identity",
    "Look for the Arabic shadda ( ّ ) above the Latin y.",
    "Check how much room the mark has beside the navigation."
  ],
  [
    "Search placement",
    "The wall doubles as a search surface.",
    "Compare the contrast around the search field in daylight."
  ],
  [
    "Care navigation",
    "The courtyard sets the tone for a sensitive decision.",
    "The homepage separates three needs so visitors can choose where to start."
  ],
  [
    "Learning navigation",
    "Follow the open menu to the learning options.",
    "Compare how the lesson screen organizes the next step."
  ],
  [
    "Reading across themes",
    "Look at the hierarchy of the guide in warm light.",
    "Follow the same hierarchy against indigo."
  ],
  [
    "Citation integrity",
    "This is the editorial surface. My contribution was verification.",
    "Hamza built the catalog. I checked whether each quotation came from one continuous passage."
  ],
  [
    "Product discovery",
    "Scan the collection for a print.",
    "Follow one item to the Etsy handoff."
  ],
  [
    "Offline learning",
    "Look at how the lesson groups vocabulary.",
    "Compare the reading width on a phone."
  ],
  [
    "Concept redesign",
    "Use the existing homepage as the reference.",
    "Compare the illustrated cards and the order of information for families."
  ]
];
  // The relationship describes the artifacts, not an inferred handoff timeline.
  const decisionEvidence = [
    ["Identity → application", "A bilingual mark must remain readable at navigation scale. Compare the lockup with its captured placement, then test smaller widths.", "Captured mark and homepage · shared production"],
    ["Concept → related interface", "Putting search inside an architectural scene connects function with atmosphere. Compare the studies for search visibility.", "Design study and production capture · not a dated handoff"],
    ["Concept → related interface", "A sensitive service needs clear starting points without visual overload. Compare the courtyard atmosphere with the three-path entry.", "Study and homepage capture · distinct surfaces"],
    ["Navigation study → learning surface", "An open menu can make lessons and teacher information discoverable. These screens address different steps of learning.", "Design study and captured learning interface · distinct routes"],
    ["Light ↔ dark", "The reading hierarchy should survive a palette change. Compare the guide’s two recorded themes without treating one as a redesign.", "Two theme captures · shared production"],
    ["Editorial surface → catalog", "Verification is separate from interface authorship. The quote lab illustrates why matching a continuous passage matters.", "Captured catalog and documented QA contribution"],
    ["Collection → product", "Keep discovery in the storefront and route eligible products to their real Etsy listing. The local catalogue uses a provider abstraction; native checkout is not implemented.", "Catalogue and product captures · provider and checkout source inspected"],
    ["Desktop ↔ mobile", "Offline practice is a normal path: progress lives in IndexedDB, with an outbox for synchronization and a separate teacher workspace.", "Responsive captures · project documentation inspected"],
    ["Existing site ↔ prototype", "Make planning actionable with illustrated care information, a saved packing checklist and a tuition estimate leading to an inquiry—not a confirmed booking.", "Reference and concept captures · prototype scripts inspected"]
  ];
  const caseKey = i => stories[i][0] === "First Adhān" ? "firstadhan" : stories[i][1];
  let selectedStory = 0;
  function showStory(i) {
    selectedStory = i;
    const [name,id,left,right,a,b,mine,credit,role,context] = stories[i];
    $$("#cases button").forEach((el,n) => {
      el.classList.toggle("is-active",i===n);
      el.setAttribute("aria-pressed",String(i===n));
    });
    const slider = id === "camp";
    const [relationship,decision,basis] = decisionEvidence[i];
    const [topic,...notes] = annotations[i];
    const images = [left,right].map((src,n)=>`<button type="button" aria-label="Enlarge ${[a,b][n]}" class="story-image"><img src="${src}" alt="${[a,b][n]}" loading="lazy"></button>`);
    const captions = [a,b].map((label,n)=>`<figcaption class="story-caption"><strong>${label}</strong><span>${notes[n]}</span></figcaption>`);
    $("#story").innerHTML = `<div class="story-copy"><div><small>Ahmed Hamdoun · ${role}</small><h3>${name}</h3><p>${mine}</p></div><p><small>${context}</small>${credit}</p></div>
      <div class="story-relationship"><span>${relationship}</span><small>${topic}</small></div>
      <div class="story-pair ${slider ? 'overlay-pair' : ''}">${slider ? images.join("") : images.map((image,n)=>`<figure class="story-figure">${image}${captions[n]}</figure>`).join("")}</div>
      ${slider ? `<div class="story-labels"><span>${a}</span><span>${b}</span></div><input type="range" min="0" max="100" value="50" aria-label="Show more of the redesign"><div class="story-compare-notes">${[a,b].map((label,n)=>`<div class="story-caption"><strong>${label}</strong><span>${notes[n]}</span></div>`).join("")}</div>` : ''}
      <div class="story-decision"><strong>Design decision</strong><p>${decision}</p><small>${basis}</small></div>
      <div class="story-actions"><a class="hero-brief-link" href="#proj-${id}">Explore ${name} ↓</a>
      ${id==="scholarcomp" || id==="musayyir" ? `<a class="hero-brief-link" href="#lab${id==="musayyir"?2:3}-heading">${id==="musayyir"?"Resize the mark":"Test a quotation"} ↓</a>`:""}
      ${id==="tetoutalk" ? '<a class="hero-brief-link" href="#sync-lab">Try offline sync ↓</a>' : ""}
      ${id==="wonder" ? '<a class="hero-brief-link" href="#commerce-lab">Explore checkout logic ↓</a>' : ""}
      <a class="pill-btn" href="?case=${caseKey(i)}#process">Project permalink ↗</a>
        <button type="button" class="pill-btn" id="copy-story">Copy project summary</button>
      </div>
      <p id="story-copy-status" class="sr-only" role="status"></p>
      <div id="story-share-fallback" hidden><label for="story-share-text">Select and copy this summary</label><textarea id="story-share-text" rows="6" readonly></textarea></div>`;
    $("#copy-story").onclick=async()=>{
      const url=new URL(location.href);
      url.search="";url.searchParams.set("case",caseKey(i));url.hash="process";
      const value=[name+" — "+role,"Ahmed Hamdoun",mine,credit,"Design decision: "+decision,"Evidence: "+basis,url.href].join("\n\n");
      try{
        await navigator.clipboard.writeText(value);
        $("#story-copy-status").textContent="Project summary copied";
        showToast("Project summary copied");
      }catch(e){
        $("#story-share-fallback").hidden=false;
        $("#story-share-text").value=value;
        $("#story-share-text").focus();
        $("#story-share-text").select();
        $("#story-copy-status").textContent="Summary ready to copy";
      }
    };
    $$("#story .story-image").forEach((el,n)=>el.onclick=()=>openLightbox([left,right][n],name+" · "+[a,b][n]));
    if(slider) $("#story input").oninput=e=>$(".story-pair").style.setProperty("--portion",e.target.value+"%");
  }
  stories.forEach(([name,id,left,right,a,b,mine,credit,role,context],i)=>{
    const button=document.createElement("button");
    button.className="case-choice"; button.type="button";
    button.innerHTML=`<img src="${left}" alt="" loading="lazy" decoding="async"><span class="case-choice-text"><strong>${name}</strong><small>${role}</small></span>`;
    button.setAttribute("aria-label",name+" — "+role);
    button.onclick=()=>showStory(i); $("#cases").append(button);
  });
  showStory(0);
  // Interview walkthrough. Keep studies distinct from chronological evidence.
  const deck = document.createElement("dialog");
  deck.setAttribute("aria-labelledby","walk-title");
  deck.className="portfolio-deck";
  deck.style.cssText="background:var(--bg);color:var(--ink);margin:auto;border:1px solid currentColor;border-radius:20px;width:min(960px,94vw);max-height:92dvh;padding:clamp(14px,3vw,32px);overflow:auto";
  deck.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
    <button class="lens-pill" data-prev>← Back</button><button class="lens-pill" data-next>Next →</button>
    <button class="lens-pill" style="margin-inline-start:auto" data-close>Close</button></div>
    <article aria-live="polite" aria-atomic="true"></article>`;
  document.body.append(deck);
  let slide = 0;
  function present(index) {
    slide = (index + stories.length) % stories.length;
    const [name,id,left,right,a,b,mine,credit,role,context] = stories[slide];
    const [topic,...notes] = annotations[slide];
    const [relationship,decision,basis] = decisionEvidence[slide];
    deck.querySelector("article").innerHTML = `
      <p style="margin:1em 0 .4em"><strong>${topic}</strong> · ${slide+1} / ${stories.length}
        <progress aria-label="Project" max="${stories.length}" value="${slide+1}"></progress></p>
      <h2 id="walk-title" style="font-size:clamp(24px,4vw,44px)">${name}</h2><b class="byline">Ahmed Hamdoun · ${role}</b>
      <p style="font-size:1.12rem;line-height:1.55;margin-block:10px 18px">${mine}</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:16px">
      ${[left,right].map((src,n)=>`<figure><button class="inspect" aria-expanded="false" aria-label="Inspect ${[a,b][n]}"><img src="${src}" alt="${[a,b][n]}" style="width:100%;height:30dvh;object-fit:contain;display:block;background:var(--bg-subtle);border-radius:12px"></button><figcaption><b>${[a,b][n]}</b> ${notes[n]}</figcaption></figure>`).join("")}</div>
      <div class="story-decision"><strong>${relationship}</strong><p>${decision}</p><small>${basis}</small></div><p class="credit"><b>${context}</b> ${id==="camp"?"This is a prototype. The slider in the gallery compares it with the existing site.":credit}</p>`;
    deck.querySelectorAll(".inspect").forEach(button => {
      button.onclick = () => {
        const expand = button.getAttribute("aria-expanded") !== "true";
        deck.querySelectorAll(".inspect").forEach(item =>
          item.setAttribute("aria-expanded", String(expand && item === button)));
        button.scrollIntoView({block:"nearest",behavior:"instant"});
      };
    });
    deck.scrollTop = 0;
    deck.querySelector("[data-next]").textContent = slide===stories.length-1?"Start again ↻":"Next →";
  }
  deck.querySelector("[data-close]").onclick = () => deck.close();
  deck.querySelector("[data-prev]").onclick = () => present(slide-1);
  deck.querySelector("[data-next]").onclick = () => present(slide+1);
  deck.onkeydown = e => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      present(slide + (e.key === "ArrowRight" ? 1 : -1) * (deck.matches(":dir(rtl)") ? -1 : 1));
    }
  };
  const launch = document.createElement("button");
  launch.className="lens-pill";
  launch.textContent="Present my work ↗";
  launch.setAttribute("aria-haspopup","dialog");
  launch.onclick = () => {
    present(selectedStory);
    deck.showModal();
  };
  $("#cases").before(launch);


  /* ---------- Init ---------- */
  buildProjects();
  buildCodexArchive();
  renderQaCase("bna");
  renderPitch("email");
  syncHeroStage();

  const initialTrack = new URLSearchParams(window.location.search).get("track") || "all";
  applyTrack(initialTrack, false);
  const requestedCase = new URLSearchParams(location.search).get("case");
  const requestedIndex = stories.findIndex((_,i)=>caseKey(i)===requestedCase);
  if (requestedIndex>=0) {
    showStory(requestedIndex);
    if (studioKeys.includes(requestedCase)) {
      heroState.proj = requestedCase;
      syncHeroStage();
    }
  }
  for(const link of $$("[data-proof-case]")) link.addEventListener("click",event=>{
    if(event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const i=stories.findIndex((_,n)=>caseKey(n)===link.dataset.proofCase);
    if(i<0) return;
    event.preventDefault();
    showStory(i);
    history.replaceState(null,"",link.href);
    $("#process-heading").setAttribute("tabindex","-1");
    $("#process-heading").focus({preventScroll:true});
    $("#process").scrollIntoView({behavior:reduceMotion.matches?"instant":"smooth"});
  });
  $("#copy-portfolio").onclick=async()=>{
    const url=new URL(location.href);
    url.search="";url.hash="top";
    if(currentTrack!=="all") url.searchParams.set("track",currentTrack);
    try{
      await navigator.clipboard.writeText(url.href);
      $("#portfolio-copy-status").textContent="Portfolio link copied.";
      $("#portfolio-copy-fallback").hidden=true;
    }catch{
      $("#portfolio-copy-fallback").hidden=false;
      $("#portfolio-copy-url").value=url.href;
      $("#portfolio-copy-url").focus();
      $("#portfolio-copy-url").select();
      $("#portfolio-copy-status").textContent="Portfolio link ready to copy.";
    }
  };
  enhanceControls();
  initReveals();
  requestAnimationFrame(updateHeader);
})();
