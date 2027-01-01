/* ============================================================
   HAPPY HOUND — Bath & Trim Studio
   Interactive Booking, Menu Tabs, Gallery & Reviews
   ============================================================ */

const SERVICES = {
  full: [
    {
      id: "tidy-trim",
      name: "The Tidy Trim",
      badge: "Between Cuts",
      duration: "75–90 Min",
      prices: { small: 1199, medium: 1499, large: 1899 },
      desc: "Perfect for keeping your dog neat and comfortable between full haircuts, focusing on eyes, paws, and hygiene.",
      includes: [
        "Gentle natural shampoo & condition",
        "Warm hand blow-dry & full brush-out",
        "Face, eye, paw & sanitary trim",
        "Nail trim & ear cleaning"
      ]
    },
    {
      id: "full-groom",
      name: "The Happy Hound Full Groom",
      badge: "Most Popular",
      featured: true,
      duration: "2–2.5 Hrs",
      prices: { small: 1499, medium: 1899, large: 2499 },
      desc: "Our complete head-to-tail haircut and spa bath tailored to your dog’s breed, coat type, and everyday lifestyle.",
      includes: [
        "Double gentle bath & conditioning mask",
        "Custom full-body haircut & styling",
        "Warm fluff dry (always cage-free)",
        "Nail trim, ear care & soothing paw balm"
      ]
    },
    {
      id: "puppy-first",
      name: "Puppy’s First Groom",
      badge: "Under 6 Months",
      duration: "60 Min",
      prices: { small: 899, medium: 1099, large: 1299 },
      desc: "A calm, happy introduction to grooming with extra patience, gentle sounds, and lots of positive reinforcement.",
      includes: [
        "Tearless oatmeal bubble bath",
        "Soft low-noise warm drying",
        "Light eye & paw tidy",
        "Nail tip trim & confidence treats"
      ]
    }
  ],
  bath: [
    {
      id: "classic-bath",
      name: "Classic Bath & Brush",
      badge: "Fresh & Clean",
      featured: true,
      duration: "60 Min",
      prices: { small: 799, medium: 1099, large: 1399 },
      desc: "Ideal for short-haired pups or quick refreshes between trims—leaving coats soft, clean, and smelling lightly fresh.",
      includes: [
        "Plant-based shampoo & coat rinse",
        "Hand blow-dry & thorough brush-out",
        "Ear cleaning & tear-stain wipe",
        "Nail trim included"
      ]
    },
    {
      id: "deshed-bath",
      name: "De-Shedding Bath",
      badge: "Less Shedding",
      duration: "90 Min",
      prices: { small: 1099, medium: 1499, large: 1999 },
      desc: "Helps loosen and remove excess undercoat to keep your home cleaner and your dog cooler year-round.",
      includes: [
        "Warm undercoat-release bath",
        "Conditioning moisture treatment",
        "Thorough de-shedding brush-out",
        "Nail trim & ear cleaning"
      ]
    },
    {
      id: "senior-comfort",
      name: "Senior Comfort Bath",
      badge: "Extra Gentle",
      duration: "75 Min",
      prices: { small: 999, medium: 1299, large: 1599 },
      desc: "Unhurried, supportive care designed for older dogs who need soft breaks, gentle handling, and extra warmth.",
      includes: [
        "Warm soothing joint-friendly soak",
        "Soft towel & low-noise drying",
        "Gentle brush & hygiene tidy",
        "Padded table & unhurried pacing"
      ]
    }
  ],
  wellness: [
    {
      id: "oatmeal-soothe",
      name: "Oatmeal & Aloe Soak",
      badge: "Sensitive Skin",
      featured: true,
      duration: "45 Min",
      prices: { small: 999, medium: 1299, large: 1599 },
      desc: "Calms dry, itchy, or allergy-prone skin with fragrance-free colloidal oatmeal and soothing aloe vera.",
      includes: [
        "Warm colloidal oatmeal bath",
        "Gentle skin-calming massage",
        "Fragrance-free natural rinse",
        "Organic paw & nose balm"
      ]
    },
    {
      id: "deep-condition",
      name: "Silky Coat Mask",
      badge: "Dry Coats",
      duration: "25 Min Add-On",
      prices: { small: 499, medium: 649, large: 799 },
      desc: "Deep hydration for curly, long, or tangled coats to restore softness and make home brushing easier.",
      includes: [
        "Warm hydrating coat wrap",
        "Gentle detangling comb-out",
        "Frizz-free natural finish"
      ]
    },
    {
      id: "mud-treatment",
      name: "Flea & Tick Natural Wash",
      badge: "Protection",
      duration: "60 Min",
      prices: { small: 999, medium: 1299, large: 1699 },
      desc: "Gentle plant-derived cleansing wash that refreshes the coat and helps soothe irritated outdoor skin.",
      includes: [
        "Soothing herbal wash",
        "Thorough coat inspection",
        "Cool calming rinse & brush"
      ]
    }
  ],
  addons: [
    {
      id: "nail-trim",
      name: "Nail Trim & Buff",
      badge: "Walk-In",
      duration: "15 Min",
      prices: { small: 299, medium: 349, large: 399 },
      desc: "Quick, gentle nail clipping and smooth rounding to protect your dog’s paws and your floors.",
      includes: [
        "Stress-free nail clipping",
        "Smooth diamond buffing",
        "Complimentary treat after"
      ]
    },
    {
      id: "blueberry-facial",
      name: "Blueberry Facial",
      badge: "Tear Stains",
      duration: "15 Min",
      prices: { small: 299, medium: 349, large: 399 },
      desc: "A tear-free antioxidant wash that gently brightens eye stains and leaves faces cuddly-soft.",
      includes: [
        "Tearless blueberry micro-wash",
        "Warm soft cloth wipe",
        "Gentle muzzle brush"
      ]
    },
    {
      id: "teeth-brush",
      name: "Teeth & Breath Brush",
      badge: "Fresh Kisses",
      duration: "15 Min",
      prices: { small: 299, medium: 349, large: 399 },
      desc: "Dog-safe enzymatic brushing and soothing gel to help keep breath fresh between vet visits.",
      includes: [
        "Soft-bristle gentle brushing",
        "Pet-safe mint gel",
        "Fresh breath mist"
      ]
    }
  ]
};

const ALL_SERVICES = Object.values(SERVICES).flat();

const QUOTES = [
  {
    text: "“The only groomer our Golden actually gets excited to walk into! He comes home smelling fresh, super soft, and completely relaxed—never stressed.”",
    author: "Sarah M. • Golden Retriever Mom"
  },
  {
    text: "“We tried three different salons before finding Happy Hound. They take their time with our shy poodle and her cut looks great every single visit.”",
    author: "David & Priya K. • Poodle Parents"
  },
  {
    text: "“Mochi loves his oatmeal baths here. Knowing it’s 100% cage-free and gentle makes such a difference for peace of mind.”",
    author: "Hannah R. • French Bulldog Owner"
  }
];

/* ============================================================
   DOM Helpers
   ============================================================ */
const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const servicesGrid = document.getElementById("servicesGrid");
const tabs = document.querySelectorAll(".tab");
const filterPills = document.querySelectorAll(".pill");
const galleryCards = document.querySelectorAll(".gallery-card");

// Sticky header scroll state
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

// Mobile menu toggle
menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  mobileNav.setAttribute("aria-hidden", String(!isOpen));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
  });
});

/* ============================================================
   Render Services & Tabs
   ============================================================ */
const formatINR = (amount) => `₹${amount.toLocaleString("en-IN")}`;

function renderServices(category) {
  const items = SERVICES[category] || SERVICES.full;
  servicesGrid.innerHTML = items
    .map(
      (svc) => `
      <article class="service-card ${svc.featured ? "featured" : ""}">
        <span class="service-badge">${svc.badge}</span>
        <h3>${svc.name}</h3>
        <div class="service-meta">
          <span class="service-price">From ${formatINR(svc.prices.small)}</span>
          <span class="service-duration">${svc.duration}</span>
        </div>
        <p class="service-desc">${svc.desc}</p>
        <ul class="service-list">
          ${svc.includes.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <button class="btn ${svc.featured ? "btn-gold" : "btn-outline-dark"}" data-select-service="${svc.id}">
          Book This Service
        </button>
      </article>
    `
    )
    .join("");

  servicesGrid.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => openBookingModal(btn.dataset.selectService));
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderServices(tab.dataset.category);
  });
});

renderServices("full");

/* ============================================================
   Gallery Filter & Lightbox
   ============================================================ */
filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    filterPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    const filter = pill.dataset.filter;
    galleryCards.forEach((card) => {
      const match = filter === "all" || card.dataset.tag === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCredit = document.getElementById("lightboxCredit");
const lightboxNote = document.getElementById("lightboxNote");
const lightboxBookBtn = document.getElementById("lightboxBookBtn");

function openLightbox(card) {
  lightboxImg.src = card.dataset.img;
  lightboxImg.alt = card.dataset.title;
  lightboxTitle.textContent = card.dataset.title;
  lightboxCredit.textContent = card.dataset.credit;
  lightboxNote.textContent = card.dataset.note;
  lightboxModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightboxModal.hidden = true;
  document.body.style.overflow = "";
}

galleryCards.forEach((card) => {
  card.addEventListener("click", () => openLightbox(card));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(card);
    }
  });
});

document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
  el.addEventListener("click", closeLightbox);
});

lightboxBookBtn.addEventListener("click", () => {
  closeLightbox();
  openBookingModal("full-groom");
});

/* ============================================================
   Reviews Carousel
   ============================================================ */
let quoteIdx = 0;
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const quoteDots = document.getElementById("quoteDots");

function renderQuote(index) {
  quoteIdx = (index + QUOTES.length) % QUOTES.length;
  quoteText.textContent = QUOTES[quoteIdx].text;
  quoteAuthor.textContent = QUOTES[quoteIdx].author;
  quoteDots.querySelectorAll("button").forEach((dot, i) => {
    dot.classList.toggle("active", i === quoteIdx);
  });
}

QUOTES.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Show review ${i + 1}`);
  dot.addEventListener("click", () => renderQuote(i));
  quoteDots.appendChild(dot);
});

document.getElementById("prevQuote").addEventListener("click", () => renderQuote(quoteIdx - 1));
document.getElementById("nextQuote").addEventListener("click", () => renderQuote(quoteIdx + 1));
renderQuote(0);

/* ============================================================
   Booking Forms, Price Estimator & Modals
   ============================================================ */
const bookingModal = document.getElementById("bookingModal");
const confirmModal = document.getElementById("confirmModal");
const confirmSummary = document.getElementById("confirmSummary");
const confirmCode = document.getElementById("confirmCode");

const inlineForm = document.getElementById("inlineBookingForm");
const modalForm = document.getElementById("modalBookingForm");

function populateSelect(selectEl) {
  selectEl.innerHTML = ALL_SERVICES.map(
    (s) => `<option value="${s.id}">${s.name} (from ${formatINR(s.prices.small)})</option>`
  ).join("");
  selectEl.value = "full-groom";
}

populateSelect(document.getElementById("inlineService"));
populateSelect(document.getElementById("modalService"));

// Set default date to tomorrow
const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
document.getElementById("inlineDate").value = tomorrow;
document.getElementById("modalDate").value = tomorrow;

function updateEstimate(form, targetEl) {
  const svcId = form.service.value;
  const size = form.size.value;
  const svc = ALL_SERVICES.find((s) => s.id === svcId) || ALL_SERVICES[0];
  let total = svc.prices[size] || svc.prices.medium;
  form.querySelectorAll("input[type='checkbox'][data-addon-price]").forEach((cb) => {
    if (cb.checked) total += Number(cb.dataset.addonPrice);
  });
  targetEl.textContent = formatINR(total);
  return total;
}

const inlineEstimate = document.getElementById("inlineEstimate");
const modalEstimate = document.getElementById("modalEstimate");

[inlineForm, modalForm].forEach((form, idx) => {
  const estEl = idx === 0 ? inlineEstimate : modalEstimate;
  form.addEventListener("change", () => updateEstimate(form, estEl));
  updateEstimate(form, estEl);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const svc = ALL_SERVICES.find((s) => s.id === form.service.value);
    const total = updateEstimate(form, estEl);
    const dogName = form.dogName.value.trim();
    const dateVal = form.date.value;
    const code = `HH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    confirmSummary.innerHTML = `We received your request for <strong>${dogName}</strong> — <em>${svc.name}</em> on <strong>${dateVal}</strong>. Estimated total: <strong>${formatINR(total)}</strong>.`;
    confirmCode.textContent = code;

    closeBookingModal();
    confirmModal.hidden = false;
    document.body.style.overflow = "hidden";
    form.reset();
    form.date.value = tomorrow;
    form.service.value = "full-groom";
    form.size.value = "medium";
    updateEstimate(form, estEl);
  });
});

function openBookingModal(serviceId) {
  if (serviceId) {
    modalForm.service.value = serviceId;
  }
  updateEstimate(modalForm, modalEstimate);
  bookingModal.hidden = false;
  document.body.style.overflow = "hidden";
  mobileNav.classList.remove("open");
}

function closeBookingModal() {
  bookingModal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-open-booking]").forEach((btn) => {
  btn.addEventListener("click", () => openBookingModal());
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeBookingModal);
});

document.querySelectorAll("[data-close-confirm]").forEach((el) => {
  el.addEventListener("click", () => {
    confirmModal.hidden = true;
    document.body.style.overflow = "";
  });
});

// Close modals on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeBookingModal();
    closeLightbox();
    confirmModal.hidden = true;
    document.body.style.overflow = "";
  }
});

/* ============================================================
   Newsletter Signup
   ============================================================ */
const newsletterForm = document.getElementById("newsletterForm");
const newsletterMsg = document.getElementById("newsletterMsg");

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!newsletterForm.reportValidity()) return;
  newsletterMsg.textContent = "Thanks for joining the Happy Hound family!";
  newsletterForm.reset();
});
