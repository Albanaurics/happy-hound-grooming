/* =========================================================
   Happy Hound — Interactive Behavior
   ========================================================= */

const PRICING_TABLE = {
  small: {
    wash:   { price: 999,  duration: '~60 min' },
    full:   { price: 1599, duration: '~110 min' },
    deshed: { price: 1299, duration: '~90 min' },
    puppy:  { price: 799,  duration: '~45 min' },
  },
  medium: {
    wash:   { price: 1299, duration: '~75 min' },
    full:   { price: 1999, duration: '~125 min' },
    deshed: { price: 1699, duration: '~105 min' },
    puppy:  { price: 799,  duration: '~45 min' },
  },
  large: {
    wash:   { price: 1699, duration: '~90 min' },
    full:   { price: 2599, duration: '~145 min' },
    deshed: { price: 2199, duration: '~120 min' },
    puppy:  { price: 799,  duration: '~45 min' },
  },
  xl: {
    wash:   { price: 1999, duration: '~105 min' },
    full:   { price: 3199, duration: '~165 min' },
    deshed: { price: 2699, duration: '~140 min' },
    puppy:  { price: 799,  duration: '~45 min' },
  },
};

function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

const SERVICE_KEY_MAP = {
  'The Fresh Wash': 'wash',
  'The Signature Groom': 'full',
  'De-Shed & Revival': 'deshed',
  'Puppy’s First Spa': 'puppy',
};

let currentSize = 'small';

/* --- Sticky header subtle border on scroll --- */
const header = document.querySelector('.site-header');
const updateHeaderState = () => {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 12);
};
window.addEventListener('scroll', updateHeaderState, { passive: true });
updateHeaderState();

/* --- Mobile / Tablet Navigation Drawer --- */
const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const mobileNav = document.getElementById('mobileNav');
const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');

function openMobileMenu() {
  mobileNav.hidden = false;
  mobileNavBackdrop.hidden = false;
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.classList.add('no-scroll');
}

function closeMobileMenu() {
  mobileNav.hidden = true;
  mobileNavBackdrop.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('no-scroll');
}

menuToggle?.addEventListener('click', openMobileMenu);
menuClose?.addEventListener('click', closeMobileMenu);
mobileNavBackdrop?.addEventListener('click', closeMobileMenu);

mobileNav?.querySelectorAll('a, button[data-open-booking]').forEach((el) => {
  el.addEventListener('click', closeMobileMenu);
});

/* --- Dynamic Size-Based Pricing Tabs --- */
const sizeTabs = document.querySelectorAll('.size-tab');
const priceEls = document.querySelectorAll('[data-price]');
const durationEls = document.querySelectorAll('[data-duration]');

function setDogSize(size) {
  if (!PRICING_TABLE[size]) return;
  currentSize = size;

  sizeTabs.forEach((tab) => {
    const isActive = tab.dataset.size === size;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  priceEls.forEach((el) => {
    const key = el.dataset.price;
    const rate = PRICING_TABLE[size][key].price;
    el.textContent = formatINR(rate);
    el.classList.remove('pop');
    void el.offsetWidth; // trigger gentle reflow for pop animation
    el.classList.add('pop');
    setTimeout(() => el.classList.remove('pop'), 260);
  });

  durationEls.forEach((el) => {
    const key = el.dataset.duration;
    el.textContent = PRICING_TABLE[size][key].duration;
  });

  const modalSize = document.getElementById('bookingSize');
  if (modalSize) {
    modalSize.value = size;
    updateModalEstimate();
  }
}

sizeTabs.forEach((tab) => {
  tab.addEventListener('click', () => setDogSize(tab.dataset.size));
});

/* --- FAQ Accordion --- */
document.querySelectorAll('.faq-item').forEach((item) => {
  const trigger = item.querySelector('.faq-trigger');
  const panel = item.querySelector('.faq-panel');

  trigger?.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Close other items for a tidy accordion
    document.querySelectorAll('.faq-item.open').forEach((openItem) => {
      openItem.classList.remove('open');
      openItem.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      const openPanel = openItem.querySelector('.faq-panel');
      if (openPanel) openPanel.hidden = true;
    });

    if (!isOpen) {
      item.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
    }
  });
});

/* --- Booking Modal --- */
const bookingModal = document.getElementById('bookingModal');
const closeModalBtn = document.getElementById('closeModal');
const doneBookingBtn = document.getElementById('doneBookingBtn');
const bookingForm = document.getElementById('bookingForm');
const bookingServiceSelect = document.getElementById('bookingService');
const bookingSizeSelect = document.getElementById('bookingSize');
const SERVICE_WHY_MAP = {
  wash:   'Covers double organic oatmeal bath, warm fluff hand-dry, ear cleaning, nail trim, and botanical mist.',
  full:   'Includes a full bath & blowout plus custom hand-scissored haircut, sanitary tidy, blueberry facial, and paw balm.',
  deshed: 'Uses undercoat release soak, quiet high-velocity blowout, and deep carding to reduce shedding by up to 80%.',
  puppy:  'Flat intro rate for pups under 6 months — slow tearless bath, sound desensitization, mini-tidy, and keepsake photo.',
};

const SIZE_LABELS = {
  small:  'Small (< 20 lbs)',
  medium: 'Medium (20–50 lbs)',
  large:  'Large (50–80 lbs)',
  xl:     'XL (80+ lbs)',
};

const SIZE_WHY_MAP = {
  small:  'Quickest appointment slot with standard product use.',
  medium: 'Extra shampoo, brushing, and quiet drying time for medium coats.',
  large:  'Longer one-on-one session, additional organic shampoo, and thorough undercoat drying.',
  xl:     'Dedicated extended slot for heavy/giant coats, extra botanical products, and comfort breaks.',
};

const modalEstimate = document.getElementById('modalEstimate');
const breakdownList = document.getElementById('breakdownList');
const breakdownDuration = document.getElementById('breakdownDuration');
const breakdownWhy = document.getElementById('breakdownWhy');
const addonCheckboxes = document.querySelectorAll('#modalAddons input[type="checkbox"]');
const bookingFormView = document.getElementById('bookingFormView');
const bookingSuccessView = document.getElementById('bookingSuccessView');
const successSummary = document.getElementById('successSummary');
const formError = document.getElementById('formError');
const preferredDateInput = document.getElementById('preferredDate');

// Set minimum selectable date to today
if (preferredDateInput) {
  const today = new Date();
  const iso = today.toISOString().split('T')[0];
  preferredDateInput.min = iso;
}

function getSelectedAddons() {
  return Array.from(addonCheckboxes)
    .filter((cb) => cb.checked)
    .map((cb) => ({ name: cb.value, price: Number(cb.dataset.price) || 0 }));
}

function updateModalEstimate() {
  if (!bookingServiceSelect || !bookingSizeSelect || !modalEstimate) return;
  const serviceName = bookingServiceSelect.value;
  const serviceKey = SERVICE_KEY_MAP[serviceName] || 'full';
  const sizeKey = bookingSizeSelect.value || 'small';
  const baseEntry = PRICING_TABLE.small[serviceKey];
  const sizedEntry = PRICING_TABLE[sizeKey]?.[serviceKey] ?? baseEntry;
  const sizeExtra = sizedEntry.price - baseEntry.price;
  const addons = getSelectedAddons();
  const addonsTotal = addons.reduce((sum, item) => sum + item.price, 0);
  const total = sizedEntry.price + addonsTotal;

  modalEstimate.textContent = formatINR(total);
  if (breakdownDuration) {
    breakdownDuration.textContent = sizedEntry.duration;
  }

  if (breakdownList) {
    const rows = [];
    const baseLabel = serviceKey === 'puppy'
      ? `${serviceName} (flat intro rate)`
      : `${serviceName} (Small base)`;
    rows.push(`<li><span>${baseLabel}</span><span>${formatINR(baseEntry.price)}</span></li>`);

    if (sizeExtra > 0) {
      rows.push(`<li><span>Size &amp; coat time (${SIZE_LABELS[sizeKey]})</span><span>+${formatINR(sizeExtra)}</span></li>`);
    }

    addons.forEach((addon) => {
      rows.push(`<li><span>${addon.name}</span><span>+${formatINR(addon.price)}</span></li>`);
    });

    breakdownList.innerHTML = rows.join('');
  }

  if (breakdownWhy) {
    const serviceNote = SERVICE_WHY_MAP[serviceKey] || '';
    const sizeNote = serviceKey === 'puppy' ? '' : ` ${SIZE_WHY_MAP[sizeKey] || ''}`;
    breakdownWhy.textContent = `Why this price? ${serviceNote}${sizeNote}`;
  }

  return { total, duration: sizedEntry.duration, addons };
}

function openBookingModal(preselectedService) {
  bookingFormView.hidden = false;
  bookingSuccessView.hidden = true;
  formError.hidden = true;

  if (preselectedService && bookingServiceSelect) {
    bookingServiceSelect.value = preselectedService;
  }
  if (bookingSizeSelect) {
    bookingSizeSelect.value = currentSize;
  }
  updateModalEstimate();

  bookingModal.hidden = false;
  document.body.classList.add('no-scroll');
  document.getElementById('ownerName')?.focus();
}

function closeBookingModal() {
  bookingModal.hidden = true;
  document.body.classList.remove('no-scroll');
}

document.querySelectorAll('[data-open-booking]').forEach((btn) => {
  btn.addEventListener('click', () => openBookingModal(btn.dataset.service));
});

closeModalBtn?.addEventListener('click', closeBookingModal);
doneBookingBtn?.addEventListener('click', closeBookingModal);

bookingModal?.addEventListener('click', (e) => {
  if (e.target === bookingModal) closeBookingModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!bookingModal.hidden) closeBookingModal();
    if (!mobileNav.hidden) closeMobileMenu();
  }
});

bookingServiceSelect?.addEventListener('change', updateModalEstimate);
bookingSizeSelect?.addEventListener('change', updateModalEstimate);
addonCheckboxes.forEach((cb) => cb.addEventListener('change', updateModalEstimate));

bookingForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const ownerName = document.getElementById('ownerName').value.trim();
  const dogName = document.getElementById('dogName').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = bookingServiceSelect.value;
  const dateVal = preferredDateInput?.value;

  if (!ownerName || !dogName || !phone) {
    formError.textContent = 'Please fill in your name, your pup’s name, and a phone number so we can confirm.';
    formError.hidden = false;
    return;
  }

  const summary = updateModalEstimate();
  const addonsNote = summary?.addons.length
    ? ` + ${summary.addons.map((a) => a.name).join(', ')}`
    : '';
  const totalText = summary ? ` (Est. total: ${formatINR(summary.total)})` : '';
  formError.hidden = true;
  const dateText = dateVal ? ` around ${dateVal}` : '';
  successSummary.textContent = `Thanks, ${ownerName}! We’ve noted a demo request for ${dogName}’s ${service}${addonsNote}${dateText}${totalText}. In a live client site, this would message ${phone} within 2 hours.`;
  bookingFormView.hidden = true;
  bookingSuccessView.hidden = false;
  bookingForm.reset();
  updateModalEstimate();
});

/* --- Scroll Reveal Observer --- */
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('visible'));
}

/* --- Dynamic Footer Year --- */
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
