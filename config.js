/**
 * Portfolio Data — Orlando Vivas
 * Organized by separate category folders: games, ecommerce, websites, python.
 */

window.PORTFOLIO_CONFIG = {
  firstName: "Orlando",
  lastName: "Vivas",
  fullName: "Orlando Vivas",
  brandTag: "Orlando Vivas",
  location: {
    en: "Alexandria, VA — Open to On-site, Hybrid & Remote",
    es: "Alexandria, VA — Presencial, Híbrido y Remoto",
  },
  availability: {
    en: "ALEXANDRIA, VA · OPEN TO JUNIOR SOFTWARE ROLES",
    es: "ALEXANDRIA, VA · DISPONIBLE PARA ROLES JUNIOR",
  },

  links: {
    email: "oralvivas122@gmail.com",
    schoolEmail: "ovivasramirez@byupathway.edu",
    linkedin: "https://www.linkedin.com/in/orlando-vivas-a7278544/",
    github: "https://github.com/vivaseliezer",
    resumeHtml: "./resume.html",
    resumePdf: "./Orlando_Vivas_Resume.pdf",
  },

  // Hero visual showcase (highlights across Games, E-Commerce, and Python)
  showcase: [
    {
      id: "dead-night",
      itemId: "dead-night",
      image: "./assets/previews/dead-night.png",
      en: {
        tab: "Dead Night 3D",
        caption: "Dead Night 3D — Three.js WebGL 10-level zombie shooter with dynamic lighting, bloom & boss intros.",
        cta: "Play Dead Night 3D",
      },
      es: {
        tab: "Noche Muerta 3D",
        caption: "Noche Muerta 3D — Shooter 3D en Three.js de 10 niveles con iluminación dinámica, bloom y jefes.",
        cta: "Jugar Noche Muerta 3D",
      },
    },
    {
      id: "ecommerce-store",
      itemId: "ecommerce-store",
      image: "./assets/previews/ecommerce.png",
      en: {
        tab: "E-Commerce",
        caption: "Fieldwork.Store — Interactive storefront with search, category filters, cart & 6% VA tax.",
        cta: "Open Live Store",
      },
      es: {
        tab: "E-Commerce",
        caption: "Fieldwork.Store — Tienda interactiva con buscador, filtros, carrito e impuestos.",
        cta: "Abrir Tienda en Vivo",
      },
    },
    {
      id: "harvest-valley",
      itemId: "harvest-valley",
      image: "./assets/previews/harvest-valley.png",
      en: {
        tab: "Harvest Valley",
        caption: "Harvest Valley Farm — Canvas farming simulator with live weather & market prices.",
        cta: "Play Harvest Valley",
      },
      es: {
        tab: "Harvest Valley",
        caption: "Harvest Valley Farm — Simulador de granja en Canvas con clima y precios dinámicos.",
        cta: "Jugar Harvest Valley",
      },
    },
    {
      id: "billing-software",
      itemId: "billing-software",
      image: "./assets/billing-software.png",
      en: {
        tab: "Billing App",
        caption: "Retail Billing Software — Python Tkinter POS calculating taxes & archiving receipts.",
        cta: "Read Technical Notes",
      },
      es: {
        tab: "Billing App",
        caption: "Billing Software — App de escritorio en Python Tkinter con impuestos y archivo de recibos.",
        cta: "Ver Notas Técnicas",
      },
    },
  ],

  // Mobile Android / Google Play Apps
  mobileApps: [
    {
      id: "dead-night-3d-app",
      itemId: "dead-night",
      packageId: "com.orlandovivas.deadnight3d",
      version: "v1.0.0",
      icon: "./assets/previews/app-dead-night-icon.png",
      apkUrl: "https://drive.google.com/file/d/1p6PTgbT747sMk_elrh6uLBqoHza4739C/view?usp=drivesdk",
      reviewUrl: "./reviews.html?game=dead-night",
      privacyUrl: "./dead-night-privacy.html",
      en: {
        title: "Dead Night 3D",
        badge: "Google Play · Closed Beta",
        tagline: "3D WebGL Zombie Survival Shooter — Android & Web",
        desc: "10 dark 3D levels with dynamic lighting, bloom effects, boss fights, dual-stick mobile controls, automatic checkpoint save, 100% offline play, and zero ads.",
        highlights: ["Auto-Save Checkpoint", "Zero Ads & Offline", "Android Kotlin + Three.js"],
        playBtn: "Play Web Demo",
        apkBtn: "Download Android APK",
        reviewBtn: "Leave Review",
        privacyBtn: "Privacy Policy",
      },
      es: {
        title: "Dead Night 3D (Noche Muerta)",
        badge: "Google Play · Prueba Cerrada",
        tagline: "Shooter 3D WebGL de Supervivencia — Android y Web",
        desc: "10 niveles 3D con iluminación dinámica, efectos bloom, jefes, controles táctiles, guardado automático de partida, 100% offline y cero anuncios.",
        highlights: ["Guardado Automático", "Cero Anuncios y Offline", "Android Kotlin + Three.js"],
        playBtn: "Jugar en Web",
        apkBtn: "Descargar APK Android",
        reviewBtn: "Dejar Reseña",
        privacyBtn: "Privacidad",
      },
    },
    {
      id: "guerreros-del-maiz-app",
      itemId: "guerreros-del-maiz",
      packageId: "com.orlandovivas.guerrerosdelmaiz",
      version: "v1.0.0",
      icon: "./assets/previews/app-guerreros-icon.png",
      apkUrl: "https://drive.google.com/file/d/17FGcRprhjJzzvobgfrnxx8912r-Y0ZZK/view?usp=drivesdk",
      reviewUrl: "./reviews.html?game=guerreros-del-maiz",
      privacyUrl: "./guerreros-privacy.html",
      en: {
        title: "Warriors of Maize (Guerreros del Maíz)",
        badge: "Google Play · Closed Beta",
        tagline: "Bilingual EN / ES Mesoamerican Run-and-Gun — Android & Web",
        desc: "2 historical campaigns (Mexico & Central America, 10 missions), 6 playable heroes, War Jaguar mount, one-tap English/Spanish toggle, automatic checkpoint save, and zero ads.",
        highlights: ["Bilingual EN / ES", "Auto-Save Checkpoint", "Zero Ads & Offline"],
        playBtn: "Play Web Demo",
        apkBtn: "Download Android APK",
        reviewBtn: "Leave Review",
        privacyBtn: "Privacy Policy",
      },
      es: {
        title: "Guerreros del Maíz (Warriors of Maize)",
        badge: "Google Play · Prueba Cerrada",
        tagline: "Acción Mesoamericana Bilingüe ES / EN — Android y Web",
        desc: "2 campañas históricas (México y Centroamérica, 10 misiones), 6 héroes jugables, Jaguar de Guerra, botón Español/Inglés, guardado automático de partida y cero anuncios.",
        highlights: ["Bilingüe ES / EN", "Guardado Automático", "Cero Anuncios y Offline"],
        playBtn: "Jugar en Web",
        apkBtn: "Descargar APK Android",
        reviewBtn: "Dejar Reseña",
        privacyBtn: "Privacidad",
      },
    },
  ],

  // 6 Separate Technology Folders (Android Apps, JavaScript, Python, C#, MySQL, HTML & CSS)
  folders: [
    {
      id: "android",
      path: "android-apps/",
      en: {
        name: "Android & Google Play",
        summary: "2 signed Android apps (Kotlin WebView .aab/.apk): Dead Night 3D & Warriors of Maize",
      },
      es: {
        name: "Apps Android / Play",
        summary: "2 apps Android firmadas (.aab/.apk): Dead Night 3D y Guerreros del Maíz (ES/EN)",
      },
    },
    {
      id: "ecommerce",
      path: "ecommerce/",
      en: {
        name: "E-Commerce (7 Stores)",
        summary: "7 studio-photo storefronts: Dev Gear, Fashion, Coffee, Sneakers, Skincare, Home & Pets",
      },
      es: {
        name: "E-Commerce (7 Tiendas)",
        summary: "7 tiendas con fotos reales: Tech, Moda, Café, Tenis, Skincare, Hogar y Mascotas",
      },
    },
    {
      id: "javascript",
      path: "javascript/",
      en: {
        name: "JavaScript",
        summary: "5 playable games + 7 live business apps (POS, Clinic, Cinema, Hotel, Bakery, Gym, Weather)",
      },
      es: {
        name: "JavaScript",
        summary: "5 juegos jugables + 7 apps en vivo (Restaurante, Clínica, Cine, Hotel, Panadería, Gym, Clima)",
      },
    },
    {
      id: "python",
      path: "python/",
      en: {
        name: "Python",
        summary: "BYU-Pathway CSE111, Bakery Engine, Billing POS, Sudoku & 115+ catalog",
      },
      es: {
        name: "Python",
        summary: "BYU-Pathway CSE111, Panadería, Billing POS, Sudoku y catálogo 115+",
      },
    },
    {
      id: "csharp",
      path: "csharp/",
      en: {
        name: "C#",
        summary: "11 compiled .NET 10 apps: Clinic, Restaurant POS, Hotel, Gym, CSE212 & Banking",
      },
      es: {
        name: "C#",
        summary: "11 programas compilados .NET 10: Clínica, Restaurante POS, Hotel, Gym, CSE212 y Banco",
      },
    },
    {
      id: "mysql",
      path: "mysql/",
      en: {
        name: "MySQL",
        summary: "7 normalized 3NF schemas: Restaurant, Clinic, Cinema, Hotel, Gym, Bakery & Retail",
      },
      es: {
        name: "MySQL",
        summary: "7 bases 3FN: Restaurante, Clínica, Cine, Hotel, Gimnasio, Panadería y Tienda",
      },
    },
    {
      id: "html-css",
      path: "html-css/",
      en: {
        name: "HTML & CSS",
        summary: "BYU-Pathway WDD 231 Chamber & Trails + Travel site & CSS fireworks",
      },
      es: {
        name: "HTML y CSS",
        summary: "BYU-Pathway WDD 231 Chamber y Trails + Viajes y animación CSS",
      },
    },
  ],

  // All items organized by technology folder
  items: [
    // ================= FOLDER: ANDROID & GOOGLE PLAY =================
    {
      id: "android-dead-night",
      folder: "android",
      kind: "live",
      image: "./assets/previews/dead-night.png",
      liveUrl: { en: "./games/dead-night/index.html", es: "./games/noche-muerta/index.html" },
      githubUrl: "https://drive.google.com/file/d/1p6PTgbT747sMk_elrh6uLBqoHza4739C/view?usp=drivesdk",
      stack: ["Android Kotlin", "Signed AAB / APK", "Auto-Save", "Zero Ads"],
      en: {
        tag: "android / com.orlandovivas.deadnight3d",
        title: "Dead Night 3D — Android Mobile App (v1.0.0)",
        summary: "Native Android Kotlin WebView release packaged as signed .aab for Google Play Console & .apk for direct install. Includes Checkpoint Auto-Save, 100% offline Three.js bundle, and zero ads.",
        actionLabel: "Play Web Demo",
        controls: "Android APK ready · Package: com.orlandovivas.deadnight3d",
        problem: "Shipping a smooth, 100% offline 3D WebGL game on Android without external CDN dependencies, ads, or lost player progress.",
        solution: "Bundled all 11 Three.js scripts locally via Android WebViewAssetLoader in immersive sensorLandscape mode with localStorage Checkpoint Auto-Save and RSA-2048 Play App Signing.",
        highlights: [
          "Signed Google Play App Bundle (.aab) + direct install .apk",
          "Automatic Checkpoint Save restores mission, weapons, and score",
          "Zero ads, zero trackers, privacy policy at /dead-night-privacy.html"
        ],
        codeSnippetTitle: "Android Package Info",
        codeSnippet: "applicationId = \"com.orlandovivas.deadnight3d\"\ncompileSdk = 35 // targetSdk = 35, minSdk = 24\nversionName = \"1.0.0\" // 100% offline, Zero Ads"
      },
      es: {
        tag: "android / com.orlandovivas.deadnight3d",
        title: "Dead Night 3D — App Android (v1.0.0)",
        summary: "App nativa Android en Kotlin empaquetada y firmada (.aab para Google Play y .apk directo). Incluye Guardado Automático de Checkpoint, motor Three.js 100% offline y cero anuncios.",
        actionLabel: "Jugar Demo Web",
        controls: "APK Android listo · Paquete: com.orlandovivas.deadnight3d",
        problem: "Publicar un juego 3D WebGL fluido y 100% offline en Android sin anuncios y sin que el jugador pierda su partida.",
        solution: "Empaqueté los 11 scripts de Three.js localmente con Android WebViewAssetLoader en pantalla completa horizontal, Guardado Automático y firma RSA-2048.",
        highlights: [
          "Bundle firmado (.aab) para Google Play + instalador .apk",
          "Guardado Automático conserva nivel, armas, mejoras y puntaje",
          "Cero anuncios, cero rastreadores y política de privacidad activa"
        ],
        codeSnippetTitle: "Datos del Paquete Android",
        codeSnippet: "applicationId = \"com.orlandovivas.deadnight3d\"\ncompileSdk = 35 // targetSdk = 35, minSdk = 24\nversionName = \"1.0.0\" // 100% offline, Cero Anuncios"
      }
    },
    {
      id: "android-guerreros-del-maiz",
      folder: "android",
      kind: "live",
      image: "./assets/previews/guerreros-del-maiz.png",
      liveUrl: "./games/guerreros-del-maiz/index.html",
      githubUrl: "https://drive.google.com/file/d/17FGcRprhjJzzvobgfrnxx8912r-Y0ZZK/view?usp=drivesdk",
      stack: ["Android Kotlin", "Bilingual EN / ES", "Auto-Save", "Zero Ads"],
      en: {
        tag: "android / com.orlandovivas.guerrerosdelmaiz",
        title: "Warriors of Maize — Android Mobile App (v1.0.0)",
        summary: "Bilingual (English & Spanish) Mesoamerican 2D run-and-gun packaged as a 204 KB signed Google Play .aab & .apk. Features Mexico & Central America campaigns, 6 heroes, Checkpoint Auto-Save, and zero ads.",
        actionLabel: "Play Web Demo",
        controls: "Android APK ready · Package: com.orlandovivas.guerrerosdelmaiz",
        problem: "Bringing a bilingual historical action game covering Mexico and Central America to Android phones with localized app names and zero lost progress.",
        solution: "Built localized Android resources (values/strings.xml & values-en/strings.xml), one-tap ES/EN game switch, automatic Checkpoint Save, and R8-minified Kotlin wrapper.",
        highlights: [
          "Auto-localized Android title: Warriors of Maize (EN) / Guerreros del Maíz (ES)",
          "10 historical missions across Mexico, Panama, Nicaragua, Guatemala, El Salvador, Honduras & Costa Rica",
          "Zero ads, zero trackers, ultra-light 204 KB signed Google Play bundle"
        ],
        codeSnippetTitle: "Android Package Info",
        codeSnippet: "applicationId = \"com.orlandovivas.guerrerosdelmaiz\"\ncompileSdk = 35 // Localized EN & ES\nversionName = \"1.0.0\" // Auto-Save Checkpoint, Zero Ads"
      },
      es: {
        tag: "android / com.orlandovivas.guerrerosdelmaiz",
        title: "Guerreros del Maíz — App Android (v1.0.0)",
        summary: "Juego bilingüe (Español e Inglés) de acción 2D empaquetado como .aab firmado de 204 KB para Google Play y .apk directo. Incluye campañas de México y Centroamérica, 6 héroes, Checkpoint y cero anuncios.",
        actionLabel: "Jugar Demo Web",
        controls: "APK Android listo · Paquete: com.orlandovivas.guerrerosdelmaiz",
        problem: "Llevar un juego histórico bilingüe de México y Centroamérica a celulares Android con nombre localizado automático y guardado de partida.",
        solution: "Agregué recursos localizados Android (ES/EN), botón de idioma en pantalla, Guardado Automático de Checkpoint y empaquetado Kotlin optimizado.",
        highlights: [
          "Nombre localizado automático en Android: Guerreros del Maíz / Warriors of Maize",
          "10 misiones históricas en México y toda Centroamérica",
          "Cero anuncios, cero rastreadores y paquete firmado de solo 204 KB"
        ],
        codeSnippetTitle: "Datos del Paquete Android",
        codeSnippet: "applicationId = \"com.orlandovivas.guerrerosdelmaiz\"\ncompileSdk = 35 // Bilingüe ES y EN\nversionName = \"1.0.0\" // Guardado Automático, Cero Anuncios"
      }
    },

    // ================= FOLDER: E-COMMERCE (7 STORES) =================
{
    "id": "ecom-fashion",
    "folder": "ecommerce",
    "kind": "live",
    "image": "./assets/previews/ecom-fashion.png",
    "liveUrl": "./projects/ecommerce-fashion/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/ecommerce-fashion",
    "stack": [
        "E-Commerce",
        "Studio Photos",
        "Sizes & Cart",
        "Promo STYLE15"
    ],
    "en": {
        "tag": "ecommerce / luxury apparel",
        "title": "Aurelia Atelier — Fashion & Streetwear Store",
        "summary": "Editorial fashion storefront with 8 studio-lit garment photos, S/M/L/XL size selectors, Quick-View modal, wishlist, STYLE15 (15% off), free-shipping bar & 6% VA tax checkout.",
        "actionLabel": "Open Fashion Store",
        "problem": "Presenting luxury apparel with size variants, wishlists, and live promo calculations in a fast zero-framework storefront.",
        "solution": "Built a tailored ivory & espresso DTC storefront with 8 studio product photos, interactive size pills, persistent localStorage bag, and itemized demo checkout.",
        "highlights": [
            "8 photorealistic studio fashion photos & hover quick-view",
            "Interactive S/M/L/XL & shoe size selectors stored per cart line",
            "Promo code STYLE15 (15% off), wishlist filter & 6% VA tax receipt"
        ]
    },
    "es": {
        "tag": "ecommerce / moda de lujo",
        "title": "Aurelia Atelier — Tienda de Moda y Ropa",
        "summary": "Tienda editorial de moda con 8 fotos de estudio reales, tallas S/M/L/XL, vista rápida, favoritos, cupón STYLE15 (15% OFF), barra de envío gratis e impuesto VA 6%.",
        "actionLabel": "Abrir Tienda de Moda",
        "problem": "Mostrar ropa de lujo con selección de tallas, favoritos y carrito persistente en una tienda rápida y limpia.",
        "solution": "Diseñé una tienda editorial con 8 fotos reales de estudio, selector de tallas por producto, carrito guardado en localStorage y recibo de compra.",
        "highlights": [
            "8 fotos reales de estudio + modal de vista rápida",
            "Selector de tallas S/M/L/XL guardado por artículo en el carrito",
            "Cupón STYLE15 (15% OFF), favoritos y cálculo automático de impuestos"
        ]
    }
},
{
    "id": "ecom-coffee",
    "folder": "ecommerce",
    "kind": "live",
    "image": "./assets/previews/ecom-coffee.png",
    "liveUrl": "./projects/ecommerce-coffee/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/ecommerce-coffee",
    "stack": [
        "E-Commerce",
        "Specialty Coffee",
        "Grind Variants",
        "Promo ROAST10"
    ],
    "en": {
        "tag": "ecommerce / specialty roastery",
        "title": "Origen Roasters — Specialty Coffee & Barista Gear",
        "summary": "Artisanal Latin American coffee roastery storefront featuring 8 studio photos, grind/bag selectors (Whole Bean, Espresso, Pour-Over), barista scales & kettles, and promo ROAST10.",
        "actionLabel": "Open Coffee Store",
        "problem": "Helping specialty coffee drinkers select exact grind styles and brewing hardware with instant cart pricing.",
        "solution": "Created a warm crema & mocha storefront with single-origin beans from Guatemala & Costa Rica, gooseneck kettles, burr grinders, and live checkout.",
        "highlights": [
            "8 studio-lit coffee & barista equipment photos",
            "Whole Bean / Espresso / Pour-Over grind & bag-size pickers",
            "Live search, ratings, free shipping meter & ROAST10 promo code"
        ]
    },
    "es": {
        "tag": "ecommerce / café de especialidad",
        "title": "Origen Roasters — Café de Especialidad y Barismo",
        "summary": "Tienda artesanal de café centroamericano y equipo barista con 8 fotos reales, selector de molido (grano, espresso, pour-over), teteras, básculas y cupón ROAST10.",
        "actionLabel": "Abrir Tienda de Café",
        "problem": "Permitir elegir tipo de molido, tamaño de bolsa y equipo barista con cálculos claros en vivo.",
        "solution": "Construí una tienda cálida de tostadora con cafés de Guatemala y Costa Rica, molinos, teteras eléctricas y carrito persistente.",
        "highlights": [
            "8 fotos profesionales de café y equipo barista",
            "Selector de molido (grano entero, espresso, filtrado)",
            "Buscador, reseñas, barra de envío gratis y cupón ROAST10"
        ]
    }
},
{
    "id": "ecom-sneakers",
    "folder": "ecommerce",
    "kind": "live",
    "image": "./assets/previews/ecom-sneakers.png",
    "liveUrl": "./projects/ecommerce-sneakers/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/ecommerce-sneakers",
    "stack": [
        "E-Commerce",
        "Dark Drop UI",
        "US Sizes 8-12",
        "Promo RUN10"
    ],
    "en": {
        "tag": "ecommerce / sneaker drop",
        "title": "StrideLab — Sneakers & Performance Running Drop",
        "summary": "Bold dark-mode sneaker drop storefront with electric lime accents, 8 side-profile studio shoe photos, US 8–12 size selector, category filters (Running/Lifestyle/Gear), and promo RUN10.",
        "actionLabel": "Open Sneaker Store",
        "problem": "Delivering a high-energy streetwear & running drop experience with instant US shoe-size selection and responsive cart.",
        "solution": "Engineered a dark athletic storefront featuring carbon-plate marathon shoes, GTX trail runners, court highs, and quick-view tech specs.",
        "highlights": [
            "Dark athletic sneaker-drop theme with 8 studio product photos",
            "Interactive US 8–12 shoe sizing tracked individually in cart",
            "Sort by Top Rated / Price + RUN10 discount & demo receipt"
        ]
    },
    "es": {
        "tag": "ecommerce / tenis y running",
        "title": "StrideLab — Tienda de Tenis y Running",
        "summary": "Tienda deportiva en modo oscuro con acentos neón, 8 fotos reales de tenis de perfil, selector de tallas US 8–12, filtros (Running/Lifestyle/Gear) y cupón RUN10.",
        "actionLabel": "Abrir Tienda de Tenis",
        "problem": "Crear una experiencia moderna de lanzamiento de tenis con selección rápida de talla y carrito en vivo.",
        "solution": "Desarrollé una tienda oscura de alto contraste con tenis de maratón, trail GTX, corte alto y especificaciones técnicas.",
        "highlights": [
            "Diseño deportivo oscuro con 8 fotos de estudio reales",
            "Selector de talla US 8–12 por par en el carrito",
            "Ordenar por precio/calificación + cupón RUN10 y comprobante"
        ]
    }
},
{
    "id": "ecom-beauty",
    "folder": "ecommerce",
    "kind": "live",
    "image": "./assets/previews/ecom-beauty.png",
    "liveUrl": "./projects/ecommerce-beauty/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/ecommerce-beauty",
    "stack": [
        "E-Commerce",
        "Clean Skincare",
        "Volume Variants",
        "Promo GLOW15"
    ],
    "en": {
        "tag": "ecommerce / botanical skincare",
        "title": "Lumina Botanicals — Clean Skincare & Apothecary",
        "summary": "Sunlit apothecary skincare storefront in sage & ivory with 8 studio glass-bottle photos, volume selectors (30ml/50ml/100ml), serums/hydration/rituals filters, and promo GLOW15.",
        "actionLabel": "Open Skincare Store",
        "problem": "Showcasing clean skincare ingredients, bottle volumes, and verified review counts in a serene high-trust UI.",
        "solution": "Crafted a botanical sage & serif storefront featuring Vitamin C serums, ceramide creams, mineral SPF 50, jade gua sha, and GLOW15 checkout.",
        "highlights": [
            "8 crisp sunlit studio photos of glass serums, creams & tools",
            "Bottle volume & refill selectors with quick-view ingredient specs",
            "Wishlist toggle, GLOW15 (15% off) & free-shipping progress bar"
        ]
    },
    "es": {
        "tag": "ecommerce / skincare natural",
        "title": "Lumina Botanicals — Tienda de Skincare y Belleza",
        "summary": "Tienda botánica de cuidado facial con 8 fotos de estudio de frascos de vidrio, selector de tamaño (30ml/50ml/100ml), filtros (Sueros/Hidratación/Rituales) y cupón GLOW15.",
        "actionLabel": "Abrir Tienda Skincare",
        "problem": "Presentar productos dermatológicos y volúmenes de envase con una estética limpia que genere confianza.",
        "solution": "Diseñé una tienda en tonos salvia y marfil con suero Vitamina C, crema de ceramidas, SPF 50 mineral, gua sha de jade y cupón GLOW15.",
        "highlights": [
            "8 fotos reales de estudio de sueros, cremas y herramientas",
            "Selector de volumen y vista rápida con ingredientes clave",
            "Favoritos, cupón GLOW15 (15% OFF) y barra de envío gratis"
        ]
    }
},
{
    "id": "ecom-home",
    "folder": "ecommerce",
    "kind": "live",
    "image": "./assets/previews/ecom-home.png",
    "liveUrl": "./projects/ecommerce-home/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/ecommerce-home",
    "stack": [
        "E-Commerce",
        "Scandinavian Decor",
        "Wood Finishes",
        "Promo HOME10"
    ],
    "en": {
        "tag": "ecommerce / modern furniture",
        "title": "NordHaus Studio — Modern Furniture & Home Decor",
        "summary": "Scandinavian interior storefront featuring 8 studio furniture & lighting photos, wood/glaze finish selectors (Walnut, Oak, Brass, Terracotta), room filters, and promo HOME10.",
        "actionLabel": "Open Home Store",
        "problem": "Allowing interior shoppers to compare timber finishes, dimensions, and multi-item room totals cleanly.",
        "solution": "Built a warm architectural linen & walnut storefront with bouclé chairs, opal lamps, oak tables, stoneware sets, and persistent cart.",
        "highlights": [
            "8 studio-lit furniture, lighting & ceramic decor photographs",
            "Interactive Walnut / Oak / Brass / Glaze finish pickers",
            "Detailed dimensions in Quick-View + HOME10 promo checkout"
        ]
    },
    "es": {
        "tag": "ecommerce / muebles y hogar",
        "title": "NordHaus Studio — Muebles Modernos y Decoración",
        "summary": "Tienda escandinava de hogar con 8 fotos de estudio de muebles, lámparas y cerámica, selector de acabados (Nogal, Roble, Latón), filtros por categoría y cupón HOME10.",
        "actionLabel": "Abrir Tienda de Hogar",
        "problem": "Permitir elegir acabados de madera, ver medidas exactas y calcular presupuestos de decoración en vivo.",
        "solution": "Construí una tienda cálida con sillón bouclé, lámpara opalina, mesa de roble, vajilla artesanal y carrito persistente.",
        "highlights": [
            "8 fotografías de estudio de muebles, iluminación y cerámica",
            "Selector interactivo de acabados (Nogal, Roble, Latón)",
            "Medidas en vista rápida + cupón HOME10 y recibo de pedido"
        ]
    }
},
{
    "id": "ecom-pets",
    "folder": "ecommerce",
    "kind": "live",
    "image": "./assets/previews/ecom-pets.png",
    "liveUrl": "./projects/ecommerce-pets/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/ecommerce-pets",
    "stack": [
        "E-Commerce",
        "Pet Care",
        "Size Variants",
        "Promo PAWS10"
    ],
    "en": {
        "tag": "ecommerce / modern pet supply",
        "title": "PawCraft Supply — Premium Pet Care & Nutrition",
        "summary": "Friendly modern pet supply storefront with 8 studio photos (orthopedic beds, oak bowls, leather leashes, cat towers, smart fountains), Dogs/Cats/Wellness filters & promo PAWS10.",
        "actionLabel": "Open Pet Store",
        "problem": "Organizing dog, cat, and wellness essentials with clear pet sizing and smooth repeat shopping UX.",
        "solution": "Built a warm teal & cream pet storefront with Small/Medium/Large size pickers, vet-approved badges, wishlist, and PAWS10 checkout.",
        "highlights": [
            "8 bright studio photos of beds, smart fountains, harnesses & treats",
            "Dogs / Cats / Wellness filters + Small/Medium/Large pet sizing",
            "Free shipping meter, PAWS10 (10% off) & instant order confirmation"
        ]
    },
    "es": {
        "tag": "ecommerce / tienda mascotas",
        "title": "PawCraft Supply — Tienda Premium de Mascotas",
        "summary": "Tienda moderna de cuidado para perros y gatos con 8 fotos reales (camas ortopédicas, fuentes inteligentes, arneses, rascadores), filtros Perros/Gatos/Bienestar y cupón PAWS10.",
        "actionLabel": "Abrir Tienda Mascotas",
        "problem": "Organizar productos para perros, gatos y suplementos con tallas claras y una compra rápida sin fricción.",
        "solution": "Desarrollé una tienda amigable con selector de tamaño (Chico/Mediano/Grande), sellos veterinarios, favoritos y cupón PAWS10.",
        "highlights": [
            "8 fotos reales de estudio de camas, fuentes, juguetes y premios",
            "Filtros Perros / Gatos / Bienestar y selección de talla",
            "Barra de envío gratis, cupón PAWS10 y recibo de compra"
        ]
    }
},

    // ================= FOLDER: JAVASCRIPT =================
    {
      id: "dead-night",
      folder: "javascript",
      kind: "live",
      image: "./assets/previews/dead-night.png",
      liveUrl: {
        en: "./games/dead-night/index.html",
        es: "./games/noche-muerta/index.html",
      },
      githubUrl: "https://github.com/vivaseliezer/portfolio/tree/main/games/dead-night",
      stack: ["Three.js 3D", "WebGL Bloom", "JavaScript", "Web Audio API", "Bilingual EN/ES"],
      en: {
        tag: "games / 3d webgl shooter",
        title: "Dead Night 3D",
        summary:
          "Three.js 3D upgrade of my 10-level zombie survival shooter featuring WebGL post-processing bloom, dynamic 3D lighting, cinematic boss intros, adjustable graphics quality, endless Survival, and Boss Rush.",
        controls: "WASD / Arrows: Move · Mouse: Aim & Shoot · Space: Dash · F: Ultimate",
        actionLabel: "Play 3D Game",
        problem: "Upgrading a 2D zombie shooter into a full 3D WebGL experience with bloom shaders, boss cinematics, and smooth framerates right in the browser.",
        solution: "Integrated Three.js with EffectComposer post-processing bloom, dynamic 3D flashlight shadows, a live graphics quality toggle, and procedural Web Audio SFX.",
        highlights: [
          "Real-time Three.js 3D WebGL rendering with post-processing bloom & adjustable Graphics Quality",
          "10 distinct campaign zones, 4 unlockable weapons, and 6 bosses with cinematic intros",
          "Full English (Dead Night 3D) and Spanish (Noche Muerta 3D) editions auto-switched by portfolio language",
        ],
        codeSnippetTitle: "Dead Night 3D — Three.js Renderer & Quality Engine",
        codeSnippet: `R3.init($('#three'));\nMODELS.loadManifest();\nresize();\nsyncQualityUI(); // Cycles Low / Medium / High 3D WebGL Bloom`,
      },
      es: {
        tag: "games / shooter 3d webgl",
        title: "Noche Muerta 3D (Dead Night 3D)",
        summary:
          "Versión mejorada en 3D con Three.js de mi shooter zombie de 10 niveles: iluminación 3D dinámica, post-procesado Bloom, intros cinematográficas de jefes, selector de calidad gráfica, Supervivencia y Boss Rush.",
        controls: "WASD / Flechas: Mover · Mouse: Apuntar y Disparar · Espacio: Dash · F: Ataque Final",
        actionLabel: "Jugar en 3D",
        problem: "Evolucionar un shooter 2D a una experiencia 3D WebGL fluida con efectos de luz Bloom y cinemáticas de jefes directo en el navegador.",
        solution: "Integré Three.js con EffectComposer Bloom, iluminación 3D dinámica, selector de calidad gráfica y motor de audio Web Audio.",
        highlights: [
          "Renderizado 3D WebGL en tiempo real con Three.js, Bloom y selector de calidad gráfica",
          "10 niveles de campaña, 4 armas desbloqueables y 6 jefes con intros cinematográficas",
          "Versiones completas en inglés y español que cambian con el idioma del portafolio",
        ],
        codeSnippetTitle: "Noche Muerta 3D — Motor Three.js y Calidad Gráfica",
        codeSnippet: `R3.init($('#three'));\nMODELS.loadManifest();\nresize();\nsyncQualityUI(); // Alterna calidad gráfica 3D WebGL`,
      },
    },
    {
      id: "harvest-valley",
      folder: "javascript",
      kind: "live",
      image: "./assets/previews/harvest-valley.png",
      liveUrl: "./games/harvest-valley/index.html",
      githubUrl: "https://github.com/vivaseliezer/portfolio/tree/main/games/harvest-valley",
      stack: ["HTML5 Canvas", "JavaScript", "Game Economy", "LocalStorage"],
      en: {
        tag: "games / simulation",
        title: "Harvest Valley Farm",
        summary:
          "Handheld-style farming simulator with animated canvas crops, sunny & rainy weather cycles, fluctuating market prices, daily energy limits, and automatic browser saves.",
        controls: "Click or tap plots to plant, water, harvest & sell crops at the market",
        actionLabel: "Play Game",
        problem: "Keeping canvas animations synchronized with inventory counts, daily weather states, and persistent saves.",
        solution: "Centralized game state persisted to LocalStorage that drives both the 2D Canvas farm scene and the DOM market/inventory UI.",
        highlights: [
          "Animated Canvas farm plots, farmer movement, windmill, and rain particles",
          "Dynamic daily prices for Wheat, Corn, and Carrots with trend indicators",
          "Automatic LocalStorage persistence across sessions",
        ],
        codeSnippetTitle: "Harvest Valley — Render Loop",
        codeSnippet: `function draw(ms) {\n  const t = ms / 1000;\n  drawSky(t); drawLand();\n  drawPlots(t); drawFarmer(t);\n  drawRain(); drawFloaters();\n  requestAnimationFrame(draw);\n}`,
      },
      es: {
        tag: "games / simulación",
        title: "Harvest Valley Farm",
        summary:
          "Simulador de granja estilo consola portátil con cultivos animados en Canvas, días soleados y lluviosos, precios cambiantes de mercado y guardado automático.",
        controls: "Haz clic o toca las parcelas para plantar, regar, cosechar y vender",
        actionLabel: "Jugar Ahora",
        problem: "Sincronizar la escena animada en Canvas con el inventario, clima diario y progreso guardado.",
        solution: "Centralicé el estado con guardado en LocalStorage para alimentar tanto el Canvas como los paneles de mercado e inventario.",
        highlights: [
          "Parcelas animadas, granjero en movimiento, molino y lluvia en Canvas 2D",
          "Precios variables para Trigo, Maíz y Zanahoria con flechas de tendencia",
          "Guardado automático en LocalStorage",
        ],
        codeSnippetTitle: "Harvest Valley — Bucle de Dibujo",
        codeSnippet: `function draw(ms) {\n  const t = ms / 1000;\n  drawSky(t); drawLand();\n  drawPlots(t); drawFarmer(t);\n  drawRain(); drawFloaters();\n  requestAnimationFrame(draw);\n}`,
      },
    },
    {
      id: "the-goat",
      folder: "javascript",
      kind: "live",
      image: "./assets/previews/goat.png",
      liveUrl: "./games/goat/index.html",
      githubUrl: "https://github.com/vivaseliezer/goat",
      stack: ["4K Canvas", "JavaScript", "Entity AI", "CSS3"],
      en: {
        tag: "games / action",
        title: "The Goat vs The Legends",
        summary:
          "4K Canvas folklore action brawler where you defend your home against El Cadejo, La Llorona, and El Duende using directional movement and ram attacks.",
        controls: "WASD / Arrows: Move · Space: Ram Attack",
        actionLabel: "Play Game",
        problem: "Structuring multi-enemy AI and responsive controls cleanly on a high-resolution 3840×2160 Canvas.",
        solution: "Separated entity classes (js/entities.js) from the main update/render loop (js/game.js) with health HUD and score tracking.",
        highlights: [
          "Modular JavaScript files separating entities and game engine",
          "3 distinct folklore enemy archetypes with collision and ram mechanics",
          "Public GitHub repository at vivaseliezer/goat",
        ],
        codeSnippetTitle: "goat/index.html — 4K Canvas Setup",
        codeSnippet: `<canvas id="gameCanvas" width="3840" height="2160"></canvas>\n<script src="js/entities.js"></script>\n<script src="js/game.js"></script>`,
      },
      es: {
        tag: "games / acción",
        title: "The Goat vs The Legends",
        summary:
          "Juego de acción en Canvas 4K donde defiendes tu casa contra El Cadejo, La Llorona y El Duende con movimiento direccional y ataques de embestida.",
        controls: "WASD / Flechas: Mover · Espacio: Embestir",
        actionLabel: "Jugar Ahora",
        problem: "Organizar la IA de varios enemigos y controles fluidos sobre un Canvas de alta resolución.",
        solution: "Separé las entidades (js/entities.js) del bucle principal (js/game.js) con barra de vida y puntaje.",
        highlights: [
          "Módulos JavaScript limpios separando entidades y motor",
          "3 leyendas enemigas con colisiones y mecánica de embestida",
          "Repositorio público en GitHub: vivaseliezer/goat",
        ],
        codeSnippetTitle: "goat/index.html — Configuración Canvas 4K",
        codeSnippet: `<canvas id="gameCanvas" width="3840" height="2160"></canvas>\n<script src="js/entities.js"></script>\n<script src="js/game.js"></script>`,
      },
    },
    {
      id: "car-game",
      folder: "javascript",
      kind: "live",
      image: "./assets/previews/car-game.png",
      liveUrl: "./games/car-game/index.html",
      githubUrl: "https://github.com/vivaseliezer/carGAME",
      stack: ["JavaScript (ES6+)", "DOM Animation", "AABB Collision", "CSS3"],
      en: {
        tag: "games / arcade",
        title: "Highway Car Dodge",
        summary:
          "Fast-paced highway dodging game with progressive speed scaling, randomized traffic lanes, real-time bounding-box collision checks, and live high-score tracking.",
        controls: "Click Start · Arrow Keys to steer and dodge oncoming cars",
        actionLabel: "Play Game",
        problem: "Implementing smooth frame-by-frame obstacle motion and collision checks using pure DOM & requestAnimationFrame.",
        solution: "Used continuous road-line recycling, dynamic speed increments per frame, and getBoundingClientRect() AABB collision detection.",
        highlights: [
          "Real-time AABB bounding-box collision detection",
          "Progressive speed scaling and live High Score tracking",
          "Public GitHub repository at vivaseliezer/carGAME",
        ],
        codeSnippetTitle: "carGAME/game.js — Collision Check",
        codeSnippet: `function isCollide(a, b) {\n  const aRect = a.getBoundingClientRect();\n  const bRect = b.getBoundingClientRect();\n  return !(\n    aRect.top > bRect.bottom || aRect.bottom < bRect.top ||\n    aRect.right < bRect.left || aRect.left > bRect.right\n  );\n}`,
      },
      es: {
        tag: "games / arcade",
        title: "Highway Car Dodge",
        summary:
          "Juego arcade de velocidad en autopista con aceleración progresiva, tráfico aleatorio, detección de colisiones en tiempo real y marcador de récord.",
        controls: "Haz clic en Start · Flechas del teclado para esquivar autos",
        actionLabel: "Jugar Ahora",
        problem: "Lograr movimiento continuo y detección precisa de colisiones en JavaScript puro.",
        solution: "Reciclaje de líneas de carretera por frame, aumento gradual de velocidad y colisiones AABB con getBoundingClientRect().",
        highlights: [
          "Detección de colisiones AABB en tiempo real",
          "Velocidad progresiva y seguimiento de récord en vivo",
          "Repositorio público en GitHub: vivaseliezer/carGAME",
        ],
        codeSnippetTitle: "carGAME/game.js — Detección de Colisiones",
        codeSnippet: `function isCollide(a, b) {\n  const aRect = a.getBoundingClientRect();\n  const bRect = b.getBoundingClientRect();\n  return !(\n    aRect.top > bRect.bottom || aRect.bottom < bRect.top ||\n    aRect.right < bRect.left || aRect.left > bRect.right\n  );\n}`,
      },
    },

    // ================= FOLDER: E-COMMERCE =================
    {
      id: "ecommerce-store",
      folder: "ecommerce",
      kind: "live",
      image: "./assets/previews/ecommerce.png",
      liveUrl: "./projects/ecommerce/index.html?v=14",
      githubUrl: "https://github.com/vivaseliezer/portfolio/tree/main/projects/ecommerce",
      stack: ["JavaScript (ES6+)", "HTML5 / CSS3", "Shopping Cart State", "LocalStorage"],
      en: {
        tag: "ecommerce / live storefront",
        title: "Fieldwork.Store — Interactive E-Commerce App",
        summary:
          "Working online storefront for desk & developer gear featuring instant search, category filters, price sorting, slide-out shopping cart, promo code SAVE10, 6% VA sales tax, and demo checkout.",
        controls: "Browse products · Add to Cart · Open Cart · Apply promo code SAVE10",
        actionLabel: "Open Live Store",
        problem: "Showing practical e-commerce frontend engineering: dynamic filtering, accurate money/tax math, and persistent cart state.",
        solution: "Built a zero-dependency JavaScript storefront syncing product filters, quantity controls, promo discounts, and 6% Virginia tax calculations with LocalStorage.",
        highlights: [
          "Live search bar, category filters (Workspace, Audio, Accessories), and price sorting",
          "Slide-out cart drawer with quantity +/- controls and LocalStorage persistence",
          "Promo code validation (SAVE10 for 10% off), 6% VA sales tax, and demo order confirmation",
        ],
        codeSnippetTitle: "projects/ecommerce — Subtotal, Promo & 6% VA Tax",
        codeSnippet: `const discount = subtotal * discountRate;\nconst taxedBase = subtotal - discount;\nconst tax = taxedBase * 0.06;\nconst total = taxedBase + tax;`,
      },
      es: {
        tag: "ecommerce / tienda en vivo",
        title: "Fieldwork.Store — Tienda E-Commerce Interactiva",
        summary:
          "Tienda online funcional de equipo para desarrolladores con buscador en tiempo real, filtros por categoría, orden por precio, carrito lateral, código SAVE10, impuesto 6% VA y checkout demo.",
        controls: "Busca productos · Agrega al carrito · Abre Cart · Prueba el código SAVE10",
        actionLabel: "Abrir Tienda",
        problem: "Demostrar ingeniería práctica de e-commerce: filtros dinámicos, cálculos de descuentos/impuestos y persistencia de carrito.",
        solution: "Construí una tienda en JavaScript puro con carrito en LocalStorage, controles de cantidad, cupón SAVE10 e impuesto estatal del 6%.",
        highlights: [
          "Buscador en vivo, filtros (Workspace, Audio, Accessories) y orden por precio",
          "Carrito lateral con botones +/- y guardado automático en LocalStorage",
          "Validación de cupón (SAVE10 para 10% OFF), cálculo de impuestos y confirmación de pedido",
        ],
        codeSnippetTitle: "projects/ecommerce — Cálculo de Cupón e Impuesto",
        codeSnippet: `const discount = subtotal * discountRate;\nconst taxedBase = subtotal - discount;\nconst tax = taxedBase * 0.06;\nconst total = taxedBase + tax;`,
      },
    },

    // ================= FOLDER: HTML & CSS =================
    {
      id: "travel-website",
      folder: "html-css",
      kind: "live",
      image: "./assets/previews/travel-website.png",
      liveUrl: "./projects/travel-website/index.html",
      githubUrl: "https://github.com/vivaseliezer/portfolio/tree/main/projects/travel-website",
      stack: ["HTML5", "CSS3", "Responsive Grid", "UI Layout"],
      en: {
        tag: "websites / landing page",
        title: "Go Trip — Travel Agency Website",
        summary:
          "Multi-section travel booking landing page with hero destination search & date picker, service highlights, featured tour package cards with zoom hover effects, and about/footer sections.",
        controls: "Scroll through sections · Test destination autocomplete & date picker",
        actionLabel: "Open Live Site",
        problem: "Designing a clean, multi-section commercial website layout using semantic HTML and pure CSS.",
        solution: "Structured sticky navigation, destination datalist form, flexbox service bar, and zoom-hover CSS Grid tour cards.",
        highlights: [
          "Destination autocomplete input with HTML5 datalist and date selector",
          "Featured tour cards with smooth CSS image-zoom transitions",
          "Clean multi-section structure (Hero, Services, Featured Places, About, Footer)",
        ],
        codeSnippetTitle: "travel-website/index.html — Destination Search Form",
        codeSnippet: `<form class="form">\n  <input type="text" list="mylist" placeholder="Where would you like to go?">\n  <input type="date" class="date">\n  <a href="#" class="book">book</a>\n</form>`,
      },
      es: {
        tag: "websites / landing page",
        title: "Go Trip — Sitio Web de Agencia de Viajes",
        summary:
          "Página comercial de agencia de viajes con buscador de destinos y selector de fecha, sección de servicios, tarjetas de paquetes turísticos con efecto zoom y pie de página.",
        controls: "Recorre las secciones · Prueba el buscador de destinos y fecha",
        actionLabel: "Abrir Sitio Web",
        problem: "Construir un sitio comercial completo de varias secciones con HTML semántico y CSS puro.",
        solution: "Implementé barra de navegación, formulario con datalist de destinos, grilla de paquetes turísticos con hover zoom y diseño adaptable.",
        highlights: [
          "Buscador de destinos con autocompletado HTML5 y selector de fecha",
          "Tarjetas de paquetes con transiciones suaves de zoom en CSS",
          "Estructura completa: Banner, Servicios, Destinos, Nosotros y Footer",
        ],
        codeSnippetTitle: "travel-website/index.html — Buscador de Destinos",
        codeSnippet: `<form class="form">\n  <input type="text" list="mylist" placeholder="Where would you like to go?">\n  <input type="date" class="date">\n  <a href="#" class="book">book</a>\n</form>`,
      },
    },
    {
      id: "happy-new-year",
      folder: "html-css",
      kind: "live",
      image: "./assets/previews/happy-new-year.png",
      liveUrl: "./projects/happy-new-year/index.html",
      githubUrl: "https://github.com/vivaseliezer/portfolio/tree/main/projects/happy-new-year",
      stack: ["CSS3 Keyframes", "HTML5", "Pure CSS Animation"],
      en: {
        tag: "websites / css animation",
        title: "Happy New Year — Pure CSS Fireworks",
        summary:
          "Animated New Year greeting built with zero JavaScript — featuring a balloon carrying the new year digit into place followed by multi-burst CSS keyframe fireworks.",
        controls: "Watch the full CSS keyframe sequence · Click Restart to replay",
        actionLabel: "Open Live Demo",
        problem: "Creating choreographed multi-stage motion graphics using only HTML elements and CSS keyframes.",
        solution: "Timed staggered @keyframes animations for the floating balloon, digit swap (2025 → 2026), and radial firework bursts.",
        highlights: [
          "100% pure CSS animations with zero JavaScript overhead",
          "Synchronized multi-stage timing across balloon, text, and 4 firework clusters",
          "Lightweight, smooth rendering across desktop and mobile",
        ],
        codeSnippetTitle: "happy-new-year/index.html — Keyframe Scene Structure",
        codeSnippet: `<div class="ano_novo">\n  <span>202</span>\n  <span class="seis">5</span>\n  <span class="sete">6</span>\n  <div class="balao"></div>\n</div>`,
      },
      es: {
        tag: "websites / animación css",
        title: "Happy New Year — Fuegos Artificiales en CSS",
        summary:
          "Animación de Año Nuevo hecha sin una sola línea de JavaScript: un globo eleva el dígito nuevo (2025 → 2026) seguido por explosiones sincronizadas de fuegos artificiales en CSS.",
        controls: "Mira la secuencia completa · Haz clic en Reiniciar para repetir",
        actionLabel: "Abrir Demo",
        problem: "Crear una secuencia animada por etapas usando únicamente HTML y @keyframes de CSS.",
        solution: "Sincronicé animaciones escalonadas para el globo, el cambio de año y cuatro grupos de chispas radiales.",
        highlights: [
          "100% CSS puro sin dependencias ni JavaScript",
          "Tiempos sincronizados entre globo, transición de año y 4 fuegos artificiales",
          "Ligero y fluido en cualquier navegador",
        ],
        codeSnippetTitle: "happy-new-year/index.html — Escena Animada",
        codeSnippet: `<div class="ano_novo">\n  <span>202</span>\n  <span class="seis">5</span>\n  <span class="sete">6</span>\n  <div class="balao"></div>\n</div>`,
      },
    },

    // ================= FOLDER: PYTHON PROJECTS =================
    {
      id: "sudoku-solver",
      folder: "python",
      kind: "live",
      image: "./assets/previews/sudoku.png",
      liveUrl: "./projects/python/sudoku-demo.html",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/python/sudoku_solver.py",
      stack: ["Python", "Tkinter GUI", "Backtracking Recursion", "Interactive Demo"],
      en: {
        tag: "python / backtracking game",
        title: "PyDoku — Sudoku Game & Backtracking Solver",
        summary:
          "9×9 Sudoku puzzle game and automated recursive backtracking solver built in Python Tkinter (with a live browser version right here so you can play or click Auto-Solve in 1 click).",
        controls: "Type digits 1–9 · Click Check to validate · Click Auto-Solve to run Backtracking",
        actionLabel: "Play & Solve Live",
        problem: "Validating row, column, and 3×3 subgrid rules while solving arbitrary 9×9 Sudoku boards recursively.",
        solution: "Implemented a recursive backtracking algorithm checking row/column/box safety constraints, paired with a Tkinter Canvas GUI and interactive web demo.",
        highlights: [
          "Recursive backtracking solver (`solve()`) tracking step counts until completion",
          "Row, column, and 3×3 box constraint validators (`is_subgrid_safe`, `is_cell_safe`)",
          "Includes both full Python Tkinter desktop code (`sudoku_solver.py`) and 1-click browser demo",
        ],
        codeSnippetTitle: "projects/python/sudoku_solver.py — Backtracking Solver",
        codeSnippet: `def solve(self) -> bool:\n    x, y = self.find_empty()\n    if (x, y) == (None, None):\n        return True\n    for num in range(1, 10):\n        if self.is_subgrid_safe(num, x, y) and self.is_cell_safe(num, x, y):\n            self.update_cell(num, x, y, False)\n            if self.solve():\n                return True\n            self.update_cell(0, x, y, True)\n    return False`,
      },
      es: {
        tag: "python / juego backtracking",
        title: "PyDoku — Juego de Sudoku y Solver Backtracking",
        summary:
          "Juego de Sudoku 9×9 con resolvedor automático por recursión (Backtracking) en Python Tkinter — incluye versión jugable en vivo aquí mismo para jugar o probar Auto-Solve en 1 clic.",
        controls: "Escribe números 1–9 · Haz clic en Check · Haz clic en Auto-Solve",
        actionLabel: "Jugar y Resolver",
        problem: "Validar filas, columnas y subcuadros 3×3 mientras se resuelve cualquier tablero Sudoku recursivamente.",
        solution: "Implementé un algoritmo de backtracking con validación de reglas de fila/columna/caja en Tkinter Canvas y un demo interactivo en navegador.",
        highlights: [
          "Algoritmo recursivo de backtracking (`solve()`) con conteo de pasos",
          "Validación de subcuadros 3×3, filas y columnas (`is_subgrid_safe`, `is_cell_safe`)",
          "Incluye el código completo de Python Tkinter (`sudoku_solver.py`) y demo en 1 clic",
        ],
        codeSnippetTitle: "projects/python/sudoku_solver.py — Backtracking",
        codeSnippet: `def solve(self) -> bool:\n    x, y = self.find_empty()\n    if (x, y) == (None, None):\n        return True\n    for num in range(1, 10):\n        if self.is_subgrid_safe(num, x, y) and self.is_cell_safe(num, x, y):\n            self.update_cell(num, x, y, False)\n            if self.solve():\n                return True\n            self.update_cell(0, x, y, True)\n    return False`,
      },
    },
    {
      id: "parking-management",
      folder: "python",
      kind: "code",
      image: "./assets/previews/parking-management.png",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/python/parking_management.py",
      stack: ["Python 3", "OOP", "CLI Menu", "Billing & Tax Logic"],
      en: {
        tag: "python / management cli",
        title: "Parking Management System (CLI)",
        summary:
          "Menu-driven Python system tracking vehicle check-in/out, real-time slot capacity for Cars (250), Bikes (100), and Bicycles (78), duplicate-plate checks, and hourly billing with 18% tax.",
        actionLabel: "View Source & Notes",
        problem: "Automating lot capacity tracking, vehicle entry/removal records, and hourly parking fee calculation.",
        solution: "Refactored into a clean ParkingSystem class with duplicate-plate guards, automatic timestamps, slot counters, and accurate hourly + 18% tax billing.",
        highlights: [
          "Tracks live available spots separately for Cars, Bikes, and Bicycles",
          "Prevents duplicate license plates and validates vehicle type and hours",
          "Computes itemized hourly base charge, 18% tax, and final total cleanly",
        ],
        codeSnippetTitle: "projects/python/parking_management.py",
        codeSnippet: `def calculate_bill(self, vehicle_type: str, hours: int) -> dict:\n    billable_hours = max(1, int(hours))\n    base = billable_hours * RATES[vehicle_type]\n    tax = round(base * TAX_RATE, 2)\n    return {"hours": billable_hours, "base": base, "tax": tax, "total": round(base + tax, 2)}`,
      },
      es: {
        tag: "python / sistema cli",
        title: "Sistema de Gestión de Estacionamiento (CLI)",
        summary:
          "Sistema de consola en Python para registrar entradas/salidas de vehículos, controlar espacios disponibles (Autos 250, Motos 100, Bicicletas 78), evitar placas duplicadas y calcular cobros por hora + 18% de impuesto.",
        actionLabel: "Ver Código y Notas",
        problem: "Automatizar el control de cupos, registros de entrada/salida y cálculo de tarifas por hora.",
        solution: "Estructuré la clase ParkingSystem con validación de placas únicas, fechas automáticas, contadores de espacios y cálculo exacto de tarifa e impuestos.",
        highlights: [
          "Controla cupos libres por separado para Autos, Motos y Bicicletas",
          "Evita placas duplicadas y valida tipo de vehículo y horas",
          "Calcula tarifa base por hora, 18% de impuesto y total final",
        ],
        codeSnippetTitle: "projects/python/parking_management.py",
        codeSnippet: `def calculate_bill(self, vehicle_type: str, hours: int) -> dict:\n    billable_hours = max(1, int(hours))\n    base = billable_hours * RATES[vehicle_type]\n    tax = round(base * TAX_RATE, 2)\n    return {"hours": billable_hours, "base": base, "tax": tax, "total": round(base + tax, 2)}`,
      },
    },
    {
      id: "phonebook-cli",
      folder: "python",
      kind: "code",
      image: "./assets/previews/phonebook.png",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/python/phonebook.py",
      stack: ["Python 3", "Dictionaries", "CRUD Search", "CLI"],
      en: {
        tag: "python / data structures",
        title: "Phonebook Contact Directory (CLI)",
        summary:
          "Clean Python dictionary-backed contact directory supporting adding entries with validation, sorted listing, case-insensitive partial name search, and contact deletion.",
        actionLabel: "View Source & Notes",
        problem: "Building a fast in-memory contact lookup utility practicing Python dictionaries, input validation, and CRUD operations.",
        solution: "Encapsulated contact storage inside a Phonebook class with O(1) exact lookup/deletion and case-insensitive substring search.",
        highlights: [
          "Dictionary-backed contact management (Add, List Sorted, Search, Delete)",
          "Case-insensitive partial-match search across saved contacts",
          "Input validation preventing empty contact names or phone numbers",
        ],
        codeSnippetTitle: "projects/python/phonebook.py",
        codeSnippet: `def search(self, query: str) -> list[tuple[str, str]]:\n    q = query.strip().lower()\n    return [(n, p) for n, p in self.contacts.items() if q in n.lower()]`,
      },
      es: {
        tag: "python / estructuras de datos",
        title: "Agenda Telefónica (Phonebook CLI)",
        summary:
          "Directorio de contactos en Python usando diccionarios con validación de entradas, listado ordenado alfabéticamente, búsqueda parcial sin distinguir mayúsculas y eliminación.",
        actionLabel: "Ver Código y Notas",
        problem: "Construir un buscador rápido de contactos practicando diccionarios, validaciones y operaciones CRUD en Python.",
        solution: "Encapsulé la lógica en la clase Phonebook con operaciones rápidas O(1) y búsqueda flexible por nombre.",
        highlights: [
          "Gestión CRUD completa (Agregar, Listar ordenado, Buscar, Eliminar)",
          "Búsqueda parcial sin distinguir mayúsculas/minúsculas",
          "Validación contra nombres o teléfonos vacíos",
        ],
        codeSnippetTitle: "projects/python/phonebook.py",
        codeSnippet: `def search(self, query: str) -> list[tuple[str, str]]:\n    q = query.strip().lower()\n    return [(n, p) for n, p in self.contacts.items() if q in n.lower()]`,
      },
    },
    {
      id: "billing-software",
      folder: "python",
      kind: "code",
      image: "./assets/billing-software.png",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/python/billing_system.py",
      stack: ["Python", "Tkinter GUI", "OOP", "File I/O"],
      en: {
        tag: "python / desktop pos",
        title: "Retail Billing & Receipt Software",
        summary:
          "Object-oriented Tkinter desktop register managing 18 items across Medical, Grocery, and Cold Drinks — computing subtotals, category taxes, formatted receipts, local file archiving, and bill lookup.",
        actionLabel: "View Source & Notes",
        problem: "Small retail shops need a fast, offline billing interface to calculate itemized totals, apply tax rules, and archive receipts.",
        solution: "Engineered Bill_App in Python Tkinter with separate category panels, validation, live receipt generation, local invoice saving, and receipt number search.",
        highlights: [
          "Computes itemized prices and category-specific taxes across 3 product categories",
          "Auto-generates unique bill numbers and formatted customer receipts",
          "Saves invoices locally and supports instant bill lookup by receipt number",
        ],
        codeSnippetTitle: "projects/python/billing_system.py",
        codeSnippet: `def save_bill(self):\n    op = messagebox.askyesno("Save Bill", "Do you want to save the bill?")\n    if op > 0:\n        self.bill_data = self.txtarea.get("1.0", END)\n        with open(f"bills/{self.bill_no.get()}.txt", "w") as f:\n            f.write(self.bill_data)\n        messagebox.showinfo("Saved", f"Bill #{self.bill_no.get()} saved.")`,
      },
      es: {
        tag: "python / pos escritorio",
        title: "Sistema de Facturación (Billing Software)",
        summary:
          "Aplicación de escritorio en Python Tkinter para 18 productos en 3 categorías: calcula subtotales e impuestos, genera recibos formateados, archiva facturas en disco y busca por número.",
        actionLabel: "Ver Código y Notas",
        problem: "Comercios pequeños necesitan una caja ligera sin internet para calcular totales e impuestos y archivar recibos.",
        solution: "Desarrollé Bill_App orientado a objetos con paneles por categoría, validación, vista de recibo, guardado local y buscador por factura.",
        highlights: [
          "Calcula totales e impuestos por categoría (Médico, Abarrotes, Bebidas)",
          "Genera números de factura únicos y recibos formateados",
          "Guarda facturas en disco y permite consultarlas por número",
        ],
        codeSnippetTitle: "projects/python/billing_system.py",
        codeSnippet: `def save_bill(self):\n    op = messagebox.askyesno("Save Bill", "Do you want to save the bill?")\n    if op > 0:\n        self.bill_data = self.txtarea.get("1.0", END)\n        with open(f"bills/{self.bill_no.get()}.txt", "w") as f:\n            f.write(self.bill_data)\n        messagebox.showinfo("Saved", f"Bill #{self.bill_no.get()} saved.")`,
      },
    },
    {
      id: "receipt-python",
      folder: "python",
      kind: "code",
      image: "./assets/billing-software.png",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/python/receipt_pdf.py",
      stack: ["Python", "ReportLab", "PDF Generation", "Automation"],
      en: {
        tag: "python / pdf automation",
        title: "Automated PDF Receipt Generator",
        summary:
          "Python utility using ReportLab Platypus to programmatically build styled A4 PDF payment receipts with bordered line-item tables, discounts, and final totals.",
        actionLabel: "View Source & Notes",
        problem: "Generating clean, printable PDF payment receipts automatically from structured billing data.",
        solution: "Used ReportLab's SimpleDocTemplate, Paragraph, and TableStyle APIs to format headers, grids, color themes, and totals into receipt.pdf.",
        highlights: [
          "Builds ready-to-print A4 PDF documents directly from Python data tables",
          "Applies custom TableStyle borders, header shading, and centered alignment",
          "Easily extensible to connect with SQL databases or billing apps",
        ],
        codeSnippetTitle: "projects/python/receipt_pdf.py",
        codeSnippet: `pdf = SimpleDocTemplate("receipt.pdf", pagesize=A4)\nstyles = getSampleStyleSheet()\ntitle = Paragraph("Payment Receipt", styles["Heading1"])\ntable = Table(DATA, style=style)\npdf.build([title, table])`,
      },
      es: {
        tag: "python / automatización pdf",
        title: "Generador Automático de Recibos PDF",
        summary:
          "Script en Python con ReportLab Platypus que construye automáticamente recibos de pago en PDF tamaño A4 con tablas estilizadas, subtotales, descuentos y total final.",
        actionLabel: "Ver Código y Notas",
        problem: "Crear recibos de pago en PDF limpios y listos para imprimir a partir de datos estructurados.",
        solution: "Usé SimpleDocTemplate, Paragraph y TableStyle de ReportLab para dar formato a encabezados, bordes, colores y totales en receipt.pdf.",
        highlights: [
          "Genera documentos PDF A4 listos para imprimir desde tablas de Python",
          "Estilos personalizados de bordes, colores de encabezado y alineación",
          "Fácil de conectar con bases de datos SQL o apps de facturación",
        ],
        codeSnippetTitle: "projects/python/receipt_pdf.py",
        codeSnippet: `pdf = SimpleDocTemplate("receipt.pdf", pagesize=A4)\nstyles = getSampleStyleSheet()\ntitle = Paragraph("Payment Receipt", styles["Heading1"])\ntable = Table(DATA, style=style)\npdf.build([title, table])`,
      },
    },
    {
      id: "egg-catcher",
      folder: "python",
      kind: "code",
      image: "./assets/previews/harvest-valley.png",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/python/egg_catcher.py",
      stack: ["Python", "Tkinter Canvas", "itertools", "Desktop Game"],
      en: {
        tag: "python / desktop game",
        title: "Egg Catcher — Python Tkinter Arcade",
        summary:
          "Desktop arcade game written in Python Tkinter Canvas with cycling colorful falling eggs, keyboard catcher controls, 3-life counter, and progressive speed difficulty.",
        actionLabel: "View Source & Notes",
        problem: "Practicing event-driven Tkinter timers (root.after), keyboard bindings, and bounding-box catch detection in Python.",
        solution: "Combined itertools.cycle for egg colors, scheduled spawn/move/catch callbacks, and multiplicative speed scaling on every point scored.",
        highlights: [
          "Event-driven Tkinter Canvas loop using root.after() scheduling",
          "Dynamic speed and spawn-interval scaling (difficulty = 0.95) as score increases",
          "Arrow-key movement with boundary guards and Game Over score dialog",
        ],
        codeSnippetTitle: "projects/python/egg_catcher.py",
        codeSnippet: `def check_catch():\n    (catcherx, catchery, catcherx2, catchery2) = c.coords(catcher)\n    for egg in eggs:\n        (eggx, eggy, eggx2, eggy2) = c.coords(egg)\n        if catcherx < eggx and eggx2 < catcherx2 and catchery2 - eggy2 < 40:\n            eggs.remove(egg); c.delete(egg); increase_score(egg_score)\n    root.after(100, check_catch)`,
      },
      es: {
        tag: "python / juego de escritorio",
        title: "Egg Catcher — Arcade en Python Tkinter",
        summary:
          "Juego arcade de escritorio en Python Tkinter Canvas con huevos de colores cíclicos, canasta controlada por teclado, 3 vidas y dificultad progresiva.",
        actionLabel: "Ver Código y Notas",
        problem: "Practicar temporizadores root.after(), eventos de teclado y detección de colisiones en Python Tkinter.",
        solution: "Combiné itertools.cycle para los colores, callbacks de movimiento/colisión y aceleración progresiva por cada punto.",
        highlights: [
          "Bucle dirigido por eventos en Tkinter Canvas con root.after()",
          "Aceleración dinámica de caída e intervalo conforme sube el puntaje",
          "Movimiento con flechas, límites de pantalla y diálogo de Game Over",
        ],
        codeSnippetTitle: "projects/python/egg_catcher.py",
        codeSnippet: `def check_catch():\n    (catcherx, catchery, catcherx2, catchery2) = c.coords(catcher)\n    for egg in eggs:\n        (eggx, eggy, eggx2, eggy2) = c.coords(egg)\n        if catcherx < eggx and eggx2 < catcherx2 and catchery2 - eggy2 < 40:\n            eggs.remove(egg); c.delete(egg); increase_score(egg_score)\n    root.after(100, check_catch)`,
      },
    },
    {
      id: "python-120-lab",
      folder: "python",
      kind: "live",
      image: "./assets/previews/python-catalog.png",
      liveUrl: "./projects/python/catalog.html",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/python/catalog.html",
      stack: ["Python 3", "115+ Projects", "Searchable Archive", "Automation", "Tkinter & Vision"],
      en: {
        tag: "python / interactive archive",
        title: "115+ Python Projects — Searchable Catalog",
        summary:
          "Interactive, searchable index of my entire Python practice library across 6 categories: Desktop GUI, Games & Sims, Automation & Files, Web & Network, AI/Vision & Media, and Security & Utilities.",
        controls: "Type any keyword (e.g. QR, PDF, Sudoku, Chat) or click category chips to filter 115+ projects",
        actionLabel: "Browse 115+ Projects",
        problem: "Making a large library of 115+ Python exercises easy for recruiters and engineers to search and inspect in seconds.",
        solution: "Categorized every verified project from my study archive into 6 clear engineering domains inside a fast, zero-dependency searchable catalog.",
        highlights: [
          "6 filterable domains: Desktop GUI, Games & Sims, Automation & Files, Web & Network, AI/Vision & Media, and Security & Utils",
          "Real-time keyword search across 115+ Python apps, scripts, converters, and simulations",
          "Highlights featured live/source apps including Billing POS, PyDoku Solver, Parking CLI, Phonebook & PDF Receipt Generator",
        ],
        codeSnippetTitle: "projects/python/catalog.html — Archive Structure",
        codeSnippet: `python-practice-lab/ (115+ categorized projects)\n├── desktop-gui/      # Billing System, Calendar GUI, Currency Converter, Contact Book\n├── automation/       # File Encryption, Duplicate Remover, Website & DNS Checker\n├── ai-vision-media/  # Barcode/QR Reader, Image-to-PDF, AudioBook, Face/Video Tools\n└── games-and-cli/    # PyDoku Backtracking, Egg Catcher, Snake, Tic-Tac-Toe, CLI Todo`,
      },
      es: {
        tag: "python / catálogo interactivo",
        title: "115+ Proyectos en Python — Catálogo Buscable",
        summary:
          "Índice interactivo y buscable de toda mi biblioteca de proyectos en Python en 6 categorías: Desktop GUI, Juegos y Simulaciones, Automatización y Archivos, Web y Red, IA/Visión y Media, y Seguridad.",
        controls: "Escribe cualquier palabra (ej. QR, PDF, Sudoku, Chat) o filtra por categoría en 1 clic",
        actionLabel: "Explorar 115+ Proyectos",
        problem: "Hacer que una biblioteca de más de 115 programas en Python sea fácil de explorar y filtrar para reclutadores e ingenieros.",
        solution: "Organicé cada proyecto en 6 categorías técnicas dentro de un catálogo interactivo con búsqueda instantánea en navegador.",
        highlights: [
          "6 categorías filtrables: Desktop GUI, Juegos, Automatización, Web/Red, IA/Visión/Media y Seguridad",
          "Buscador en tiempo real sobre más de 115 scripts, conversores, herramientas CLI y apps gráficas",
          "Enlaza directo con proyectos destacados como Billing POS, PyDoku, Parking CLI, Phonebook y Recibos PDF",
        ],
        codeSnippetTitle: "projects/python/catalog.html — Estructura del Catálogo",
        codeSnippet: `python-practice-lab/ (115+ proyectos organizados)\n├── desktop-gui/      # Billing System, Calendar GUI, Conversor de Divisas, Agenda\n├── automation/       # Encriptador de Archivos, Eliminador de Duplicados, Verificador Web\n├── ai-vision-media/  # Lector QR/Barras, Imagen-a-PDF, AudioBook, Captura de Video\n└── games-and-cli/    # PyDoku Backtracking, Egg Catcher, Snake, Tic-Tac-Toe, CLI Todo`,
      },
    },

    // ================= FOLDER: C# =================
    {
      id: "csharp-inventory",
      folder: "csharp",
      kind: "code",
      image: "./assets/previews/csharp-lab.png",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/csharp/InventoryManager.cs",
      stack: ["C#", ".NET 10", "LINQ", "Records & OOP"],
      en: {
        tag: "csharp / oop & linq",
        title: "InventoryManager — C# OOP & LINQ Module",
        summary:
          "Strongly-typed C# inventory engine using immutable records, defensive argument validation, LINQ low-stock alerts, case-insensitive SKU lookup, and total stock valuation.",
        actionLabel: "View C# Source",
        problem: "Designing clean, testable C# business logic for stock tracking and low-inventory alerts before wiring a Web API or database.",
        solution: "Built InventoryManager with C# record types, guard clauses against invalid prices/quantities, and expressive LINQ queries.",
        highlights: [
          "Uses C# record types (Product) and private encapsulated collections",
          "LINQ queries for low-stock threshold filtering, sorting, and valuation sums",
          "Compiled and verified in .NET 10 alongside 5 companion C# programs in CSharpLab.csproj",
        ],
        codeSnippetTitle: "projects/csharp/InventoryManager.cs",
        codeSnippet: `public IEnumerable<Product> GetLowStockItems() =>\n    _products\n        .Where(p => p.StockQty <= p.ReorderLevel)\n        .OrderBy(p => p.StockQty);\n\npublic decimal GetTotalInventoryValue() =>\n    _products.Sum(p => p.Price * p.StockQty);`,
      },
      es: {
        tag: "csharp / poo y linq",
        title: "InventoryManager — Módulo C# POO y LINQ",
        summary:
          "Motor de inventario en C# con tipos record inmutables, validación defensiva, alertas de bajo stock con LINQ, búsqueda por SKU y cálculo del valor total de inventario.",
        actionLabel: "Ver Código C#",
        problem: "Estructurar lógica de negocio limpia y tipada en C# para control de inventario antes de conectar APIs o bases de datos.",
        solution: "Implementé InventoryManager usando records de C#, validaciones contra valores negativos y consultas expresivas con LINQ.",
        highlights: [
          "Usa tipos record de C# (Product) y colecciones encapsuladas",
          "Consultas LINQ para alertas de stock mínimo, ordenamiento y valuación total",
          "Compilado y verificado en .NET 10 junto a otros 5 programas C# en CSharpLab.csproj",
        ],
        codeSnippetTitle: "projects/csharp/InventoryManager.cs",
        codeSnippet: `public IEnumerable<Product> GetLowStockItems() =>\n    _products\n        .Where(p => p.StockQty <= p.ReorderLevel)\n        .OrderBy(p => p.StockQty);\n\npublic decimal GetTotalInventoryValue() =>\n    _products.Sum(p => p.Price * p.StockQty);`,
      },
    },
    {
      id: "csharp-banking",
      folder: "csharp",
      kind: "code",
      image: "./assets/previews/csharp-banking.png",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/csharp/BankAccountSystem.cs",
      stack: ["C#", ".NET 10", "Decimal Math", "Immutable Ledger"],
      en: {
        tag: "csharp / finance & oop",
        title: "BankAccountSystem — Ledger & Transfers",
        summary:
          "Double-checked C# banking engine supporting checking/savings accounts, atomic transfers, overdraft protection, monthly APR interest calculations, and an immutable audit ledger.",
        actionLabel: "View C# Source",
        problem: "Preventing floating-point rounding bugs and negative-balance corruption in multi-account financial transactions.",
        solution: "Used C# decimal arithmetic, guard clauses for overdrafts/invalid amounts, and read-only BankTransaction records logged on every credit/debit.",
        highlights: [
          "Uses high-precision decimal types for deposits, withdrawals, transfers, and monthly APR interest",
          "Exposes an immutable IReadOnlyList<BankTransaction> audit ledger with UTC timestamps",
          "Prevents overdrafts and invalid amounts with explicit ArgumentOutOfRange / InvalidOperation exceptions",
        ],
        codeSnippetTitle: "projects/csharp/BankAccountSystem.cs",
        codeSnippet: `public void TransferTo(BankAccount destination, decimal amount, string note = "Transfer")\n{\n    Withdraw(amount, $"To {destination.AccountNumber}: {note}");\n    destination.Deposit(amount, $"From {AccountNumber}: {note}");\n}\n\npublic decimal ApplyMonthlyInterest(decimal annualRate)\n{\n    decimal interest = Math.Round(Balance * (annualRate / 12m), 2);\n    if (interest > 0) Deposit(interest, $"Monthly interest ({annualRate:P1} APR)");\n    return interest;\n}`,
      },
      es: {
        tag: "csharp / finanzas y poo",
        title: "BankAccountSystem — Cuentas y Libro Contable",
        summary:
          "Motor bancario en C# para cuentas de cheques y ahorro con transferencias seguras, protección contra sobregiros, cálculo de interés mensual APR e historial inmutable de movimientos.",
        actionLabel: "Ver Código C#",
        problem: "Evitar errores de redondeo flotante y saldos corruptos al procesar depósitos, retiros y transferencias entre cuentas.",
        solution: "Usé aritmética decimal de alta precisión, validaciones de saldo suficiente y registros inmutables BankTransaction para cada movimiento.",
        highlights: [
          "Aritmética decimal exacta para depósitos, retiros, transferencias e interés mensual APR",
          "Historial de auditoría inmutable IReadOnlyList<BankTransaction> con sello UTC",
          "Protección contra sobregiros y montos inválidos mediante excepciones tipadas",
        ],
        codeSnippetTitle: "projects/csharp/BankAccountSystem.cs",
        codeSnippet: `public void TransferTo(BankAccount destination, decimal amount, string note = "Transfer")\n{\n    Withdraw(amount, $"To {destination.AccountNumber}: {note}");\n    destination.Deposit(amount, $"From {AccountNumber}: {note}");\n}\n\npublic decimal ApplyMonthlyInterest(decimal annualRate)\n{\n    decimal interest = Math.Round(Balance * (annualRate / 12m), 2);\n    if (interest > 0) Deposit(interest, $"Monthly interest ({annualRate:P1} APR)");\n    return interest;\n}`,
      },
    },
    {
      id: "csharp-taskboard",
      folder: "csharp",
      kind: "code",
      image: "./assets/previews/csharp-taskboard.png",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/csharp/TaskBoardManager.cs",
      stack: ["C#", ".NET 10", "System.Text.Json", "Enums & DateOnly"],
      en: {
        tag: "csharp / agile & json",
        title: "TaskBoardManager — Sprint Tracker & JSON Export",
        summary:
          "C# agile sprint board managing strongly-typed SprintTask models with WorkStatus/PriorityLevel enums, DateOnly overdue LINQ filtering, and formatted System.Text.Json export.",
        actionLabel: "View C# Source",
        problem: "Tracking task priorities, status transitions, and overdue deadlines cleanly while supporting portable JSON snapshots.",
        solution: "Combined modern C# init-only IDs, enums, DateOnly comparisons, LINQ overdue queries, and built-in System.Text.Json serialization.",
        highlights: [
          "Strongly-typed WorkStatus (Todo, InProgress, Done) and PriorityLevel enums",
          "Uses modern .NET DateOnly to detect overdue tasks without timezone drift",
          "Exports full sprint state to indented JSON via System.Text.Json",
        ],
        codeSnippetTitle: "projects/csharp/TaskBoardManager.cs",
        codeSnippet: `public IEnumerable<SprintTask> GetOverdueTasks(DateOnly today) =>\n    _tasks.Where(t => t.Status != WorkStatus.Done && t.DueDate < today);\n\npublic string ExportToJson() =>\n    JsonSerializer.Serialize(_tasks, new JsonSerializerOptions { WriteIndented = true });`,
      },
      es: {
        tag: "csharp / sprints y json",
        title: "TaskBoardManager — Tablero de Tareas y JSON",
        summary:
          "Gestor de sprints en C# con modelos SprintTask tipados, enumeraciones de estado/prioridad, filtro LINQ de tareas vencidas con DateOnly y exportación formateada con System.Text.Json.",
        actionLabel: "Ver Código C#",
        problem: "Controlar prioridades, cambios de estado y fechas límite de tareas con exportación directa a JSON.",
        solution: "Combiné propiedades init, enums tipados, DateOnly de .NET moderno, consultas LINQ y serialización nativa con System.Text.Json.",
        highlights: [
          "Enums tipados para estados (Todo, InProgress, Done) y niveles de prioridad",
          "Usa DateOnly de .NET para detectar tareas vencidas sin errores de zona horaria",
          "Exporta el tablero completo a JSON formateado con System.Text.Json",
        ],
        codeSnippetTitle: "projects/csharp/TaskBoardManager.cs",
        codeSnippet: `public IEnumerable<SprintTask> GetOverdueTasks(DateOnly today) =>\n    _tasks.Where(t => t.Status != WorkStatus.Done && t.DueDate < today);\n\npublic string ExportToJson() =>\n    JsonSerializer.Serialize(_tasks, new JsonSerializerOptions { WriteIndented = true });`,
      },
    },
    {
      id: "csharp-security",
      folder: "csharp",
      kind: "code",
      image: "./assets/previews/csharp-security.png",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/csharp/SecurityToolkit.cs",
      stack: ["C#", ".NET 10", "Cryptography", "SHA-256"],
      en: {
        tag: "csharp / cryptography",
        title: "SecurityToolkit — CSPRNG Passwords & SHA-256",
        summary:
          "Defensive C# cryptography helper featuring cryptographically secure password generation (RandomNumberGenerator), password strength scoring, SHA-256 hex hashing, and Caesar cipher shift.",
        actionLabel: "View C# Source",
        problem: "Avoiding predictable System.Random calls when generating passwords and building reusable hashing utilities in .NET.",
        solution: "Used System.Security.Cryptography.RandomNumberGenerator.GetInt32 and SHA256.HashData with clean static utility methods.",
        highlights: [
          "Cryptographically secure random character selection via RandomNumberGenerator (CSPRNG)",
          "5-point password strength evaluator (length, upper, lower, digits, symbols)",
          "One-line UTF-8 SHA-256 hex digest computation + classic Caesar shift utility",
        ],
        codeSnippetTitle: "projects/csharp/SecurityToolkit.cs",
        codeSnippet: `public static string GenerateSecurePassword(int length = 16)\n{\n    var chars = new char[length];\n    for (int i = 0; i < length; i++)\n        chars[i] = Charset[RandomNumberGenerator.GetInt32(Charset.Length)];\n    return new string(chars);\n}\n\npublic static string ComputeSha256Hex(string input) =>\n    Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(input))).ToLowerInvariant();`,
      },
      es: {
        tag: "csharp / criptografía",
        title: "SecurityToolkit — Contraseñas Seguras y SHA-256",
        summary:
          "Utilidad criptográfica defensiva en C# con generador seguro de contraseñas (RandomNumberGenerator), evaluador de fortaleza, hash SHA-256 hexadecimal y cifrado César.",
        actionLabel: "Ver Código C#",
        problem: "Evitar generadores predecibles como System.Random al crear contraseñas y estandarizar utilidades de hashing en .NET.",
        solution: "Implementé RandomNumberGenerator.GetInt32 y SHA256.HashData de System.Security.Cryptography en métodos estáticos reutilizables.",
        highlights: [
          "Selección criptográficamente segura con RandomNumberGenerator (CSPRNG)",
          "Evaluador de fortaleza de 5 criterios (longitud, mayúsculas, minúsculas, números, símbolos)",
          "Cálculo limpio de hash SHA-256 en hexadecimal y utilidad de cifrado César",
        ],
        codeSnippetTitle: "projects/csharp/SecurityToolkit.cs",
        codeSnippet: `public static string GenerateSecurePassword(int length = 16)\n{\n    var chars = new char[length];\n    for (int i = 0; i < length; i++)\n        chars[i] = Charset[RandomNumberGenerator.GetInt32(Charset.Length)];\n    return new string(chars);\n}\n\npublic static string ComputeSha256Hex(string input) =>\n    Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(input))).ToLowerInvariant();`,
      },
    },
    {
      id: "csharp-expenses",
      folder: "csharp",
      kind: "code",
      image: "./assets/previews/csharp-expenses.png",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/csharp/ExpenseAnalytics.cs",
      stack: ["C#", ".NET 10", "LINQ GroupBy", "Budgets & Alerts"],
      en: {
        tag: "csharp / analytics & linq",
        title: "ExpenseAnalytics — Category Budgets & Alerts",
        summary:
          "C# personal/team expense aggregator using case-insensitive dictionaries, LINQ GroupBy category rollups, and lazy iterator (yield return) over-budget alert detection.",
        actionLabel: "View C# Source",
        problem: "Aggregating raw expense records into category totals and automatically flagging categories that exceed monthly limits.",
        solution: "Paired immutable ExpenseEntry records with LINQ GroupBy aggregation and a streaming yield-return over-budget alert engine.",
        highlights: [
          "Case-insensitive category grouping with StringComparer.OrdinalIgnoreCase",
          "LINQ GroupBy + ToDictionary rollup computing per-category spend totals",
          "Lazy yield-return alert stream comparing live totals against configured category budgets",
        ],
        codeSnippetTitle: "projects/csharp/ExpenseAnalytics.cs",
        codeSnippet: `public Dictionary<string, decimal> GetCategoryTotals() =>\n    _expenses\n        .GroupBy(e => e.Category, StringComparer.OrdinalIgnoreCase)\n        .ToDictionary(g => g.Key, g => g.Sum(x => x.Amount), StringComparer.OrdinalIgnoreCase);\n\npublic IEnumerable<string> GetOverBudgetAlerts()\n{\n    var totals = GetCategoryTotals();\n    foreach (var (cat, limit) in _budgets)\n        if (totals.TryGetValue(cat, out decimal spent) && spent > limit)\n            yield return $"{cat}: spent \${spent:F2} (limit \${limit:F2})";\n}`,
      },
      es: {
        tag: "csharp / analítica y linq",
        title: "ExpenseAnalytics — Presupuestos y Alertas",
        summary:
          "Analizador de gastos en C# con diccionarios insensibles a mayúsculas, totales por categoría usando LINQ GroupBy y motor de alertas de exceso de presupuesto con yield return.",
        actionLabel: "Ver Código C#",
        problem: "Agrupar registros de gastos por categoría y detectar automáticamente cuándo un gasto supera su límite mensual.",
        solution: "Combiné records ExpenseEntry, agregación LINQ GroupBy y un generador lazy con yield return para emitir alertas de presupuesto.",
        highlights: [
          "Agrupación sin distinguir mayúsculas usando StringComparer.OrdinalIgnoreCase",
          "Resumen por categoría con LINQ GroupBy y ToDictionary",
          "Flujo de alertas con yield return comparando gasto real contra límite configurado",
        ],
        codeSnippetTitle: "projects/csharp/ExpenseAnalytics.cs",
        codeSnippet: `public Dictionary<string, decimal> GetCategoryTotals() =>\n    _expenses\n        .GroupBy(e => e.Category, StringComparer.OrdinalIgnoreCase)\n        .ToDictionary(g => g.Key, g => g.Sum(x => x.Amount), StringComparer.OrdinalIgnoreCase);\n\npublic IEnumerable<string> GetOverBudgetAlerts()\n{\n    var totals = GetCategoryTotals();\n    foreach (var (cat, limit) in _budgets)\n        if (totals.TryGetValue(cat, out decimal spent) && spent > limit)\n            yield return $"{cat}: spent \${spent:F2} (limit \${limit:F2})";\n}`,
      },
    },
    {
      id: "csharp-api",
      folder: "csharp",
      kind: "code",
      image: "./assets/previews/csharp-api.png",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/csharp/MiniJsonApi.cs",
      stack: ["C#", ".NET 10", "HttpListener", "Async REST JSON"],
      en: {
        tag: "csharp / http json api",
        title: "MiniJsonApi — Zero-Dependency .NET REST Server",
        summary:
          "Lightweight async HTTP JSON API built purely with .NET's HttpListener, C# switch-expression routing (/api/health and /api/projects), cancellation tokens, and JSON serialization.",
        actionLabel: "View C# Source",
        problem: "Understanding how HTTP routing, status codes, content-length headers, and async request loops work under the hood in .NET.",
        solution: "Implemented a self-contained HttpListener server with pattern-matched routes, CancellationToken support, and a unit-style self-check runner.",
        highlights: [
          "Async request loop with CancellationToken and proper Content-Type / Content-Length headers",
          "Modern C# switch-expression routing serving /api/health, /api/projects, and 404 JSON errors",
          "Zero external NuGet packages — runs directly on .NET 10 with dotnet run",
        ],
        codeSnippetTitle: "projects/csharp/MiniJsonApi.cs",
        codeSnippet: `public string BuildJsonResponse(string path) => path switch\n{\n    "/api/health" => JsonSerializer.Serialize(new { status = "ok", runtime = Environment.Version.ToString() }),\n    "/api/projects" => JsonSerializer.Serialize(new { count = _catalog.Count, items = _catalog }),\n    _ => JsonSerializer.Serialize(new { error = "Not Found", path }),\n};`,
      },
      es: {
        tag: "csharp / api rest json",
        title: "MiniJsonApi — Servidor REST JSON en .NET",
        summary:
          "Servidor HTTP JSON asíncrono construido con HttpListener nativo de .NET, enrutamiento con switch expressions (/api/health y /api/projects), CancellationToken y serialización JSON.",
        actionLabel: "Ver Código C#",
        problem: "Comprender a fondo cómo funcionan el enrutamiento HTTP, códigos de estado, encabezados y bucles asíncronos en .NET sin ocultar la lógica.",
        solution: "Implementé un servidor HttpListener autónomo con rutas mediante switch expressions, soporte de cancelación y autocomprobación integrada.",
        highlights: [
          "Bucle HTTP asíncrono con CancellationToken y encabezados JSON completos",
          "Enrutamiento moderno con switch expressions para /api/health, /api/projects y respuestas 404",
          "Cero dependencias externas — compila y corre directo en .NET 10",
        ],
        codeSnippetTitle: "projects/csharp/MiniJsonApi.cs",
        codeSnippet: `public string BuildJsonResponse(string path) => path switch\n{\n    "/api/health" => JsonSerializer.Serialize(new { status = "ok", runtime = Environment.Version.ToString() }),\n    "/api/projects" => JsonSerializer.Serialize(new { count = _catalog.Count, items = _catalog }),\n    _ => JsonSerializer.Serialize(new { error = "Not Found", path }),\n};`,
      },
    },

    // ================= FOLDER: MYSQL =================
    {
      id: "mysql-retail-schema",
      folder: "mysql",
      kind: "code",
      image: "./assets/previews/mysql-lab.png",
      githubUrl: "https://github.com/vivaseliezer/portfolio/blob/main/projects/mysql/retail_store_schema.sql",
      stack: ["MySQL 8", "3NF Normalization", "Foreign Keys", "JOINs & GROUP BY"],
      en: {
        tag: "mysql / relational schema",
        title: "Retail Store & Billing Database Schema (3NF)",
        summary:
          "Normalized MySQL 8 schema built to back retail billing systems — defining customers, products, invoices, and invoice_items with CHECK constraints, foreign keys, and revenue JOIN reports.",
        actionLabel: "View SQL Schema",
        problem: "Moving retail billing data from flat text files into a normalized relational database that prevents duplicate customer data and invalid prices.",
        solution: "Designed four 3NF tables with strict foreign-key relationships, ENUM categories, non-negative CHECK constraints, and analytical reporting queries.",
        highlights: [
          "4 normalized tables: customers, products, invoices, and invoice_items",
          "Referential integrity via FOREIGN KEY constraints and ON DELETE CASCADE",
          "Includes low-stock alert and category revenue reporting queries using INNER JOIN & GROUP BY",
        ],
        codeSnippetTitle: "projects/mysql/retail_store_schema.sql",
        codeSnippet: `SELECT p.category,\n       SUM(ii.quantity) AS units_sold,\n       ROUND(SUM(ii.quantity * ii.unit_price), 2) AS total_revenue\nFROM invoice_items ii\nINNER JOIN products p ON ii.product_id = p.product_id\nGROUP BY p.category\nORDER BY total_revenue DESC;`,
      },
      es: {
        tag: "mysql / esquema relacional",
        title: "Esquema MySQL para Tienda y Facturación (3FN)",
        summary:
          "Base de datos normalizada en MySQL 8 para respaldar sistemas de facturación: tablas de clientes, productos, facturas y detalle con llaves foráneas, restricciones CHECK y reportes JOIN.",
        actionLabel: "Ver Esquema SQL",
        problem: "Pasar registros de facturación de archivos de texto a una base de datos relacional normalizada con integridad de datos.",
        solution: "Diseñé 4 tablas en tercera forma normal (3FN) con llaves foráneas, categorías ENUM, validaciones CHECK y consultas analíticas.",
        highlights: [
          "4 tablas normalizadas: customers, products, invoices e invoice_items",
          "Integridad referencial con FOREIGN KEY y ON DELETE CASCADE",
          "Consultas reales de alerta de stock bajo e ingresos por categoría con INNER JOIN y GROUP BY",
        ],
        codeSnippetTitle: "projects/mysql/retail_store_schema.sql",
        codeSnippet: `SELECT p.category,\n       SUM(ii.quantity) AS units_sold,\n       ROUND(SUM(ii.quantity * ii.unit_price), 2) AS total_revenue\nFROM invoice_items ii\nINNER JOIN products p ON ii.product_id = p.product_id\nGROUP BY p.category\nORDER BY total_revenue DESC;`,
      },
    },
{
    "id": "guerreros-del-maiz",
    "folder": "javascript",
    "kind": "live",
    "image": "./assets/previews/guerreros-del-maiz.png",
    "liveUrl": "./games/guerreros-del-maiz/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/games/guerreros-del-maiz",
    "stack": [
        "HTML5 Canvas",
        "JavaScript",
        "Touch Joystick",
        "Boss Missions"
    ],
    "en": {
        "tag": "games / mesoamerican action",
        "title": "Guerreros del Maíz — Action Adventure",
        "summary": "Original Central American / Mesoamerican multi-mission action game with selectable warriors, siege tower & galleon boss battles, and built-in mobile touch joystick.",
        "controls": "WASD / Arrows or Touch Joystick: Move · Attack & Special Skills",
        "actionLabel": "Play Game",
        "problem": "Designing a multi-mission action adventure celebrating Central American heritage with responsive controls across both desktop and mobile screens.",
        "solution": "Built a complete Canvas game engine with character selection, distinct mission stages, epic boss encounters, and an integrated on-screen touch joystick.",
        "highlights": [
            "Multiple story missions including Village Defense, Galleon Assault & Iron Captain Boss",
            "Playable warrior selection with unique attacks and visual effects",
            "Built-in touch joystick for mobile & tablet playability"
        ],
        "codeSnippetTitle": "games/guerreros-del-maiz/index.html",
        "codeSnippet": "// Multi-mission HTML5 Canvas engine with selectable warriors,\n// boss AI phases, particle FX & integrated touch joystick controls."
    },
    "es": {
        "tag": "games / acción mesoamericana",
        "title": "Guerreros del Maíz — Aventura de Acción",
        "summary": "Juego original de acción con estética centroamericana/mesoamericana: selección de guerreros, misiones con jefes (Torre de Asedio, Galeón y Capitán de Hierro) y joystick táctil integrado.",
        "controls": "WASD / Flechas o Joystick táctil: Mover · Ataque y Habilidades",
        "actionLabel": "Jugar Ahora",
        "problem": "Crear un juego de acción con múltiples misiones que celebre raíces centroamericanas y sea jugable tanto en PC como en celular.",
        "solution": "Desarrollé un motor HTML5 Canvas completo con selector de guerreros, fases de jefes, efectos visuales y joystick virtual integrado.",
        "highlights": [
            "Misiones completas: Aldea, Galeón y batalla contra el Capitán de Hierro",
            "Guerreros seleccionables con ataques y animaciones propias",
            "Joystick táctil incluido para jugar en teléfonos Android y tablets"
        ],
        "codeSnippetTitle": "games/guerreros-del-maiz/index.html",
        "codeSnippet": "// Motor HTML5 Canvas con múltiples misiones, selección de guerreros,\n// jefes por fases y joystick táctil integrado."
    }
},
{
    "id": "restaurant-pos",
    "folder": "javascript",
    "kind": "live",
    "image": "./assets/previews/restaurant-pos.png",
    "liveUrl": "./projects/restaurant-pos/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/restaurant-pos",
    "stack": [
        "C# (.NET 10 API)",
        "Microsoft Azure",
        "EF Core + SQL",
        "JavaScript (ES6+)"
    ],
    "en": {
        "tag": "full-stack / azure .net 10 + sql",
        "title": "Sabor & Brasa — Full-Stack Restaurant POS (.NET 10 + Azure)",
        "summary": "Live full-stack restaurant POS backed by a C# (.NET 10) REST API + EF Core SQL database hosted on Microsoft Azure. Features server-verified 6% VA meals tax, tip gratuity, persisted order history, and Swagger docs.",
        "controls": "Pick a table · Add dishes · Charge & persist order in live Azure SQL · View Swagger docs",
        "actionLabel": "Open Live Full-Stack POS",
        "problem": "Restaurants need a reliable table-side POS where prices, taxes, tips, and kitchen orders are verified and stored securely on a cloud backend.",
        "solution": "Built a responsive JavaScript POS connected via CORS to a live C# .NET 10 Web API on Microsoft Azure with EF Core SQL persistence and server-side total validation.",
        "highlights": [
            "Live C# (.NET 10) REST API + EF Core SQLite database hosted on Microsoft Azure",
            "Server-side calculation of subtotal, 6% VA meals tax, tip (0–20%) & grand total",
            "Real-time Recent Cloud Orders ledger with persisted SQL receipts & void support"
        ],
        "codeSnippetTitle": "backend/OrlandoVivas.CloudApi/Endpoints/RestaurantEndpoints.cs — Server Billing",
        "codeSnippet": "var tax = Math.Round(subtotal * VaMealsTaxRate, 2);\nvar tipAmount = Math.Round(subtotal * req.TipRate, 2);\nvar total = Math.Round(subtotal + tax + tipAmount, 2);"
    },
    "es": {
        "tag": "full-stack / azure .net 10 + sql",
        "title": "Sabor & Brasa — Restaurante POS Full-Stack (.NET 10 + Azure)",
        "summary": "Sistema Full-Stack en vivo conectado a una API REST en C# (.NET 10) + base de datos SQL (EF Core) en Microsoft Azure: menú dinámico, cálculo de impuesto 6% y propinas verificado en servidor e historial real en SQL.",
        "controls": "Elige mesa · Agrega platillos · Cobra y guarda en SQL de Azure · Ver Swagger",
        "actionLabel": "Abrir POS Full-Stack",
        "problem": "Los restaurantes necesitan un punto de venta donde precios, impuestos, propinas y órdenes se validen y guarden en un backend real en la nube.",
        "solution": "Conecté el frontend POS a una API real en C# .NET 10 desplegada en Microsoft Azure con persistencia SQL (EF Core) y validación de totales en el servidor.",
        "highlights": [
            "API REST real en C# (.NET 10) + SQL (EF Core) desplegada en Microsoft Azure",
            "Cálculo en servidor de subtotal, impuesto 6%, propina (0–20%) y total final",
            "Historial en vivo de órdenes guardadas en SQL con recibos y anulación"
        ],
        "codeSnippetTitle": "backend/OrlandoVivas.CloudApi/Endpoints/RestaurantEndpoints.cs — Cobro en Servidor",
        "codeSnippet": "var tax = Math.Round(subtotal * VaMealsTaxRate, 2);\nvar tipAmount = Math.Round(subtotal * req.TipRate, 2);\nvar total = Math.Round(subtotal + tax + tipAmount, 2);"
    }
},
{
    "id": "clinic-dashboard",
    "folder": "javascript",
    "kind": "live",
    "image": "./assets/previews/clinic-dashboard.png",
    "liveUrl": "./projects/clinic-dashboard/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/clinic-dashboard",
    "stack": [
        "C# (.NET 10 API)",
        "Microsoft Azure",
        "EF Core + SQL",
        "JavaScript (ES6+)"
    ],
    "en": {
        "tag": "full-stack / azure .net 10 + sql",
        "title": "MedCare Clinic — Full-Stack Scheduling Dashboard (.NET 10 + Azure)",
        "summary": "Live full-stack healthcare operations dashboard backed by a C# (.NET 10) REST API + EF Core SQL database hosted on Microsoft Azure. Persists patient bookings, check-in workflow, co-pay payments, and deletes across devices.",
        "controls": "Filter by doctor · Check patients in · Collect co-pays · Book & persist in Azure SQL",
        "actionLabel": "Open Live Full-Stack Clinic",
        "problem": "Medical front desks need real-time, persistent visibility over doctor schedules, waiting patients, and collected co-pays synced across workstations.",
        "solution": "Engineered a reactive clinic frontend powered by a live C# .NET 10 Minimal API + EF Core SQL database on Microsoft Azure with full CRUD endpoints and Swagger UI.",
        "highlights": [
            "Live C# (.NET 10) REST API (GET, POST, PATCH, DELETE) deployed on Microsoft Azure",
            "Persisted SQL database syncing patient check-ins, co-pay status & new bookings across devices",
            "Live Azure API health badge with one-click Swagger / OpenAPI explorer"
        ],
        "codeSnippetTitle": "backend/OrlandoVivas.CloudApi/Endpoints/ClinicEndpoints.cs — Advance Status",
        "codeSnippet": "appt.Status = appt.Status switch {\n  \"Scheduled\" => \"CheckedIn\",\n  \"CheckedIn\" => \"Completed\",\n  _ => appt.Status\n};\nawait db.SaveChangesAsync();"
    },
    "es": {
        "tag": "full-stack / azure .net 10 + sql",
        "title": "MedCare Clinic — Clínica Full-Stack (.NET 10 + Azure SQL)",
        "summary": "Dashboard médico Full-Stack en vivo respaldado por una API REST en C# (.NET 10) + base de datos SQL (EF Core) en Microsoft Azure. Guarda citas, check-in y copagos entre celular y computadora.",
        "controls": "Filtra por doctor · Haz check-in · Cobra copagos · Agenda cita real en Azure SQL",
        "actionLabel": "Abrir Clínica Full-Stack",
        "problem": "Las clínicas necesitan controlar agenda por doctor, sala de espera y cobro de copagos guardados de forma persistente en la nube.",
        "solution": "Desarrollé el frontend conectado a una API real en C# .NET 10 + EF Core SQL en Microsoft Azure con endpoints CRUD completos y documentación Swagger.",
        "highlights": [
            "API REST real en C# (.NET 10) (GET, POST, PATCH, DELETE) en Microsoft Azure",
            "Persistencia real en SQL sincronizada entre tu celular y tu computadora",
            "Indicador en vivo de conexión a Azure con acceso directo a Swagger / OpenAPI"
        ],
        "codeSnippetTitle": "backend/OrlandoVivas.CloudApi/Endpoints/ClinicEndpoints.cs — Avanzar Estado",
        "codeSnippet": "appt.Status = appt.Status switch {\n  \"Scheduled\" => \"CheckedIn\",\n  \"CheckedIn\" => \"Completed\",\n  _ => appt.Status\n};\nawait db.SaveChangesAsync();"
    }
},
{
    "id": "cinema-app",
    "folder": "javascript",
    "kind": "live",
    "image": "./assets/previews/cinema-app.png",
    "liveUrl": "./projects/cinema-app/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/cinema-app",
    "stack": [
        "JavaScript (ES6+)",
        "Interactive Seat Map",
        "Box Office POS",
        "HTML5 / CSS3"
    ],
    "en": {
        "tag": "business / cinema booking",
        "title": "CineMax — Movie Explorer & IMAX Seat Booking",
        "summary": "Evolution of my Movie Search app into a full cinema box-office platform: searchable catalog, showtimes, interactive 32-seat IMAX map with live occupancy locking, popcorn combos, and instant ticket payment.",
        "controls": "Pick a movie & showtime · Click open seats · Add popcorn combo · Confirm & Pay",
        "actionLabel": "Open Cinema App",
        "problem": "Upgrading a static movie list into a real ticket-booking flow with seat collision prevention and concessions checkout.",
        "solution": "Built a Set-backed seat selection grid that locks purchased seats immediately and computes itemized tickets, snacks, and 6% sales tax.",
        "highlights": [
            "Searchable movie showcase with ratings, genres, and showtime selector",
            "Interactive 32-seat IMAX map preventing double-booking of occupied seats",
            "Popcorn/soda combo cart + instant booking confirmation code"
        ],
        "codeSnippetTitle": "projects/cinema-app/index.html — Seat Toggle & Lock",
        "codeSnippet": "pickedSeats.has(seatId) ? pickedSeats.delete(seatId) : pickedSeats.add(seatId);\nactiveMovie.taken.push(...pickedSeats);"
    },
    "es": {
        "tag": "negocios / cine y boletos",
        "title": "CineMax — Cartelera de Cine y Reserva de Asientos",
        "summary": "Evolución de mi app de películas a una taquilla completa: buscador de cartelera, horarios, mapa interactivo de 32 asientos IMAX con bloqueo en vivo, combos de palomitas y pago instantáneo.",
        "controls": "Elige película y horario · Selecciona asientos · Agrega combo · Paga boletos",
        "actionLabel": "Abrir Taquilla",
        "problem": "Transformar un buscador de películas en un sistema completo de venta de boletos sin doble venta de asientos.",
        "solution": "Implementé un mapa de asientos interactivo que bloquea lugares vendidos al instante y calcula boletos, snacks e impuesto.",
        "highlights": [
            "Cartelera buscable con calificación, género y horarios por función",
            "Mapa interactivo de 32 asientos (Libre / Seleccionado / Ocupado)",
            "Combos de dulcería y generación de código de confirmación de compra"
        ],
        "codeSnippetTitle": "projects/cinema-app/index.html — Bloqueo de Asientos",
        "codeSnippet": "pickedSeats.has(seatId) ? pickedSeats.delete(seatId) : pickedSeats.add(seatId);\nactiveMovie.taken.push(...pickedSeats);"
    }
},
{
    "id": "hotel-booking",
    "folder": "javascript",
    "kind": "live",
    "image": "./assets/previews/hotel-booking.png",
    "liveUrl": "./projects/hotel-booking/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/hotel-booking",
    "stack": [
        "JavaScript (ES6+)",
        "Hospitality UI",
        "Folio Billing",
        "CSS Grid"
    ],
    "en": {
        "tag": "business / hotel front desk",
        "title": "Grand Vista Hotel — Room Reservations & Front Desk",
        "summary": "Interactive hotel booking and front-desk console featuring 6 room tiers (Standard Queen to Skyline Penthouse), nights & breakfast folio calculator with 11% occupancy tax, and 1-click check-in / check-out.",
        "controls": "Select an available room · Enter guest name & nights · Confirm check-in or check out guests",
        "actionLabel": "Open Hotel Desk",
        "problem": "Managing real-time room availability, multi-night pricing, breakfast add-ons, and occupancy taxes cleanly at a hotel front desk.",
        "solution": "Built an interactive room availability grid synced with a live folio calculator and active guest check-out panel.",
        "highlights": [
            "6 distinct room tiers with live Available / Occupied status badges",
            "Real-time folio calculation: nightly rate, optional breakfast buffet & 11% occupancy tax",
            "One-click Check-In and Check-Out updating room availability instantly"
        ],
        "codeSnippetTitle": "projects/hotel-booking/index.html — Folio Calculation",
        "codeSnippet": "const sub = (room.rate + breakfastFee) * nights;\nconst totalFolio = sub * 1.11;"
    },
    "es": {
        "tag": "negocios / recepción de hotel",
        "title": "Grand Vista Hotel — Reservas y Recepción",
        "summary": "Sistema interactivo de recepción hotelera con 6 categorías de habitaciones, calculadora de noches + desayuno + 11% de impuesto hotelero, check-in inmediato y check-out en 1 clic.",
        "controls": "Elige habitación disponible · Ingresa huésped y noches · Confirma check-in o check-out",
        "actionLabel": "Abrir Hotel",
        "problem": "Controlar disponibilidad de habitaciones en tiempo real, tarifas por noche, extras y facturación de huéspedes.",
        "solution": "Construí una grilla interactiva de habitaciones sincronizada con cálculo de folio en vivo y panel de check-out.",
        "highlights": [
            "6 habitaciones (Standard, Deluxe, Suite, Penthouse) con estado en vivo",
            "Cálculo automático de noches, desayuno buffet y 11% de impuesto hotelero",
            "Check-in y check-out en 1 clic liberando habitaciones al instante"
        ],
        "codeSnippetTitle": "projects/hotel-booking/index.html — Cálculo de Folio",
        "codeSnippet": "const sub = (room.rate + breakfastFee) * nights;\nconst totalFolio = sub * 1.11;"
    }
},
{
    "id": "bakery-shop",
    "folder": "javascript",
    "kind": "live",
    "image": "./assets/previews/bakery-shop.png",
    "liveUrl": "./projects/bakery-shop/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/bakery-shop",
    "stack": [
        "JavaScript (ES6+)",
        "E-Commerce",
        "Custom Order Builder",
        "Live Inventory"
    ],
    "en": {
        "tag": "business / bakery storefront",
        "title": "La Espiga Bakery — Fresh Menu & Custom Cake Orders",
        "summary": "Artisan bakery storefront with live morning oven inventory (Conchas, Sourdough, Croissants, Quesadilla Salvadoreña), a custom celebration cake builder (size, flavor, inscription), and pickup checkout.",
        "controls": "Add fresh pastries (watch oven stock drop) · Build a custom cake · Checkout pickup order",
        "actionLabel": "Open Bakery Store",
        "problem": "Bakeries balance limited daily oven inventory alongside made-to-order custom celebration cakes.",
        "solution": "Built a dual-flow bakery storefront that decrements daily stock in real time (restoring stock if removed from cart) while supporting custom cake inscriptions.",
        "highlights": [
            "Live daily oven stock badges with automatic inventory deduction & restock on cancel",
            "Interactive Custom Cake Builder with 3 sizes, 4 flavors & personalized message",
            "Pickup checkout calculating 6% tax and generating unique bakery ticket numbers"
        ],
        "codeSnippetTitle": "projects/bakery-shop/index.html — Live Oven Stock",
        "codeSnippet": "if (item.stock <= 0) return;\nitem.stock--;\nbox.push({ name: item.name, price: item.price, refId: item.id });"
    },
    "es": {
        "tag": "negocios / panadería",
        "title": "La Espiga Bakery — Menú de Panadería y Pasteles Personalizados",
        "summary": "Tienda interactiva de panadería artesanal con stock diario de horno en vivo (conchas, masa madre, croissants, quesadilla salvadoreña), creador de pasteles personalizados y cobro para recoger.",
        "controls": "Agrega pan fresco (mira bajar el inventario) · Arma un pastel · Confirma pedido",
        "actionLabel": "Abrir Panadería",
        "problem": "Las panaderías deben controlar lotes diarios limitados y pedidos especiales de pasteles personalizados al mismo tiempo.",
        "solution": "Diseñé una tienda con inventario en vivo que descuenta piezas al agregarlas y las devuelve si se quitan del pedido, más un configurador de pasteles.",
        "highlights": [
            "Control de inventario del horno en vivo con alertas de pocas piezas",
            "Configurador de pasteles personalizados por tamaño, sabor y dedicatoria",
            "Checkout con impuesto 6% y ticket único de recolección"
        ],
        "codeSnippetTitle": "projects/bakery-shop/index.html — Control de Stock",
        "codeSnippet": "if (item.stock <= 0) return;\nitem.stock--;\nbox.push({ name: item.name, price: item.price, refId: item.id });"
    }
},
{
    "id": "gym-manager",
    "folder": "javascript",
    "kind": "live",
    "image": "./assets/previews/gym-manager.png",
    "liveUrl": "./projects/gym-manager/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/gym-manager",
    "stack": [
        "JavaScript (ES6+)",
        "SaaS Dashboard",
        "Memberships & MRR",
        "Class Booking"
    ],
    "en": {
        "tag": "business / gym management",
        "title": "IronPeak Gym — Member Check-In & Group Class Portal",
        "summary": "Fitness club front-desk portal tracking active members, real-time Monthly Recurring Revenue (MRR), 1-click check-ins, new Basic/Pro/VIP member enrollment, and capacity-capped group class booking.",
        "controls": "Check members in · Enroll a new member · Book HIIT / Boxing / Spin / Yoga spots",
        "actionLabel": "Open Gym Portal",
        "problem": "Gyms need fast front-desk check-in tracking, recurring membership billing visibility, and live class capacity enforcement.",
        "solution": "Created a dark-mode athletic management console syncing member rosters, MRR metrics, check-in counts, and class spot limits in real time.",
        "highlights": [
            "Live KPI bar: Active Members, Checked-In Today, Booked Class Spots & MRR",
            "Instant member enrollment across Basic ($35), Pro ($59), and VIP ($89) tiers",
            "Group class booking enforcing maximum capacity per session"
        ],
        "codeSnippetTitle": "projects/gym-manager/index.html — Live MRR Metric",
        "codeSnippet": "const mrr = members.reduce((sum, m) => sum + m.fee, 0);"
    },
    "es": {
        "tag": "negocios / gimnasio",
        "title": "IronPeak Gym — Portal de Membresías, Check-In y Clases",
        "summary": "Sistema de recepción para gimnasio con control de socios activos, ingresos mensuales recurrentes (MRR), check-in en 1 clic, inscripción en planes Basic/Pro/VIP y reserva de clases grupales con cupo.",
        "controls": "Registra check-ins · Inscribe un socio · Reserva lugares en HIIT / Boxeo / Spin / Yoga",
        "actionLabel": "Abrir Portal Gym",
        "problem": "Los gimnasios requieren control ágil de entradas, suscripciones mensuales y cupos máximos en clases grupales.",
        "solution": "Creé un panel deportivo en vivo que sincroniza ingresos mensuales (MRR), asistencias e inscripciones al instante.",
        "highlights": [
            "KPIs en vivo: Socios Activos, Entradas Hoy, Cupos Reservados y MRR mensual",
            "Alta instantánea de socios en planes Basic ($35), Pro ($59) y VIP ($89)",
            "Reserva de clases grupales respetando capacidad máxima por clase"
        ],
        "codeSnippetTitle": "projects/gym-manager/index.html — Cálculo MRR",
        "codeSnippet": "const mrr = members.reduce((sum, m) => sum + m.fee, 0);"
    }
},
{
    "id": "weather-app",
    "folder": "javascript",
    "kind": "live",
    "image": "./assets/previews/weather-app.png",
    "liveUrl": "./projects/weather-app/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/weather-app",
    "stack": [
        "JavaScript (ES6+)",
        "REST Fetch API",
        "Async / Await",
        "Responsive UI"
    ],
    "en": {
        "tag": "javascript / live api",
        "title": "Weather Pulse — Live Forecast Web App",
        "summary": "Upgraded from my Weather Report project — searches any city worldwide via live Geocoding & Open-Meteo REST APIs, displaying current conditions, humidity, wind, pressure, °C/°F toggle, and 5-day forecast.",
        "controls": "Type any city or tap quick city chips · Toggle °C / °F live",
        "actionLabel": "Open Weather App",
        "problem": "Fetching live weather data asynchronously with clean error handling and instant unit conversion.",
        "solution": "Refactored my original weather app using async/await Fetch calls to Open-Meteo with quick city presets, 5-day cards, and offline cached fallback.",
        "highlights": [
            "Live Geocoding + 5-Day Forecast REST API integration with async/await",
            "Instant Celsius / Fahrenheit toggle and quick city chips (Springfield, DC, Tokyo, San Salvador)",
            "Graceful offline fallback ensuring zero broken states or console errors"
        ],
        "codeSnippetTitle": "projects/weather-app/index.html — Async API Fetch",
        "codeSnippet": "const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);\nconst wRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m`);"
    },
    "es": {
        "tag": "javascript / api en vivo",
        "title": "Weather Pulse — Pronóstico del Clima en Vivo",
        "summary": "Versión mejorada de mi proyecto Weather Report: busca cualquier ciudad del mundo por API REST en vivo mostrando temperatura, sensación térmica, humedad, viento, presión, cambio °C/°F y pronóstico a 5 días.",
        "controls": "Busca cualquier ciudad o toca los chips rápidos · Cambia entre °C y °F",
        "actionLabel": "Abrir App Clima",
        "problem": "Consumir APIs de clima de forma asíncrona con interfaz moderna, conversión de unidades y respaldo sin fallos.",
        "solution": "Mejoré mi proyecto original con llamadas async/await a Open-Meteo, tarjetas de 5 días y respaldo en caché si no hay red.",
        "highlights": [
            "Integración REST en vivo de geocodificación y pronóstico a 5 días",
            "Cambio instantáneo entre °C y °F + accesos rápidos de ciudades",
            "Manejo limpio de errores con respaldo local garantizando cero caídas"
        ],
        "codeSnippetTitle": "projects/weather-app/index.html — Consulta Async API",
        "codeSnippet": "const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);\nconst wRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m`);"
    }
},
{
    "id": "wdd231-chamber",
    "folder": "html-css",
    "kind": "live",
    "image": "./assets/previews/wdd231-chamber.png",
    "liveUrl": "./projects/wdd231-chamber/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/wdd231-chamber",
    "stack": [
        "HTML5",
        "CSS3 Grid/Flex",
        "JavaScript",
        "BYU-Pathway WDD 231"
    ],
    "en": {
        "tag": "university / wdd 231",
        "title": "Chamber of Commerce — BYU-Pathway WDD 231",
        "summary": "Multi-page civic portal built for BYU-Pathway Worldwide WDD 231 featuring Home, Business Directory (grid/list toggle), Discover page, Membership Join form, dynamic member spotlights, and weather widget.",
        "controls": "Navigate across Home, Directory, Discover & Join pages",
        "actionLabel": "Open Live Portal",
        "problem": "Building an accessible, multi-page community business website following web standards, semantic HTML, and responsive layouts.",
        "solution": "Structured 5 coordinated HTML pages with modular JavaScript scripts for JSON member loading, visit tracking, spotlights, and form confirmation.",
        "highlights": [
            "Authentic BYU-Pathway Worldwide WDD 231 multi-page web project",
            "Dynamic JSON business directory, member spotlights & LocalStorage visit tracker",
            "Accessible navigation, semantic landmarks, and responsive CSS Grid layouts"
        ],
        "codeSnippetTitle": "projects/wdd231-chamber/ — Project Structure",
        "codeSnippet": "wdd231-chamber/\n├── index.html       # Hero, events, weather & business spotlights\n├── directory.html   # Grid/list member directory loaded from JSON\n├── discover.html    # Local highlights + visit counter\n└── join.html        # Membership tiers & validated application form"
    },
    "es": {
        "tag": "universidad / wdd 231",
        "title": "Cámara de Comercio — Proyecto BYU-Pathway WDD 231",
        "summary": "Portal multipágina creado en mi curso WDD 231 de BYU-Pathway Worldwide: Inicio, Directorio de Negocios (vista grilla/lista), Descubre, Formulario de Membresía y módulos dinámicos en JavaScript.",
        "controls": "Navega por Inicio, Directorio, Descubre y Registro de Membresía",
        "actionLabel": "Abrir Portal",
        "problem": "Construir un sitio comunitario multipágina accesible con HTML semántico, CSS adaptable y módulos JavaScript reales.",
        "solution": "Organicé 5 páginas coordinadas con carga dinámica de negocios, contador de visitas y confirmación de formulario.",
        "highlights": [
            "Proyecto universitario real del curso WDD 231 en BYU-Pathway Worldwide",
            "Directorio dinámico desde JSON, negocios destacados y contador de visitas",
            "HTML semántico accesible y diseño responsivo con CSS Grid y Flexbox"
        ],
        "codeSnippetTitle": "projects/wdd231-chamber/ — Estructura",
        "codeSnippet": "wdd231-chamber/\n├── index.html       # Portada, eventos, clima y destacados\n├── directory.html   # Directorio dinámico en grilla/lista\n├── discover.html    # Lugares y contador de visitas\n└── join.html        # Formulario de membresía y confirmación"
    }
},
{
    "id": "wdd231-trails",
    "folder": "html-css",
    "kind": "live",
    "image": "./assets/previews/wdd231-trails.png",
    "liveUrl": "./projects/wdd231-trails/index.html",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/tree/main/projects/wdd231-trails",
    "stack": [
        "HTML5",
        "CSS3",
        "JavaScript Modules",
        "BYU-Pathway WDD 231"
    ],
    "en": {
        "tag": "university / wdd 231 final",
        "title": "Trail Explorer & Trip Planner — WDD 231 Final",
        "summary": "Final capstone web application from BYU-Pathway WDD 231 allowing hikers to browse outdoor trails, inspect route details, and save custom hiking itineraries via LocalStorage.",
        "controls": "Browse Trails · Filter routes · Plan and save a custom hike itinerary",
        "actionLabel": "Open Trail Planner",
        "problem": "Delivering an end-to-end multi-page web app with client-side filtering, interactive modals, and persistent trip planning.",
        "solution": "Built 4 responsive pages (Home, Trails, Planner, Saved Trips) powered by modular ES scripts and LocalStorage persistence.",
        "highlights": [
            "BYU-Pathway Worldwide WDD 231 Final Capstone Website",
            "Interactive trail catalog with difficulty/distance filtering",
            "Custom Trip Planner persisting user-saved itineraries in the browser"
        ],
        "codeSnippetTitle": "projects/wdd231-trails/ — Capstone Pages",
        "codeSnippet": "wdd231-trails/\n├── index.html     # Featured outdoor routes & landing\n├── trails.html    # Filterable trail directory\n├── planner.html   # Interactive trip planning form\n└── planned.html   # Saved itinerary summary"
    },
    "es": {
        "tag": "universidad / proyecto final wdd 231",
        "title": "Trail Explorer & Planificador — Final WDD 231",
        "summary": "Proyecto final de mi curso WDD 231 en BYU-Pathway Worldwide: catálogo interactivo de senderos al aire libre, filtros de ruta y planificador de excursiones con guardado en LocalStorage.",
        "controls": "Explora senderos · Filtra rutas · Crea y guarda tu plan de viaje",
        "actionLabel": "Abrir Planificador",
        "problem": "Entregar una aplicación web multipágina completa con filtros dinámicos y persistencia de planes en el navegador.",
        "solution": "Desarrollé 4 páginas responsivas (Inicio, Senderos, Planificador y Planes Guardados) con scripts modulares y LocalStorage.",
        "highlights": [
            "Proyecto final universitario real de WDD 231 en BYU-Pathway Worldwide",
            "Catálogo interactivo de senderos con filtros por dificultad y distancia",
            "Planificador de excursiones con guardado persistente en el navegador"
        ],
        "codeSnippetTitle": "projects/wdd231-trails/ — Páginas del Proyecto",
        "codeSnippet": "wdd231-trails/\n├── index.html     # Portada y rutas destacadas\n├── trails.html    # Catálogo filtrable de senderos\n├── planner.html   # Formulario planificador\n└── planned.html   # Resumen de rutas guardadas"
    }
},
{
    "id": "py-chemistry",
    "folder": "python",
    "kind": "code",
    "image": "./assets/previews/py-chemistry.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/python/chemistry.py",
    "stack": [
        "Python 3",
        "Dictionaries",
        "Formula Parser",
        "BYU-Pathway CSE111"
    ],
    "en": {
        "tag": "university / cse111 python",
        "title": "Chemistry Molar Mass Calculator (CSE111)",
        "summary": "BYU-Pathway CSE111 Python project embedding the full periodic table dictionary and chemical formula parser (`formula.py`) to compute exact molar mass (g/mol) and sample mole counts.",
        "actionLabel": "View Python Source",
        "problem": "Parsing arbitrary chemical formulas (e.g. C6H12O6, H2SO4) and looking up atomic masses accurately via Python data structures.",
        "solution": "Structured a 94-element periodic table dictionary paired with `parse_formula()` and `compute_molar_mass()` for instant stoichiometric calculations.",
        "highlights": [
            "Authentic BYU-Pathway Worldwide CSE111 university coursework",
            "Full periodic table dictionary mapping symbols to names and atomic masses",
            "Clean separation of parsing (`formula.py`) and calculation (`chemistry.py`)"
        ],
        "codeSnippetTitle": "projects/python/chemistry.py",
        "codeSnippet": "def compute_molar_mass(symbol_quantity_list, periodic_table_dict):\n    total_mass = 0.0\n    for symbol, quantity in symbol_quantity_list:\n        _, atomic_mass = periodic_table_dict[symbol]\n        total_mass += atomic_mass * quantity\n    return total_mass"
    },
    "es": {
        "tag": "universidad / cse111 python",
        "title": "Calculadora de Masa Molar Química (CSE111)",
        "summary": "Proyecto universitario de BYU-Pathway (CSE111) en Python con tabla periódica completa en diccionario y analizador de fórmulas (`formula.py`) para calcular masa molar y moles exactos.",
        "actionLabel": "Ver Código Python",
        "problem": "Analizar fórmulas químicas complejas (ej. C6H12O6, H2SO4) y calcular su masa molar exacta usando estructuras de datos en Python.",
        "solution": "Combiné un diccionario de 94 elementos con `parse_formula()` y `compute_molar_mass()` para cálculos estequiométricos precisos.",
        "highlights": [
            "Proyecto universitario real del curso CSE111 en BYU-Pathway Worldwide",
            "Diccionario completo de tabla periódica con nombres y masas atómicas",
            "Arquitectura modular separando `formula.py` y `chemistry.py`"
        ],
        "codeSnippetTitle": "projects/python/chemistry.py",
        "codeSnippet": "def compute_molar_mass(symbol_quantity_list, periodic_table_dict):\n    total_mass = 0.0\n    for symbol, quantity in symbol_quantity_list:\n        _, atomic_mass = periodic_table_dict[symbol]\n        total_mass += atomic_mass * quantity\n    return total_mass"
    }
},
{
    "id": "py-waterflow",
    "folder": "python",
    "kind": "code",
    "image": "./assets/previews/py-waterflow.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/python/water_flow.py",
    "stack": [
        "Python 3",
        "pytest Unit Tests",
        "Physics Formulas",
        "BYU-Pathway CSE111"
    ],
    "en": {
        "tag": "university / cse111 python",
        "title": "Hydraulic Water Flow & pytest Suite (CSE111)",
        "summary": "BYU-Pathway CSE111 engineering module computing municipal water column height, elevation pressure gain, pipe friction loss, fittings loss, and Reynolds number — backed by automated `pytest` assertions.",
        "actionLabel": "View Python Source",
        "problem": "Modeling multi-stage hydraulic pressure drops across municipal pipes and verifying floating-point accuracy with automated unit tests.",
        "solution": "Decomposed physics equations into pure testable Python functions and validated every edge case inside `test_water_flow.py`.",
        "highlights": [
            "Authentic BYU-Pathway Worldwide CSE111 engineering & testing project",
            "Models pipe friction, Reynolds number, fitting bends, and diameter reduction losses",
            "Paired with automated `pytest` verification suite (`test_water_flow.py`)"
        ],
        "codeSnippetTitle": "projects/python/water_flow.py",
        "codeSnippet": "def pressure_loss_from_pipe(pipe_diameter, pipe_length, friction_factor, fluid_velocity):\n    WATER_DENSITY = 998.2\n    return (-friction_factor * pipe_length * WATER_DENSITY * (fluid_velocity ** 2)) / (2000 * pipe_diameter)"
    },
    "es": {
        "tag": "universidad / cse111 python",
        "title": "Flujo Hidráulico y Pruebas pytest (CSE111)",
        "summary": "Módulo de ingeniería de mi curso CSE111 en BYU-Pathway que calcula presión hidráulica, fricción en tuberías, número de Reynolds y pérdidas por codos — validado con pruebas unitarias en `pytest`.",
        "actionLabel": "Ver Código Python",
        "problem": "Modelar caídas de presión hidráulica en tuberías y garantizar exactitud numérica mediante pruebas automatizadas.",
        "solution": "Separé las fórmulas físicas en funciones puras y las validé con una suite completa en `test_water_flow.py`.",
        "highlights": [
            "Proyecto real de ingeniería y testing de CSE111 en BYU-Pathway Worldwide",
            "Calcula fricción, número de Reynolds, codos y reducción de diámetros",
            "Respaldado por pruebas unitarias en `test_water_flow.py`"
        ],
        "codeSnippetTitle": "projects/python/water_flow.py",
        "codeSnippet": "def pressure_loss_from_pipe(pipe_diameter, pipe_length, friction_factor, fluid_velocity):\n    WATER_DENSITY = 998.2\n    return (-friction_factor * pipe_length * WATER_DENSITY * (fluid_velocity ** 2)) / (2000 * pipe_diameter)"
    }
},
{
    "id": "py-bakery",
    "folder": "python",
    "kind": "code",
    "image": "./assets/previews/py-bakery.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/python/bakery_production.py",
    "stack": [
        "Python 3",
        "Dataclasses",
        "Cost & Margin Engine",
        "Business Automation"
    ],
    "en": {
        "tag": "python / bakery ops",
        "title": "Bakery Batch Ingredient & Profit Engine",
        "summary": "Python 3 dataclass-driven bakery planning engine computing morning raw ingredient weights (flour, butter, sugar, eggs), batch production cost, projected retail revenue, and gross profit margin.",
        "actionLabel": "View Python Source",
        "problem": "Helping small bakeries translate daily bake counts into exact kilogram ingredient orders and accurate profit margins.",
        "solution": "Modeled immutable `BakeryRecipe` dataclasses and a validated `plan_daily_batch()` aggregator outputting cost, revenue, and margin %.",
        "highlights": [
            "Frozen `@dataclass` recipe definitions with negative-quantity validation",
            "Aggregates exact kg totals for flour, butter, sugar, and eggs across items",
            "Verified with automated assertions (122 units -> $626.00 rev / 73.5% margin)"
        ],
        "codeSnippetTitle": "projects/python/bakery_production.py",
        "codeSnippet": "totals['flour_kg'] += (recipe.flour_g * qty) / 1000.0\ntotals['profit'] = round(totals['revenue'] - totals['cost'], 2)\ntotals['margin_pct'] = round((totals['profit'] / totals['revenue']) * 100, 1)"
    },
    "es": {
        "tag": "python / operación panadería",
        "title": "Motor de Costos e Ingredientes de Panadería",
        "summary": "Motor en Python 3 con `dataclasses` que calcula kilos exactos de harina, mantequilla, azúcar y huevos para la horneada diaria, costo de producción, ingresos y margen de ganancia.",
        "actionLabel": "Ver Código Python",
        "problem": "Convertir el plan diario de horneado en compras exactas de materia prima y proyecciones claras de rentabilidad.",
        "solution": "Modelé recetas inmutables con `@dataclass(frozen=True)` y la función `plan_daily_batch()` verificada con aserciones.",
        "highlights": [
            "Recetas inmutables con `@dataclass` y validación contra cantidades negativas",
            "Calcula kilos totales de harina, mantequilla, azúcar y huevos por lote",
            "Probado y verificado en Python 3 (122 piezas -> $626.00 / 73.5% margen)"
        ],
        "codeSnippetTitle": "projects/python/bakery_production.py",
        "codeSnippet": "totals['flour_kg'] += (recipe.flour_g * qty) / 1000.0\ntotals['profit'] = round(totals['revenue'] - totals['cost'], 2)\ntotals['margin_pct'] = round((totals['profit'] / totals['revenue']) * 100, 1)"
    }
},
{
    "id": "csharp-clinic",
    "folder": "csharp",
    "kind": "code",
    "image": "./assets/previews/csharp-clinic.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/csharp/ClinicAppointmentEngine.cs",
    "stack": [
        "C#",
        ".NET 10",
        "LINQ",
        "Scheduling & Payments"
    ],
    "en": {
        "tag": "csharp / clinic scheduling",
        "title": "ClinicAppointmentEngine — Scheduler & Co-Pays",
        "summary": "Compiled .NET 10 clinic scheduling service enforcing zero doctor double-bookings via LINQ conflict checks, tracking patient visit statuses, and tallying collected co-pay payments.",
        "actionLabel": "View C# Source",
        "problem": "Preventing overlapping doctor appointments while keeping appointment status and co-pay collection strongly typed.",
        "solution": "Built `ClinicAppointmentEngine` with `AppointmentStatus` enum, LINQ conflict detection before booking, and decimal co-pay totals.",
        "highlights": [
            "Throws `InvalidOperationException` on overlapping doctor time slots",
            "Tracks Scheduled, CheckedIn, Completed & Cancelled patient workflows",
            "Compiled with 0 warnings in .NET 10 (`CSharpLab.csproj`)"
        ],
        "codeSnippetTitle": "projects/csharp/ClinicAppointmentEngine.cs",
        "codeSnippet": "bool conflict = _schedule.Any(a =>\n    a.Status != AppointmentStatus.Cancelled &&\n    a.DoctorName.Equals(doctor, StringComparison.OrdinalIgnoreCase) &&\n    a.Slot == slot);\nif (conflict) throw new InvalidOperationException(\"Doctor slot unavailable.\");"
    },
    "es": {
        "tag": "csharp / agenda clínica",
        "title": "ClinicAppointmentEngine — Citas Médicas y Copagos",
        "summary": "Servicio compilado en .NET 10 que evita empalmes de horario por doctor usando LINQ, gestiona estados del paciente (Check-In / Completada) y totaliza copagos cobrados.",
        "actionLabel": "Ver Código C#",
        "problem": "Evitar citas duplicadas para un mismo médico mientras se controla el cobro de copagos de forma tipada y segura.",
        "solution": "Implementé `ClinicAppointmentEngine` con enum de estados, detección de conflictos con LINQ y suma decimal de copagos.",
        "highlights": [
            "Bloquea automáticamente horarios empalmados por doctor",
            "Controla flujo completo: Scheduled, CheckedIn, Completed y Cancelled",
            "Compilado con 0 errores y 0 advertencias en .NET 10"
        ],
        "codeSnippetTitle": "projects/csharp/ClinicAppointmentEngine.cs",
        "codeSnippet": "bool conflict = _schedule.Any(a =>\n    a.Status != AppointmentStatus.Cancelled &&\n    a.DoctorName.Equals(doctor, StringComparison.OrdinalIgnoreCase) &&\n    a.Slot == slot);\nif (conflict) throw new InvalidOperationException(\"Doctor slot unavailable.\");"
    }
},
{
    "id": "csharp-restaurant",
    "folder": "csharp",
    "kind": "code",
    "image": "./assets/previews/csharp-restaurant.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/csharp/RestaurantPaymentPos.cs",
    "stack": [
        "C#",
        ".NET 10",
        "Records",
        "Payment POS"
    ],
    "en": {
        "tag": "csharp / restaurant pos",
        "title": "RestaurantPaymentPos — Table Billing Engine",
        "summary": "Compiled .NET 10 restaurant billing module using immutable `OrderLine` and `PaymentReceipt` records to calculate subtotals, 6% VA meals tax, tip gratuity, and unique payment authorization codes.",
        "actionLabel": "View C# Source",
        "problem": "Ensuring exact penny-accurate tax, tip, and check totals for multi-item restaurant table payments.",
        "solution": "Used C# `decimal` math, `Math.Round`, and immutable `PaymentReceipt` records capturing method, reference code, and itemized totals.",
        "highlights": [
            "Immutable C# `OrderLine` and `PaymentReceipt` records",
            "Decimal-accurate subtotal, 6% VA meals tax, and selectable tip math",
            "Generates timestamped POS transaction reference codes per table"
        ],
        "codeSnippetTitle": "projects/csharp/RestaurantPaymentPos.cs",
        "codeSnippet": "decimal sub = _lines.Sum(l => l.UnitPrice * l.Quantity);\ndecimal tax = Math.Round(sub * MealsTaxRate, 2);\ndecimal tip = Math.Round(sub * tipRate, 2);\nreturn new PaymentReceipt(code, TableNumber, sub, tax, tip, sub + tax + tip, method);"
    },
    "es": {
        "tag": "csharp / restaurante pos",
        "title": "RestaurantPaymentPos — Motor de Cobro en C#",
        "summary": "Módulo de facturación en .NET 10 con records `OrderLine` y `PaymentReceipt` para calcular subtotales por mesa, impuesto 6%, propina y códigos únicos de aprobación de pago.",
        "actionLabel": "Ver Código C#",
        "problem": "Garantizar precisión exacta al centavo en cuentas de restaurante con impuestos, propinas y métodos de pago.",
        "solution": "Usé aritmética `decimal`, `Math.Round` y records inmutables `PaymentReceipt` verificados en .NET 10.",
        "highlights": [
            "Records inmutables `OrderLine` y `PaymentReceipt` en C#",
            "Precisión exacta en subtotal, 6% impuesto y propina",
            "Genera código único de referencia por mesa y método de pago"
        ],
        "codeSnippetTitle": "projects/csharp/RestaurantPaymentPos.cs",
        "codeSnippet": "decimal sub = _lines.Sum(l => l.UnitPrice * l.Quantity);\ndecimal tax = Math.Round(sub * MealsTaxRate, 2);\ndecimal tip = Math.Round(sub * tipRate, 2);\nreturn new PaymentReceipt(code, TableNumber, sub, tax, tip, sub + tax + tip, method);"
    }
},
{
    "id": "csharp-hotel",
    "folder": "csharp",
    "kind": "code",
    "image": "./assets/previews/csharp-hotel.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/csharp/HotelReservationManager.cs",
    "stack": [
        "C#",
        ".NET 10",
        "DateOnly",
        "Overlap Detection"
    ],
    "en": {
        "tag": "csharp / hotel reservations",
        "title": "HotelReservationManager — Room Folio Engine",
        "summary": "Compiled .NET 10 hospitality booking engine implementing `DateOnly` date-range overlap checks to prevent double-booked hotel rooms and computing nightly rates plus 11% occupancy tax.",
        "actionLabel": "View C# Source",
        "problem": "Accurately detecting overlapping check-in/check-out date windows without timezone bugs.",
        "solution": "Used modern .NET `DateOnly` interval comparison (`checkIn < b.CheckOut && checkOut > b.CheckIn`) with exact `DayNumber` night counts.",
        "highlights": [
            "Zero timezone bugs via modern .NET `DateOnly` interval math",
            "Guards against invalid stay lengths and overlapping room reservations",
            "Calculates nightly folio totals with 11% hotel occupancy tax"
        ],
        "codeSnippetTitle": "projects/csharp/HotelReservationManager.cs",
        "codeSnippet": "public bool IsRoomAvailable(int roomNumber, DateOnly checkIn, DateOnly checkOut) =>\n    !_bookings.Any(b => b.RoomNumber == roomNumber && checkIn < b.CheckOut && checkOut > b.CheckIn);"
    },
    "es": {
        "tag": "csharp / reservas de hotel",
        "title": "HotelReservationManager — Motor de Reservas",
        "summary": "Motor hotelero compilado en .NET 10 que valida traslapes de fechas con `DateOnly` para evitar reservas duplicadas y calcula noches + 11% de impuesto hotelero.",
        "actionLabel": "Ver Código C#",
        "problem": "Detectar con exactitud empalmes de fechas de check-in/check-out sin errores de zona horaria.",
        "solution": "Usé intervalos `DateOnly` modernos y cálculo de noches por `DayNumber` con validación de disponibilidad.",
        "highlights": [
            "Cero errores de zona horaria usando `DateOnly` de .NET 10",
            "Bloquea reservaciones traslapadas para una misma habitación",
            "Calcula tarifa total de estadía con 11% de impuesto hotelero"
        ],
        "codeSnippetTitle": "projects/csharp/HotelReservationManager.cs",
        "codeSnippet": "public bool IsRoomAvailable(int roomNumber, DateOnly checkIn, DateOnly checkOut) =>\n    !_bookings.Any(b => b.RoomNumber == roomNumber && checkIn < b.CheckOut && checkOut > b.CheckIn);"
    }
},
{
    "id": "csharp-gym",
    "folder": "csharp",
    "kind": "code",
    "image": "./assets/previews/csharp-gym.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/csharp/GymMembershipBilling.cs",
    "stack": [
        "C#",
        ".NET 10",
        "Enums & LINQ",
        "Recurring Billing"
    ],
    "en": {
        "tag": "csharp / gym billing",
        "title": "GymMembershipBilling — Plans & Overdue Alerts",
        "summary": "Compiled .NET 10 fitness club membership manager modeling Basic ($35), Pro ($59), and VIP ($89) billing tiers, member check-in counters, MRR rollups, and overdue account detection.",
        "actionLabel": "View C# Source",
        "problem": "Tracking recurring membership fees, attendance counts, and past-due member accounts cleanly in C#.",
        "solution": "Encoded tier pricing directly in `MembershipTier` enum, encapsulated check-in mutations, and queried overdue members via LINQ.",
        "highlights": [
            "Enum-driven tier fees (`Basic = 35`, `Pro = 59`, `Vip = 89`)",
            "LINQ Monthly Recurring Revenue (`MonthlyRecurringRevenue()`) & overdue queries",
            "Compiled and verified cleanly inside `CSharpLab.csproj`"
        ],
        "codeSnippetTitle": "projects/csharp/GymMembershipBilling.cs",
        "codeSnippet": "public enum MembershipTier { Basic = 35, Pro = 59, Vip = 89 }\npublic decimal MonthlyRecurringRevenue() => _members.Sum(m => m.MonthlyFee);\npublic IEnumerable<GymMember> GetOverdueAccounts() => _members.Where(m => !m.BalancePaid);"
    },
    "es": {
        "tag": "csharp / gimnasio y pagos",
        "title": "GymMembershipBilling — Planes y Cobranza",
        "summary": "Gestor de membresías de gimnasio compilado en .NET 10 con planes Basic ($35), Pro ($59) y VIP ($89), contador de asistencias, cálculo de MRR y alertas de cuentas vencidas.",
        "actionLabel": "Ver Código C#",
        "problem": "Controlar cuotas recurrentes, asistencias y socios con saldo pendiente de forma limpia en C#.",
        "solution": "Modelé las tarifas en el enum `MembershipTier` y usé LINQ para calcular MRR y detectar cuentas atrasadas.",
        "highlights": [
            "Tarifas tipadas en enum (`Basic = 35`, `Pro = 59`, `Vip = 89`)",
            "Cálculo LINQ de ingresos mensuales recurrentes (MRR) y morosidad",
            "Compilado y probado en .NET 10 sin advertencias"
        ],
        "codeSnippetTitle": "projects/csharp/GymMembershipBilling.cs",
        "codeSnippet": "public enum MembershipTier { Basic = 35, Pro = 59, Vip = 89 }\npublic decimal MonthlyRecurringRevenue() => _members.Sum(m => m.MonthlyFee);\npublic IEnumerable<GymMember> GetOverdueAccounts() => _members.Where(m => !m.BalancePaid);"
    }
},
{
    "id": "csharp-priority-queue",
    "folder": "csharp",
    "kind": "code",
    "image": "./assets/previews/csharp-pq.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/csharp/PriorityQueueAlgorithm.cs",
    "stack": [
        "C#",
        ".NET 10",
        "Data Structures",
        "BYU-Pathway CSE 212"
    ],
    "en": {
        "tag": "university / cse 212 c#",
        "title": "PriorityQueueAlgorithm — BYU-Pathway CSE 212",
        "summary": "Data-structure implementation from BYU-Pathway CSE 212 Programming with Data Structures: enqueues prioritized items and dequeues the highest-priority task while resolving priority ties strictly FIFO.",
        "actionLabel": "View C# Source",
        "problem": "Implementing a deterministic priority queue that handles empty-queue errors and preserves FIFO order when multiple tasks share the top priority.",
        "solution": "Used strict greater-than (`>`) priority scan so earlier equal-priority entries dequeue first, verified with triage queue test cases.",
        "highlights": [
            "Authentic BYU-Pathway Worldwide CSE 212 Data Structures coursework",
            "Guarantees FIFO tie-breaking for equal high-priority items",
            "Throws `InvalidOperationException` on empty dequeue attempts"
        ],
        "codeSnippetTitle": "projects/csharp/PriorityQueueAlgorithm.cs",
        "codeSnippet": "int highIdx = 0;\nfor (int i = 1; i < _queue.Count; i++)\n    if (_queue[i].Priority > _queue[highIdx].Priority)\n        highIdx = i;\nstring value = _queue[highIdx].Value;\n_queue.RemoveAt(highIdx);\nreturn value;"
    },
    "es": {
        "tag": "universidad / cse 212 c#",
        "title": "PriorityQueueAlgorithm — Estructuras de Datos CSE 212",
        "summary": "Implementación de cola de prioridad de mi curso CSE 212 en BYU-Pathway: atiende siempre el elemento de mayor prioridad respetando orden FIFO en empates.",
        "actionLabel": "Ver Código C#",
        "problem": "Construir una cola de prioridad determinista que controle colas vacías y resuelva empates por orden de llegada (FIFO).",
        "solution": "Implementé búsqueda estricta (`>`) para conservar el primero en llegar ante igual prioridad, compilada y probada en .NET 10.",
        "highlights": [
            "Proyecto universitario real de CSE 212 (Data Structures) en BYU-Pathway",
            "Resolución exacta FIFO cuando dos tareas empatan en máxima prioridad",
            "Validación segura ante desencolado en cola vacía"
        ],
        "codeSnippetTitle": "projects/csharp/PriorityQueueAlgorithm.cs",
        "codeSnippet": "int highIdx = 0;\nfor (int i = 1; i < _queue.Count; i++)\n    if (_queue[i].Priority > _queue[highIdx].Priority)\n        highIdx = i;\nstring value = _queue[highIdx].Value;\n_queue.RemoveAt(highIdx);\nreturn value;"
    }
},
{
    "id": "mysql-restaurant",
    "folder": "mysql",
    "kind": "code",
    "image": "./assets/previews/mysql-restaurant.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/mysql/restaurant_pos_schema.sql",
    "stack": [
        "MySQL 8",
        "3NF Schema",
        "POS Payments",
        "JOIN & GROUP BY"
    ],
    "en": {
        "tag": "mysql / restaurant pos",
        "title": "Restaurant Menu, Orders & Payments Schema (3NF)",
        "summary": "Normalized MySQL 8 database powering restaurant dining tables, menu items, kitchen orders, line items, and card/cash payments — plus a top-selling dish & category gross sales JOIN report.",
        "actionLabel": "View SQL Schema",
        "problem": "Modeling multi-dish table checks, payment methods, taxes, and tips cleanly without redundant menu data.",
        "solution": "Designed 5 normalized tables with strict ENUM statuses, CHECK price/qty guards, ON DELETE CASCADE order items, and analytical sales JOINs.",
        "highlights": [
            "5 normalized tables: dining_tables, menu_items, orders, order_items & payments",
            "Enforces positive quantities, non-negative prices, and 1-to-1 paid order receipts",
            "Includes analytical JOIN reporting top-selling dishes by category"
        ],
        "codeSnippetTitle": "projects/mysql/restaurant_pos_schema.sql",
        "codeSnippet": "SELECT m.category, m.dish_name, SUM(oi.quantity) AS units_sold,\n       ROUND(SUM(oi.quantity * oi.unit_price), 2) AS gross_sales\nFROM order_items oi\nINNER JOIN menu_items m ON oi.item_id = m.item_id\nINNER JOIN orders o ON oi.order_id = o.order_id\nWHERE o.status = 'Paid'\nGROUP BY m.category, m.dish_name ORDER BY gross_sales DESC;"
    },
    "es": {
        "tag": "mysql / restaurante pos",
        "title": "Base de Datos MySQL para Restaurante y Pagos (3FN)",
        "summary": "Esquema normalizado en MySQL 8 para mesas, menú, órdenes de cocina, detalle y cobros por tarjeta/efectivo, con consulta JOIN de platillos más vendidos e ingresos.",
        "actionLabel": "Ver Esquema SQL",
        "problem": "Modelar órdenes por mesa, métodos de pago, impuestos y propinas con integridad referencial completa.",
        "solution": "Diseñé 5 tablas en 3FN con estados ENUM, validaciones CHECK, llaves foráneas y reporte analítico de ventas.",
        "highlights": [
            "5 tablas: dining_tables, menu_items, orders, order_items y payments",
            "Validaciones CHECK para precios y cantidades + integridad referencial",
            "Reporte JOIN de platillos más vendidos y ventas brutas por categoría"
        ],
        "codeSnippetTitle": "projects/mysql/restaurant_pos_schema.sql",
        "codeSnippet": "SELECT m.category, m.dish_name, SUM(oi.quantity) AS units_sold,\n       ROUND(SUM(oi.quantity * oi.unit_price), 2) AS gross_sales\nFROM order_items oi\nINNER JOIN menu_items m ON oi.item_id = m.item_id\nINNER JOIN orders o ON oi.order_id = o.order_id\nWHERE o.status = 'Paid'\nGROUP BY m.category, m.dish_name ORDER BY gross_sales DESC;"
    }
},
{
    "id": "mysql-clinic",
    "folder": "mysql",
    "kind": "code",
    "image": "./assets/previews/mysql-clinic.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/mysql/clinic_appointments_schema.sql",
    "stack": [
        "MySQL 8",
        "3NF Schema",
        "Unique Constraints",
        "Healthcare SQL"
    ],
    "en": {
        "tag": "mysql / medical clinic",
        "title": "Clinic Appointments & Co-Pays Schema (3NF)",
        "summary": "Relational MySQL 8 medical clinic schema managing doctors, patients, double-booking-proof appointments (`UNIQUE KEY uq_doctor_slot`), and co-pay billing with doctor revenue analytics.",
        "actionLabel": "View SQL Schema",
        "problem": "Preventing double-booked doctor time slots at the database constraint level while linking patient co-pay status.",
        "solution": "Added composite `UNIQUE KEY (doctor_id, scheduled_at)` on `appointments` paired with `copay_payments` and LEFT JOIN doctor rollup queries.",
        "highlights": [
            "4 normalized tables: doctors, patients, appointments & copay_payments",
            "Database-level prevention of overlapping doctor slots via composite UNIQUE KEY",
            "Analytical query rolling up visits & collected co-pays per specialist"
        ],
        "codeSnippetTitle": "projects/mysql/clinic_appointments_schema.sql",
        "codeSnippet": "CREATE TABLE appointments (\n  appointment_id INT AUTO_INCREMENT PRIMARY KEY,\n  patient_id INT NOT NULL, doctor_id INT NOT NULL,\n  scheduled_at DATETIME NOT NULL,\n  UNIQUE KEY uq_doctor_slot (doctor_id, scheduled_at)\n);"
    },
    "es": {
        "tag": "mysql / clínica médica",
        "title": "Base de Datos MySQL para Clínica y Citas (3FN)",
        "summary": "Esquema relacional MySQL 8 para doctores, pacientes, citas protegidas contra empalmes (`UNIQUE KEY`) y cobro de copagos con consultas de ingresos por especialista.",
        "actionLabel": "Ver Esquema SQL",
        "problem": "Evitar citas empalmadas por doctor directamente desde las restricciones de la base de datos.",
        "solution": "Definí llave única compuesta `(doctor_id, scheduled_at)` en `appointments` vinculada a `copay_payments` y reportes LEFT JOIN.",
        "highlights": [
            "4 tablas: doctors, patients, appointments y copay_payments",
            "Bloqueo automático de doble cita a nivel motor MySQL",
            "Consulta analítica de visitas y copagos cobrados por doctor"
        ],
        "codeSnippetTitle": "projects/mysql/clinic_appointments_schema.sql",
        "codeSnippet": "CREATE TABLE appointments (\n  appointment_id INT AUTO_INCREMENT PRIMARY KEY,\n  patient_id INT NOT NULL, doctor_id INT NOT NULL,\n  scheduled_at DATETIME NOT NULL,\n  UNIQUE KEY uq_doctor_slot (doctor_id, scheduled_at)\n);"
    }
},
{
    "id": "mysql-cinema",
    "folder": "mysql",
    "kind": "code",
    "image": "./assets/previews/mysql-cinema.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/mysql/cinema_booking_schema.sql",
    "stack": [
        "MySQL 8",
        "3NF Schema",
        "Seat Locking",
        "Box Office SQL"
    ],
    "en": {
        "tag": "mysql / cinema booking",
        "title": "Cinema Showtimes & Seat Booking Schema (3NF)",
        "summary": "MySQL 8 box-office database organizing movies, IMAX/Dolby auditoriums, showtimes, and seat reservations with a composite `UNIQUE KEY (showtime_id, seat_code)` preventing double-sold seats.",
        "actionLabel": "View SQL Schema",
        "problem": "Ensuring two customers can never purchase the same seat for the same screening while reporting box-office revenue.",
        "solution": "Enforced `UNIQUE KEY uq_showtime_seat (showtime_id, seat_code)` on `ticket_bookings` and built a box-office aggregation JOIN.",
        "highlights": [
            "4 normalized tables: movies, auditoriums, showtimes & ticket_bookings",
            "Database-enforced unique seat lock per showtime",
            "Box-office revenue and ticket count reporting query by movie"
        ],
        "codeSnippetTitle": "projects/mysql/cinema_booking_schema.sql",
        "codeSnippet": "UNIQUE KEY uq_showtime_seat (showtime_id, seat_code),\nFOREIGN KEY (showtime_id) REFERENCES showtimes(showtime_id) ON DELETE CASCADE"
    },
    "es": {
        "tag": "mysql / cine y taquilla",
        "title": "Base de Datos MySQL para Cine y Asientos (3FN)",
        "summary": "Esquema MySQL 8 para películas, salas IMAX/Dolby, horarios y reservas de boletos con restricción `UNIQUE KEY (showtime_id, seat_code)` que impide vender el mismo asiento dos veces.",
        "actionLabel": "Ver Esquema SQL",
        "problem": "Garantizar que ningún asiento se venda por duplicado en una función y reportar taquilla por película.",
        "solution": "Agregué llave única compuesta por función y asiento más consulta JOIN de ingresos en taquilla.",
        "highlights": [
            "4 tablas: movies, auditoriums, showtimes y ticket_bookings",
            "Bloqueo único de asiento por función a nivel de base de datos",
            "Consulta de ingresos y boletos vendidos por película"
        ],
        "codeSnippetTitle": "projects/mysql/cinema_booking_schema.sql",
        "codeSnippet": "UNIQUE KEY uq_showtime_seat (showtime_id, seat_code),\nFOREIGN KEY (showtime_id) REFERENCES showtimes(showtime_id) ON DELETE CASCADE"
    }
},
{
    "id": "mysql-hotel",
    "folder": "mysql",
    "kind": "code",
    "image": "./assets/previews/mysql-hotel.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/mysql/hotel_reservations_schema.sql",
    "stack": [
        "MySQL 8",
        "3NF Schema",
        "CHECK Dates",
        "DATEDIFF Analytics"
    ],
    "en": {
        "tag": "mysql / hotel reservations",
        "title": "Hotel Rooms & Guest Folios Schema (3NF)",
        "summary": "Hospitality MySQL 8 schema storing room tiers, physical rooms, guests, and reservations with `CHECK (check_out > check_in)` date integrity and `DATEDIFF` average-stay revenue analytics.",
        "actionLabel": "View SQL Schema",
        "problem": "Modeling room tiers, occupancy status, valid date windows, and multi-night hotel folios cleanly in SQL.",
        "solution": "Normalized `room_types`, `rooms`, `guests`, and `reservations` with strict date CHECK rules and tier-level revenue reporting.",
        "highlights": [
            "4 normalized tables: room_types, rooms, guests & reservations",
            "Enforces `CHECK (check_out > check_in)` and positive nightly rates",
            "Reporting query computing average stay nights (`DATEDIFF`) & revenue by tier"
        ],
        "codeSnippetTitle": "projects/mysql/hotel_reservations_schema.sql",
        "codeSnippet": "SELECT rt.tier_name, COUNT(res.reservation_id) AS bookings,\n       ROUND(AVG(DATEDIFF(res.check_out, res.check_in)), 1) AS avg_nights,\n       ROUND(SUM(res.total_folio), 2) AS total_revenue\nFROM room_types rt INNER JOIN rooms r ON rt.type_id = r.type_id\nINNER JOIN reservations res ON r.room_id = res.room_id\nWHERE res.payment_status = 'Paid' GROUP BY rt.type_id, rt.tier_name;"
    },
    "es": {
        "tag": "mysql / hotel y reservas",
        "title": "Base de Datos MySQL para Hotel y Reservas (3FN)",
        "summary": "Esquema MySQL 8 para categorías de habitación, inventario de cuartos, huéspedes y reservaciones con validación `CHECK (check_out > check_in)` y reportes de estancia promedio con `DATEDIFF`.",
        "actionLabel": "Ver Esquema SQL",
        "problem": "Estructurar categorías de cuartos, disponibilidad, fechas válidas y folios de pago en SQL.",
        "solution": "Normalicé 4 tablas con reglas `CHECK` de fechas y consultas analíticas por categoría de habitación.",
        "highlights": [
            "4 tablas: room_types, rooms, guests y reservations",
            "Valida `check_out > check_in` y tarifas positivas",
            "Reporte de noches promedio (`DATEDIFF`) e ingresos por tipo de cuarto"
        ],
        "codeSnippetTitle": "projects/mysql/hotel_reservations_schema.sql",
        "codeSnippet": "SELECT rt.tier_name, COUNT(res.reservation_id) AS bookings,\n       ROUND(AVG(DATEDIFF(res.check_out, res.check_in)), 1) AS avg_nights,\n       ROUND(SUM(res.total_folio), 2) AS total_revenue\nFROM room_types rt INNER JOIN rooms r ON rt.type_id = r.type_id\nINNER JOIN reservations res ON r.room_id = res.room_id\nWHERE res.payment_status = 'Paid' GROUP BY rt.type_id, rt.tier_name;"
    }
},
{
    "id": "mysql-gym",
    "folder": "mysql",
    "kind": "code",
    "image": "./assets/previews/mysql-gym.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/mysql/gym_membership_schema.sql",
    "stack": [
        "MySQL 8",
        "3NF Schema",
        "MRR Analytics",
        "Many-to-Many"
    ],
    "en": {
        "tag": "mysql / gym operations",
        "title": "Gym Memberships & Group Classes Schema (3NF)",
        "summary": "MySQL 8 fitness club database handling Basic/Pro/VIP membership plans, member status, front-desk check-in logs, group classes, and many-to-many class enrollments with live MRR reporting.",
        "actionLabel": "View SQL Schema",
        "problem": "Tracking recurring gym plans, daily check-ins, and duplicate-free class enrollments across members.",
        "solution": "Created 5 normalized tables including a `class_enrollments` junction table with `UNIQUE KEY (class_id, member_id)` and an MRR rollup query.",
        "highlights": [
            "5 normalized tables: membership_plans, members, check_ins, group_classes & class_enrollments",
            "Many-to-many junction table preventing duplicate class sign-ups",
            "Monthly Recurring Revenue (MRR) query grouped by active membership plan"
        ],
        "codeSnippetTitle": "projects/mysql/gym_membership_schema.sql",
        "codeSnippet": "SELECT p.plan_name, COUNT(m.member_id) AS active_members,\n       ROUND(SUM(p.monthly_fee), 2) AS monthly_recurring_revenue\nFROM membership_plans p\nLEFT JOIN members m ON p.plan_id = m.plan_id AND m.account_status = 'Active'\nGROUP BY p.plan_id, p.plan_name ORDER BY monthly_recurring_revenue DESC;"
    },
    "es": {
        "tag": "mysql / gimnasio",
        "title": "Base de Datos MySQL para Gimnasio y Clases (3FN)",
        "summary": "Esquema MySQL 8 para planes de membresía, socios, registros de entrada (check-ins), clases grupales e inscripciones muchos-a-muchos con consulta de ingresos mensuales (MRR).",
        "actionLabel": "Ver Esquema SQL",
        "problem": "Administrar membresías recurrentes, asistencias diarias e inscripciones a clases sin duplicados.",
        "solution": "Diseñé 5 tablas normalizadas incluyendo tabla intermedia `class_enrollments` y consulta de MRR por plan.",
        "highlights": [
            "5 tablas: membership_plans, members, check_ins, group_classes y class_enrollments",
            "Tabla puente muchos-a-muchos que evita inscripciones duplicadas",
            "Consulta de ingresos mensuales recurrentes (MRR) por plan activo"
        ],
        "codeSnippetTitle": "projects/mysql/gym_membership_schema.sql",
        "codeSnippet": "SELECT p.plan_name, COUNT(m.member_id) AS active_members,\n       ROUND(SUM(p.monthly_fee), 2) AS monthly_recurring_revenue\nFROM membership_plans p\nLEFT JOIN members m ON p.plan_id = m.plan_id AND m.account_status = 'Active'\nGROUP BY p.plan_id, p.plan_name ORDER BY monthly_recurring_revenue DESC;"
    }
},
{
    "id": "mysql-bakery",
    "folder": "mysql",
    "kind": "code",
    "image": "./assets/previews/mysql-bakery.png",
    "githubUrl": "https://github.com/vivaseliezer/portfolio/blob/main/projects/mysql/bakery_orders_schema.sql",
    "stack": [
        "MySQL 8",
        "3NF Schema",
        "Inventory Alerts",
        "Custom Orders"
    ],
    "en": {
        "tag": "mysql / artisan bakery",
        "title": "Artisan Bakery & Custom Cake Orders Schema (3NF)",
        "summary": "MySQL 8 bakery database organizing daily oven catalog stock, raw ingredient inventory with reorder thresholds, and custom celebration cake orders with pickup dates and payment status.",
        "actionLabel": "View SQL Schema",
        "problem": "Tracking daily fresh pastry stock alongside raw baking ingredients and scheduled custom cake pickups.",
        "solution": "Structured `bakery_products`, `ingredients`, and `custom_cake_orders` tables plus an automated low-stock morning restock query.",
        "highlights": [
            "3 focused tables: bakery_products, ingredients & custom_cake_orders",
            "Non-negative CHECK constraints protecting stock & pricing accuracy",
            "Includes morning supplier restock query for low-inventory ingredients"
        ],
        "codeSnippetTitle": "projects/mysql/bakery_orders_schema.sql",
        "codeSnippet": "SELECT ingredient_name, stock_on_hand, reorder_threshold, unit\nFROM ingredients\nWHERE stock_on_hand <= reorder_threshold\nORDER BY stock_on_hand ASC;"
    },
    "es": {
        "tag": "mysql / panadería artesanal",
        "title": "Base de Datos MySQL para Panadería y Pasteles (3FN)",
        "summary": "Esquema MySQL 8 para inventario diario del horno, control de ingredientes con niveles mínimos de reorden y pedidos personalizados de pasteles con fecha de entrega y estado de pago.",
        "actionLabel": "Ver Esquema SQL",
        "problem": "Controlar inventario de pan del día, materia prima y entregas de pasteles personalizados en un solo esquema.",
        "solution": "Diseñé las tablas `bakery_products`, `ingredients` y `custom_cake_orders` junto a alertas automáticas de reabastecimiento.",
        "highlights": [
            "3 tablas: bakery_products, ingredients y custom_cake_orders",
            "Validaciones CHECK contra precios o inventarios negativos",
            "Consulta automática de ingredientes bajo stock mínimo para proveedores"
        ],
        "codeSnippetTitle": "projects/mysql/bakery_orders_schema.sql",
        "codeSnippet": "SELECT ingredient_name, stock_on_hand, reorder_threshold, unit\nFROM ingredients\nWHERE stock_on_hand <= reorder_threshold\nORDER BY stock_on_hand ASC;"
    }
}
  ],
};
