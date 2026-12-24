// ============================================
// MAMOUN STORE - MAIN JAVASCRIPT
// ============================================

"use strict";

// ============================================
// CONFIGURATION
// ============================================

const STORE = {
  name: "MAMOUN STORE",
  whatsapp: "212632487639",
  currency: "DH",
  defaultStock: 10
};

// ============================================
// TRANSLATIONS
// ============================================

const translations = {
  ar: {
    chooseLanguage: "اختار اللغة ديالك",
    announcement: "⚡ مرحبا بك في MAMOUN STORE — أفضل الأثمنة والجودة",
    home: "الرئيسية",
    football: "كرة القدم",
    basketball: "كرة السلة",
    shop: "Shop",
    contact: "اتصل بنا",
    searchPlaceholder: "قلب على القميص اللي بغيتي...",
    heroTag: "متجر الملابس الرياضية",
    heroTitle: "عيش الشغف",
    heroDescription: "اكتشف أحدث أقمصة كرة القدم وكرة السلة بأثمنة مناسبة وجودة مميزة.",
    discover: "اكتشف المنتجات",
    collections: "المجموعات",
    quality: "جودة مميزة",
    delivery: "توصيل لجميع المدن",
    support: "خدمة الزبناء",
    newCollection: "NEW COLLECTION",
    categoriesSubtitle: "اكتشف عالمنا",
    categoriesTitle: "تسوق حسب الفئة",
    categoryOne: "COLLECTION 01",
    categoryTwo: "COLLECTION 02",
    footballDescription: "أقمصة الأندية والمنتخبات",
    basketballDescription: "أقمصة أشهر فرق NBA",
    footballCollection: "أقمصة كرة القدم",
    basketballCollection: "أقمصة كرة السلة",
    viewAll: "عرض الكل",
    all: "الكل",
    clubs: "Clubs",
    nationalTeams: "Sélections",
    nba: "NBA",
    allProducts: "جميع المنتجات",
    sortBy: "ترتيب حسب:",
    recommended: "المقترحة",
    priceLow: "الثمن: من الأقل للأعلى",
    priceHigh: "الثمن: من الأعلى للأقل",
    noProducts: "لم يتم العثور على منتجات.",
    promoTag: "MAMOUN STORE EXCLUSIVE",
    promoTitle: "أسلوبك يبدأ من هنا",
    promoDescription: "اختار القميص المفضل عندك واطلبه بسهولة.",
    shopNow: "تسوق الآن",
    featureDelivery: "التوصيل",
    featureDeliveryText: "توصيل لجميع أنحاء المغرب",
    featureSecure: "طلب آمن",
    featureSecureText: "معلوماتك محمية",
    featureSupport: "مساعدة",
    featureSupportText: "نحن رهن إشارتك",
    newsletterSubtitle: "ابق على اطلاع",
    newsletterTitle: "تابع جديد MAMOUN STORE",
    newsletterDescription: "اكتشف آخر المنتجات والعروض الجديدة.",
    emailPlaceholder: "البريد الإلكتروني",
    subscribe: "اشتراك",
    footerDescription: "وجهتك للأقمصة الرياضية. كرة القدم وكرة السلة في مكان واحد.",
    quickLinks: "روابط سريعة",
    help: "المساعدة",
    contactUs: "تواصل معنا",
    orderProducts: "طريقة الطلب",
    contactInfo: "معلومات التواصل",
    rights: "جميع الحقوق محفوظة.",
    yourCart: "سلة المشتريات",
    emptyCart: "السلة ديالك فارغة",
    total: "المجموع",
    checkout: "إتمام الطلب",
    continueShopping: "متابعة التسوق",
    addToCart: "أضف إلى السلة",
    details: "التفاصيل",
    chooseSize: "اختار المقاس",
    selectSize: "اختار المقاس ديالك",
    added: "تزاد المنتج للسلة بنجاح",
    removed: "تحيد المنتج من السلة",
    orderStep: "الخطوة الأخيرة",
    completeOrder: "معلومات الطلب",
    completeOrderText: "دخل المعلومات ديالك باش نوجدو الطلب.",
    fullName: "الاسم الكامل",
    phoneNumber: "رقم الهاتف",
    city: "المدينة",
    address: "العنوان",
    paymentMethod: "طريقة الأداء",
    cashOnDelivery: "الدفع عند الاستلام",
    orderTotal: "مجموع الطلب",
    confirmOrder: "تأكيد الطلب عبر واتساب",
    orderMessage: "السلام عليكم، بغيت نأكد هاد الطلب:",
    customerDetails: "معلومات الزبون:",
    orderSuccess: "غادي نوجهوك لواتساب لتأكيد الطلب.",
    fillFields: "عافاك عمر جميع المعلومات.",
    selectSizeError: "اختار المقاس أولا.",
    cartEmptyError: "السلة ديالك فارغة.",
    addedQuantity: "الكمية",
    size: "المقاس",
    product: "المنتج",
    subtotal: "المجموع",
    categoryClub: "الأندية",
    categoryNational: "المنتخبات",
    categoryNBA: "كرة السلة",
    currency: "درهم",
    searchNoResult: "ما لقينا حتى منتج بهاد الاسم.",
    newsletterThanks: "شكرا على اهتمامك بمتجرنا!",
    new: "جديد",
    bestseller: "الأكثر مبيعا",
    sale: "عرض",
    choose: "اختار",
    orderReference: "طلب جديد من MAMOUN STORE",
    stockAvailable: "متوفر في المخزون",
    stockLeft: "القطع المتبقية",
    outOfStock: "نفد من المخزون",
    stockLimit: "الكمية المطلوبة غير متوفرة. الكمية المتبقية:",
    stockChanged: "المخزون تغير. راجع الكمية المتوفرة.",
    stockUnavailable: "بعض المنتجات لم تعد متوفرة بالكمية المطلوبة."
  },

  fr: {
    chooseLanguage: "Choisissez votre langue",
    announcement: "⚡ Bienvenue chez MAMOUN STORE — Qualité et meilleurs prix",
    home: "Accueil",
    football: "Football",
    basketball: "Basketball",
    shop: "Shop",
    contact: "Contact",
    searchPlaceholder: "Rechercher un maillot...",
    heroTag: "Boutique de vêtements sportifs",
    heroTitle: "Vivez votre passion",
    heroDescription: "Découvrez les derniers maillots de football et de basketball à des prix intéressants.",
    discover: "Découvrir",
    collections: "Collections",
    quality: "Qualité supérieure",
    delivery: "Livraison partout au Maroc",
    support: "Service client",
    newCollection: "NEW COLLECTION",
    categoriesSubtitle: "Découvrez notre univers",
    categoriesTitle: "Acheter par catégorie",
    categoryOne: "COLLECTION 01",
    categoryTwo: "COLLECTION 02",
    footballDescription: "Maillots des clubs et sélections",
    basketballDescription: "Maillots des équipes NBA",
    footballCollection: "Maillots de football",
    basketballCollection: "Maillots de basketball",
    viewAll: "Voir tout",
    all: "Tous",
    clubs: "Clubs",
    nationalTeams: "Sélections",
    nba: "NBA",
    allProducts: "Tous les produits",
    sortBy: "Trier par :",
    recommended: "Recommandés",
    priceLow: "Prix : croissant",
    priceHigh: "Prix : décroissant",
    noProducts: "Aucun produit trouvé.",
    promoTag: "MAMOUN STORE EXCLUSIVE",
    promoTitle: "Votre style commence ici",
    promoDescription: "Choisissez votre maillot préféré et commandez facilement.",
    shopNow: "Acheter maintenant",
    featureDelivery: "Livraison",
    featureDeliveryText: "Livraison partout au Maroc",
    featureSecure: "Commande sécurisée",
    featureSecureText: "Vos informations sont protégées",
    featureSupport: "Assistance",
    featureSupportText: "Nous sommes à votre écoute",
    newsletterSubtitle: "Restez informé",
    newsletterTitle: "Suivez MAMOUN STORE",
    newsletterDescription: "Découvrez nos nouveaux produits et offres.",
    emailPlaceholder: "Adresse e-mail",
    subscribe: "S'abonner",
    footerDescription: "Votre destination pour les maillots sportifs. Football et basketball au même endroit.",
    quickLinks: "Liens rapides",
    help: "Aide",
    contactUs: "Contactez-nous",
    orderProducts: "Comment commander",
    contactInfo: "Coordonnées",
    rights: "Tous droits réservés.",
    yourCart: "Mon panier",
    emptyCart: "Votre panier est vide",
    total: "Total",
    checkout: "Commander",
    continueShopping: "Continuer mes achats",
    addToCart: "Ajouter au panier",
    details: "Détails",
    chooseSize: "Choisir la taille",
    selectSize: "Sélectionnez votre taille",
    added: "Produit ajouté au panier",
    removed: "Produit retiré du panier",
    orderStep: "Dernière étape",
    completeOrder: "Informations de commande",
    completeOrderText: "Remplissez vos informations pour préparer la commande.",
    fullName: "Nom complet",
    phoneNumber: "Numéro de téléphone",
    city: "Ville",
    address: "Adresse",
    paymentMethod: "Mode de paiement",
    cashOnDelivery: "Paiement à la livraison",
    orderTotal: "Total de la commande",
    confirmOrder: "Confirmer via WhatsApp",
    orderMessage: "Bonjour, je souhaite confirmer cette commande :",
    customerDetails: "Informations du client :",
    orderSuccess: "Redirection vers WhatsApp pour confirmer la commande.",
    fillFields: "Veuillez remplir tous les champs.",
    selectSizeError: "Veuillez choisir une taille.",
    cartEmptyError: "Votre panier est vide.",
    addedQuantity: "Quantité",
    size: "Taille",
    product: "Produit",
    subtotal: "Total",
    categoryClub: "Clubs",
    categoryNational: "Sélections",
    categoryNBA: "Basketball",
    currency: "DH",
    searchNoResult: "Aucun produit trouvé avec ce nom.",
    newsletterThanks: "Merci de votre intérêt pour notre boutique !",
    new: "Nouveau",
    bestseller: "Best-seller",
    sale: "Promo",
    choose: "Choisir",
    orderReference: "Nouvelle commande MAMOUN STORE",
    stockAvailable: "En stock",
    stockLeft: "Articles restants",
    outOfStock: "Rupture de stock",
    stockLimit: "Quantité demandée indisponible. Quantité restante :",
    stockChanged: "Le stock a changé. Vérifiez la quantité disponible.",
    stockUnavailable: "Certains produits ne sont plus disponibles en quantité suffisante."
  }
};

// ============================================
// PRODUCT DATABASE
// ============================================

const products = [
  {
    id: 1,
    name: "Real Madrid - Domicile",
    nameAr: "ريال مدريد - القميص الأساسي",
    category: "football",
    type: "clubs",
    price: 220,
    oldPrice: 250,
    badge: "bestseller",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700",
    descriptionAr: "قميص ريال مدريد الأساسي بتصميم أنيق.",
    descriptionFr: "Maillot domicile du Real Madrid avec un design élégant."
  },
  {
    id: 2,
    name: "FC Barcelona - Domicile",
    nameAr: "برشلونة - القميص الأساسي",
    category: "football",
    type: "clubs",
    price: 220,
    oldPrice: 250,
    badge: "new",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=700",
    descriptionAr: "قميص برشلونة بألوان الفريق.",
    descriptionFr: "Maillot du FC Barcelone aux couleurs du club."
  },
  {
    id: 3,
    name: "Manchester City",
    nameAr: "مانشستر سيتي",
    category: "football",
    type: "clubs",
    price: 210,
    oldPrice: 240,
    badge: "",
    image: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=700",
    descriptionAr: "قميص مانشستر سيتي.",
    descriptionFr: "Maillot de Manchester City."
  },
  {
    id: 4,
    name: "Manchester United",
    nameAr: "مانشستر يونايتد",
    category: "football",
    type: "clubs",
    price: 210,
    oldPrice: 240,
    badge: "",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=700",
    descriptionAr: "قميص مانشستر يونايتد.",
    descriptionFr: "Maillot de Manchester United."
  },
  {
    id: 5,
    name: "Paris Saint-Germain",
    nameAr: "باريس سان جيرمان",
    category: "football",
    type: "clubs",
    price: 220,
    oldPrice: 250,
    badge: "new",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700",
    descriptionAr: "قميص باريس سان جيرمان.",
    descriptionFr: "Maillot du Paris Saint-Germain."
  },
  {
    id: 6,
    name: "Morocco National Team",
    nameAr: "المنتخب المغربي",
    category: "football",
    type: "national",
    price: 200,
    oldPrice: 230,
    badge: "bestseller",
    image: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=700",
    descriptionAr: "قميص المنتخب الوطني المغربي.",
    descriptionFr: "Maillot de l'équipe nationale du Maroc."
  },
  {
    id: 7,
    name: "Brazil National Team",
    nameAr: "المنتخب البرازيلي",
    category: "football",
    type: "national",
    price: 200,
    oldPrice: 230,
    badge: "",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=700",
    descriptionAr: "قميص المنتخب البرازيلي.",
    descriptionFr: "Maillot de l'équipe nationale du Brésil."
  },
  {
    id: 8,
    name: "Argentina National Team",
    nameAr: "المنتخب الأرجنتيني",
    category: "football",
    type: "national",
    price: 200,
    oldPrice: 230,
    badge: "",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700",
    descriptionAr: "قميص المنتخب الأرجنتيني.",
    descriptionFr: "Maillot de l'équipe nationale d'Argentine."
  },
  {
    id: 9,
    name: "Los Angeles Lakers",
    nameAr: "لوس أنجلوس ليكرز",
    category: "basketball",
    type: "nba",
    price: 230,
    oldPrice: 250,
    badge: "bestseller",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=700",
    descriptionAr: "قميص فريق لوس أنجلوس ليكرز.",
    descriptionFr: "Maillot de l'équipe Los Angeles Lakers."
  },
  {
    id: 10,
    name: "Chicago Bulls",
    nameAr: "شيكاغو بولز",
    category: "basketball",
    type: "nba",
    price: 230,
    oldPrice: 250,
    badge: "",
    image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=700",
    descriptionAr: "قميص فريق شيكاغو بولز.",
    descriptionFr: "Maillot de l'équipe Chicago Bulls."
  },
  {
    id: 11,
    name: "Golden State Warriors",
    nameAr: "غولدن ستايت ووريورز",
    category: "basketball",
    type: "nba",
    price: 230,
    oldPrice: 250,
    badge: "new",
    image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=700",
    descriptionAr: "قميص فريق غولدن ستايت ووريورز.",
    descriptionFr: "Maillot des Golden State Warriors."
  },
  {
    id: 12,
    name: "Boston Celtics",
    nameAr: "بوسطن سيلتيكس",
    category: "basketball",
    type: "nba",
    price: 230,
    oldPrice: 250,
    badge: "",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=700",
    descriptionAr: "قميص فريق بوسطن سيلتيكس.",
    descriptionFr: "Maillot de l'équipe Boston Celtics."
  }
];

// ============================================
// APPLICATION STATE
// ============================================

let currentLanguage = localStorage.getItem("mamoun_language") || null;
let cart = JSON.parse(localStorage.getItem("mamoun_cart") || "[]");
let currentFilter = "all";
let searchTerm = "";
let currentSort = "default";
let currentProductId = null;
let currentProductSize = "L";

// ============================================
// STOCK SYSTEM
// ============================================

let stock = {};

function loadStock() {
  try {
    const savedStock = JSON.parse(
      localStorage.getItem("mamoun_stock") || "{}"
    );

    products.forEach(product => {
      const savedQuantity = Number(savedStock[product.id]);

      stock[product.id] =
        Number.isInteger(savedQuantity) && savedQuantity >= 0
          ? savedQuantity
          : STORE.defaultStock;
    });

    saveStock();
  } catch (error) {
    products.forEach(product => {
      stock[product.id] = STORE.defaultStock;
    });

    saveStock();
  }
}

function saveStock() {
  localStorage.setItem("mamoun_stock", JSON.stringify(stock));
}

function getStock(productId) {
  return Number(stock[productId] ?? STORE.defaultStock);
}

function isOutOfStock(productId) {
  return getStock(productId) <= 0;
}

function getCartProductQuantity(productId) {
  return cart.reduce((total, item) => {
    return total + (
      Number(item.id) === Number(productId)
        ? Number(item.quantity)
        : 0
    );
  }, 0);
}

function getAvailableToAdd(productId) {
  return Math.max(
    0,
    getStock(productId) - getCartProductQuantity(productId)
  );
}

function validateCartStock() {
  for (const item of cart) {
    const available = getStock(item.id);

    if (item.quantity > available) {
      return false;
    }
  }

  return true;
}

function deductCartStock() {
  if (!validateCartStock()) {
    return false;
  }

  cart.forEach(item => {
    stock[item.id] -= item.quantity;
  });

  saveStock();

  return true;
}

// ============================================
// STOCK DESIGN
// ============================================

function addStockStyles() {
  if (document.getElementById("mamounStockStyles")) return;

  const style = document.createElement("style");
  style.id = "mamounStockStyles";

  style.textContent = `
    .product-card.out-of-stock {
      opacity: 0.55;
      filter: grayscale(100%);
      position: relative;
    }

    .product-card.out-of-stock .product-image {
      filter: grayscale(100%);
    }

    .stock-status {
      font-size: 13px;
      font-weight: 700;
      margin: 8px 0;
    }

    .stock-available {
      color: #168746;
    }

    .stock-empty {
      color: #e32636;
    }

    .product-card.out-of-stock .quick-add-button,
    .product-card.out-of-stock .add-cart-button {
      opacity: 0.4;
      cursor: not-allowed;
      pointer-events: none;
    }

    .detail-stock-status {
      margin: 12px 0;
      font-size: 14px;
      font-weight: 700;
    }

    .detail-add-button:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .cart-item-controls button:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }
  `;

  document.head.appendChild(style);
}

// ============================================
// CATEGORY FILTER DESIGN
// ============================================

function addCategoryStyles() {
  if (document.getElementById("mamounCategoryStyles")) return;

  const style = document.createElement("style");
  style.id = "mamounCategoryStyles";

  style.textContent = `
    .mamoun-category-filters {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 12px;
      margin: 25px 0 30px;
      width: 100%;
    }

    .mamoun-category-filter {
      border: 1px solid #dddddd;
      background: #ffffff;
      color: #222222;
      padding: 12px 25px;
      min-width: 115px;
      border-radius: 7px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.25s ease;
    }

    .mamoun-category-filter:hover {
      border-color: #e32636;
      color: #e32636;
      transform: translateY(-2px);
    }

    .mamoun-category-filter.active {
      background: #e32636;
      border-color: #e32636;
      color: #ffffff;
    }

    .mamoun-category-filter:focus-visible {
      outline: 2px solid #111111;
      outline-offset: 3px;
    }

    @media (max-width: 600px) {
      .mamoun-category-filters {
        gap: 8px;
      }

      .mamoun-category-filter {
        min-width: calc(50% - 8px);
        padding: 11px 12px;
        font-size: 13px;
      }
    }

    #football,
    #basketball {
      display: none !important;
    }
  `;

  document.head.appendChild(style);
}

// ============================================
// DOM HELPERS
// ============================================

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function translate(key) {
  return translations[currentLanguage || "ar"][key] || key;
}

function saveCart() {
  localStorage.setItem("mamoun_cart", JSON.stringify(cart));
}

function formatPrice(price) {
  return `${Number(price).toFixed(0)} DH`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function getProductName(product) {
  return currentLanguage === "ar" ? product.nameAr : product.name;
}

function getProductDescription(product) {
  return currentLanguage === "ar"
    ? product.descriptionAr
    : product.descriptionFr;
}

function getStockHTML(productId) {
  const quantity = getStock(productId);

  if (quantity <= 0) {
    return `
      <p class="stock-status stock-empty">
        ${translate("outOfStock")}
      </p>
    `;
  }

  return `
    <p class="stock-status stock-available">
      ${translate("stockAvailable")}: ${quantity}
    </p>
  `;
}

// ============================================
// CATEGORY FILTER CREATION
// ============================================

function createCategoryFilters() {
  const productsSection = $("#products");
  const productsGrid = $("#allProducts");

  if (!productsSection || !productsGrid) return;

  if ($("#mamounCategoryFilters")) return;

  const filters = document.createElement("div");

  filters.id = "mamounCategoryFilters";
  filters.className = "mamoun-category-filters";

  filters.innerHTML = `
    <button
      type="button"
      class="mamoun-category-filter active"
      data-main-filter="all"
      data-i18n="shop"
    >
      Shop
    </button>

    <button
      type="button"
      class="mamoun-category-filter"
      data-main-filter="clubs"
      data-i18n="clubs"
    >
      Clubs
    </button>

    <button
      type="button"
      class="mamoun-category-filter"
      data-main-filter="national"
      data-i18n="nationalTeams"
    >
      Sélections
    </button>

    <button
      type="button"
      class="mamoun-category-filter"
      data-main-filter="nba"
      data-i18n="nba"
    >
      NBA
    </button>
  `;

  productsGrid.parentNode.insertBefore(filters, productsGrid);

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-main-filter]");

    if (!button) return;

    currentFilter = button.dataset.mainFilter;

    $$(".mamoun-category-filter").forEach(filterButton => {
      filterButton.classList.toggle(
        "active",
        filterButton === button
      );
    });

    renderProductsGrid();
  });
}

// ============================================
// LANGUAGE SYSTEM
// ============================================

function setLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;
  localStorage.setItem("mamoun_language", language);

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("lang-fr", language === "fr");

  $$("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });

  $$("[data-placeholder]").forEach(element => {
    const key = element.dataset.placeholder;

    if (translations[language][key]) {
      element.placeholder = translations[language][key];
    }
  });

  $$(".language-option").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.language === language
    );
  });

  renderAllProducts();
  renderCart();

  if (currentProductId !== null) {
    openProductDetails(currentProductId);
  }
}

function initializeLanguage() {
  const savedLanguage =
    currentLanguage && translations[currentLanguage]
      ? currentLanguage
      : "ar";

  setLanguage(savedLanguage);
}

$$(".language-option").forEach(button => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.language);
  });
});

// ============================================
// PRODUCT BADGES
// ============================================

function getBadge(badge) {
  if (!badge) return "";

  const labels = {
    new: translate("new"),
    bestseller: translate("bestseller"),
    sale: translate("sale")
  };

  return `
    <span class="product-badge">
      ${escapeHTML(labels[badge] || badge)}
    </span>
  `;
}

// ============================================
// PRODUCT CARD
// ============================================

function createProductCard(product) {
  const name = escapeHTML(getProductName(product));
  const outOfStock = isOutOfStock(product.id);

  const categoryName = product.category === "basketball"
    ? translate("categoryNBA")
    : product.type === "national"
      ? translate("categoryNational")
      : translate("categoryClub");

  return `
    <article
      class="product-card ${outOfStock ? "out-of-stock" : ""}"
      data-product-id="${product.id}"
    >

      <div class="product-image-wrapper">

        ${getBadge(product.badge)}

        <img
          class="product-image"
          src="${escapeHTML(product.image)}"
          alt="${name}"
          loading="lazy"
          onerror="this.src='https://placehold.co/600x700?text=MAMOUN+STORE'"
        >

        <div class="product-actions">

          <button
            type="button"
            class="quick-view-button"
            data-action="view"
            data-id="${product.id}"
            aria-label="${translate("details")}"
            title="${translate("details")}"
          >
            <i class="fa-solid fa-eye"></i>
          </button>

          <button
            type="button"
            class="quick-add-button"
            data-action="quick-add"
            data-id="${product.id}"
            aria-label="${translate("addToCart")}"
            title="${translate("addToCart")}"
            ${outOfStock ? "disabled" : ""}
          >
            <i class="fa-solid fa-cart-plus"></i>
          </button>

        </div>
      </div>

      <div class="product-information">

        <span class="product-category">
          ${escapeHTML(categoryName)}
        </span>

        <h3 class="product-name">${name}</h3>

        ${getStockHTML(product.id)}

        <div class="product-price-row">

          <div>
            <span class="product-price">
              ${formatPrice(product.price)}
            </span>

            ${product.oldPrice ? `
              <span class="product-old-price">
                ${formatPrice(product.oldPrice)}
              </span>
            ` : ""}
          </div>

          <button
            type="button"
            class="add-cart-button"
            data-action="quick-add"
            data-id="${product.id}"
            aria-label="${translate("addToCart")}"
            ${outOfStock ? "disabled" : ""}
          >
            <i class="fa-solid fa-plus"></i>
          </button>

        </div>
      </div>

    </article>
  `;
}

// ============================================
// FILTER PRODUCTS
// ============================================

function getFilteredProducts() {
  let filtered = [...products];

  if (currentFilter === "clubs") {
    filtered = filtered.filter(p =>
      p.category === "football" && p.type === "clubs"
    );
  } else if (currentFilter === "national") {
    filtered = filtered.filter(p =>
      p.category === "football" && p.type === "national"
    );
  } else if (currentFilter === "nba") {
    filtered = filtered.filter(p =>
      p.category === "basketball" && p.type === "nba"
    );
  }

  if (searchTerm) {
    const term = searchTerm.toLowerCase();

    filtered = filtered.filter(product => {
      return [
        product.name,
        product.nameAr,
        product.descriptionFr,
        product.descriptionAr
      ].some(value => value.toLowerCase().includes(term));
    });
  }

  if (currentSort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (currentSort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  return filtered;
}

// ============================================
// RENDER PRODUCTS
// ============================================

function renderProductsGrid() {
  const grid = $("#allProducts");

  if (!grid) return;

  const filtered = getFilteredProducts();

  grid.innerHTML = filtered
    .map(createProductCard)
    .join("");

  if ($("#productsTotal")) {
    $("#productsTotal").textContent = filtered.length;
  }

  if ($("#emptyResults")) {
    $("#emptyResults").hidden = filtered.length !== 0;
  }

  updateCartCount();
}

function renderAllProducts() {
  // إخفاء الأقسام القديمة لمنع تكرار المنتجات
  const footballSection = $("#football");
  const basketballSection = $("#basketball");

  if (footballSection) {
    footballSection.style.display = "none";
  }

  if (basketballSection) {
    basketballSection.style.display = "none";
  }

  createCategoryFilters();
  renderProductsGrid();
}

// ============================================
// OLD FILTER BUTTONS
// ============================================

// إخفاء التصنيفات القديمة لأنها تعوضت بالتصنيفات الأربعة الجديدة
function hideOldFilters() {
  const oldFilters = document.querySelector(".collection-chips");

  if (oldFilters) {
    oldFilters.style.display = "none";
  }
}

// ============================================
// SEARCH
// ============================================

$("#searchButton").addEventListener("click", () => {
  $("#searchPanel").classList.toggle("active");

  if ($("#searchPanel").classList.contains("active")) {
    $("#searchInput").focus();
  }
});

$("#closeSearch").addEventListener("click", () => {
  $("#searchPanel").classList.remove("active");
});

$("#searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.trim();
  renderProductsGrid();
});

$("#sortProducts").addEventListener("change", event => {
  currentSort = event.target.value;
  renderProductsGrid();
});

// ============================================
// PRODUCT DETAILS
// ============================================

function openProductDetails(id) {
  const product = products.find(p => p.id === Number(id));

  if (!product) return;

  currentProductId = product.id;

  const content = $("#productModalContent");
  const outOfStock = isOutOfStock(product.id);

  content.innerHTML = `
    <div class="product-detail-layout">

      <img
        src="${escapeHTML(product.image)}"
        alt="${escapeHTML(getProductName(product))}"
        onerror="this.src='https://placehold.co/600x700?text=MAMOUN+STORE'"
      >

      <div class="product-detail-info">

        <span class="product-category">
          ${product.category === "basketball"
            ? translate("categoryNBA")
            : product.type === "national"
              ? translate("categoryNational")
              : translate("categoryClub")}
        </span>

        <h2>${escapeHTML(getProductName(product))}</h2>

        <p>${escapeHTML(getProductDescription(product))}</p>

        <span class="product-price">
          ${formatPrice(product.price)}
        </span>

        <p class="detail-stock-status ${
          outOfStock ? "stock-empty" : "stock-available"
        }">
          ${
            outOfStock
              ? translate("outOfStock")
              : `${translate("stockAvailable")}: ${getStock(product.id)}`
          }
        </p>

        <label class="product-size-label" for="productSize">
          ${translate("chooseSize")}
        </label>

        <select
          class="product-size-select"
          id="productSize"
          ${outOfStock ? "disabled" : ""}
        >
          <option value="">${translate("selectSize")}</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
          <option value="XXL">XXL</option>
        </select>

        <button
          type="button"
          class="detail-add-button"
          id="detailAddButton"
          ${outOfStock ? "disabled" : ""}
        >
          <i class="fa-solid fa-cart-plus"></i>
          ${
            outOfStock
              ? translate("outOfStock")
              : translate("addToCart")
          }
        </button>

      </div>
    </div>
  `;

  $("#productModal").classList.add("active");
  document.body.classList.add("no-scroll");

  $("#detailAddButton").addEventListener("click", () => {
    const size = $("#productSize").value;

    if (!size) {
      showToast(translate("selectSizeError"));
      return;
    }

    const added = addToCart(product.id, size);

    if (!added) return;

    $("#productModal").classList.remove("active");
    document.body.classList.remove("no-scroll");

    currentProductId = null;
  });
}

$("#closeProductModal").addEventListener("click", () => {
  $("#productModal").classList.remove("active");
  document.body.classList.remove("no-scroll");
  currentProductId = null;
});

// ============================================
// PRODUCT BUTTON EVENTS
// ============================================

document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "view") {
    openProductDetails(id);
  }

  if (action === "quick-add") {
    if (isOutOfStock(id)) {
      showToast(translate("outOfStock"));
      return;
    }

    openProductDetails(id);
  }
});

// ============================================
// CART SYSTEM
// ============================================

function addToCart(productId, size) {
  const product = products.find(
    p => p.id === Number(productId)
  );

  if (!product) return false;

  const available = getAvailableToAdd(product.id);

  if (available <= 0) {
    showToast(
      `${translate("stockLimit")} ${getStock(product.id)}`
    );

    renderAllProducts();
    return false;
  }

  const existing = cart.find(item =>
    item.id === product.id && item.size === size
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      size,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  renderAllProducts();

  showToast(translate("added"));

  return true;
}

function removeFromCart(productId, size) {
  cart = cart.filter(item =>
    !(item.id === Number(productId) && item.size === size)
  );

  saveCart();
  renderCart();
  renderAllProducts();

  showToast(translate("removed"));
}

function changeQuantity(productId, size, change) {
  const item = cart.find(item =>
    item.id === Number(productId) && item.size === size
  );

  if (!item) return;

  if (change > 0) {
    const available = getStock(productId);
    const totalInCart = getCartProductQuantity(productId);

    if (totalInCart >= available) {
      showToast(
        `${translate("stockLimit")} ${available}`
      );
      return;
    }
  }

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(productId, size);
    return;
  }

  saveCart();
  renderCart();
  renderAllProducts();
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);

    return total + (
      product ? product.price * item.quantity : 0
    );
  }, 0);
}

function getCartQuantity() {
  return cart.reduce(
    (total, item) => total + item.quantity,
    0
  );
}

function updateCartCount() {
  $("#cartCount").textContent = getCartQuantity();
}

function renderCart() {
  const container = $("#cartItems");

  updateCartCount();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-bag-shopping"></i>
        <p>${translate("emptyCart")}</p>
      </div>
    `;

    $("#cartTotal").textContent = formatPrice(0);
    $("#checkoutTotal").textContent = formatPrice(0);

    return;
  }

  container.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return "";

    const available = getStock(product.id);
    const cannotAddMore = getCartProductQuantity(product.id) >= available;

    return `
      <div class="cart-item">

        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(getProductName(product))}"
        >

        <div class="cart-item-info">

          <h4>${escapeHTML(getProductName(product))}</h4>

          <p>${formatPrice(product.price)}</p>

          <small>
            ${translate("size")}: ${escapeHTML(item.size)}
          </small>

          <div class="cart-item-controls">

            <button
              type="button"
              data-cart-action="minus"
              data-id="${product.id}"
              data-size="${item.size}"
            >−</button>

            <span>${item.quantity}</span>

            <button
              type="button"
              data-cart-action="plus"
              data-id="${product.id}"
              data-size="${item.size}"
              ${cannotAddMore ? "disabled" : ""}
            >+</button>

            <button
              type="button"
              class="remove-cart-item"
              data-cart-action="remove"
              data-id="${product.id}"
              data-size="${item.size}"
              aria-label="Remove"
            >
              <i class="fa-solid fa-trash"></i>
            </button>

          </div>
        </div>
      </div>
    `;
  }).join("");

  $("#cartTotal").textContent = formatPrice(getCartTotal());
  $("#checkoutTotal").textContent = formatPrice(getCartTotal());
}

// ============================================
// CART CONTROLS
// ============================================

function openCart() {
  $("#cartDrawer").classList.add("active");
  $("#cartOverlay").classList.add("active");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  $("#cartDrawer").classList.remove("active");
  $("#cartOverlay").classList.remove("active");
  document.body.classList.remove("no-scroll");
}

$("#openCart").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#cartOverlay").addEventListener("click", closeCart);
$("#continueShopping").addEventListener("click", closeCart);

$("#cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-cart-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const size = button.dataset.size;
  const action = button.dataset.cartAction;

  if (action === "plus") {
    changeQuantity(id, size, 1);
  }

  if (action === "minus") {
    changeQuantity(id, size, -1);
  }

  if (action === "remove") {
    removeFromCart(id, size);
  }
});

// ============================================
// CHECKOUT
// ============================================

$("#checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast(translate("cartEmptyError"));
    return;
  }

  if (!validateCartStock()) {
    showToast(translate("stockUnavailable"));
    renderCart();
    renderAllProducts();
    return;
  }

  closeCart();

  $("#checkoutTotal").textContent = formatPrice(getCartTotal());

  $("#checkoutModal").classList.add("active");
  document.body.classList.add("no-scroll");
});

$("#closeCheckout").addEventListener("click", () => {
  $("#checkoutModal").classList.remove("active");
  document.body.classList.remove("no-scroll");
});

// ============================================
// WHATSAPP ORDER
// ============================================

function sendWhatsAppOrder(customer) {
  const lines = [];

  lines.push(translate("orderReference"));
  lines.push("--------------------------------");
  lines.push(translate("orderMessage"));
  lines.push("");

  cart.forEach((item, index) => {
    const product = products.find(p => p.id === item.id);

    if (!product) return;

    lines.push(`${index + 1}. ${getProductName(product)}`);
    lines.push(`${translate("size")}: ${item.size}`);
    lines.push(`${translate("addedQuantity")}: ${item.quantity}`);
    lines.push(`${translate("subtotal")}: ${formatPrice(product.price * item.quantity)}`);
    lines.push("");
  });

  lines.push("--------------------------------");
  lines.push(`${translate("total")}: ${formatPrice(getCartTotal())}`);
  lines.push("");
  lines.push(translate("customerDetails"));
  lines.push(`${translate("fullName")}: ${customer.name}`);
  lines.push(`${translate("phoneNumber")}: ${customer.phone}`);
  lines.push(`${translate("city")}: ${customer.city}`);
  lines.push(`${translate("address")}: ${customer.address}`);
  lines.push(`${translate("paymentMethod")}: ${translate("cashOnDelivery")}`);

  const message = lines.join("\n");

  const url = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}

$("#checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  const customer = {
    name: $("#customerName").value.trim(),
    phone: $("#customerPhone").value.trim(),
    city: $("#customerCity").value.trim(),
    address: $("#customerAddress").value.trim()
  };

  if (
    !customer.name ||
    !customer.phone ||
    !customer.city ||
    !customer.address
  ) {
    showToast(translate("fillFields"));
    return;
  }

  if (cart.length === 0) {
    showToast(translate("cartEmptyError"));
    return;
  }

  if (!validateCartStock()) {
    showToast(translate("stockUnavailable"));
    renderCart();
    renderAllProducts();
    return;
  }

  // فتح واتساب وإرسال تفاصيل الطلب
  sendWhatsAppOrder(customer);

  // خصم الكمية من المخزون
  const stockDeducted = deductCartStock();

  if (!stockDeducted) {
    showToast(translate("stockChanged"));
    return;
  }

  $("#checkoutModal").classList.remove("active");
  document.body.classList.remove("no-scroll");

  cart = [];
  saveCart();

  renderCart();
  renderAllProducts();

  $("#checkoutForm").reset();

  showToast(translate("orderSuccess"));
});

// ============================================
// NEWSLETTER
// ============================================

$("#newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  showToast(translate("newsletterThanks"));

  event.target.reset();
});

// ============================================
// TOAST
// ============================================

let toastTimer;

function showToast(message) {
  const toast = $("#toastMessage");

  toast.textContent = message;
  toast.classList.add("visible");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 3000);
}

// ============================================
// MOBILE MENU
// ============================================

$("#menuButton").addEventListener("click", () => {
  $("#mainNav").classList.toggle("mobile-active");
  $("#mobileMenuOverlay").classList.toggle("active");
});

function closeMobileMenu() {
  $("#mainNav").classList.remove("mobile-active");
  $("#mobileMenuOverlay").classList.remove("active");
}

$("#mobileMenuOverlay").addEventListener("click", closeMobileMenu);

$$(".main-nav a").forEach(link => {
  link.addEventListener("click", closeMobileMenu);
});

// ============================================
// BACK TO TOP
// ============================================

window.addEventListener("scroll", () => {
  if (window.scrollY > 450) {
    $("#backToTop").classList.add("visible");
  } else {
    $("#backToTop").classList.remove("visible");
  }
});

$("#backToTop").addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ============================================
// MODAL BACKGROUND CLOSE
// ============================================

$("#productModal").addEventListener("click", event => {
  if (event.target === $("#productModal")) {
    $("#productModal").classList.remove("active");
    document.body.classList.remove("no-scroll");
    currentProductId = null;
  }
});

$("#checkoutModal").addEventListener("click", event => {
  if (event.target === $("#checkoutModal")) {
    $("#checkoutModal").classList.remove("active");
    document.body.classList.remove("no-scroll");
  }
});

// ============================================
// KEYBOARD SUPPORT
// ============================================

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeMobileMenu();

    $("#productModal").classList.remove("active");
    $("#checkoutModal").classList.remove("active");

    document.body.classList.remove("no-scroll");
  }
});

// ============================================
// INITIALIZE STORE
// ============================================

function initializeStore() {
  addStockStyles();
  addCategoryStyles();

  loadStock();

  hideOldFilters();
  createCategoryFilters();

  renderAllProducts();
  renderCart();
  initializeLanguage();

  console.log("MAMOUN STORE initialized successfully.");
}

initializeStore();

// ============================================
// END OF MAMOUN STORE SCRIPT
// ============================================