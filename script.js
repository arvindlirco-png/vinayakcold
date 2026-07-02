document.addEventListener('DOMContentLoaded', () => {

  // --- Sticky Header ---
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Navigation Toggle ---
  const navToggle = document.getElementById('nav-menu-toggle');
  const navLinksContainer = document.getElementById('navbar-menu');

  navToggle.addEventListener('click', () => {
    if (navLinksContainer.style.display === 'flex') {
      navLinksContainer.style.display = '';
    } else {
      navLinksContainer.style.display = 'flex';
      navLinksContainer.style.flexDirection = 'column';
      navLinksContainer.style.position = 'absolute';
      navLinksContainer.style.top = 'var(--header-height)';
      navLinksContainer.style.left = '0';
      navLinksContainer.style.width = '100%';
      navLinksContainer.style.background = 'rgba(8, 13, 26, 0.95)';
      navLinksContainer.style.padding = '1.5rem';
      navLinksContainer.style.borderBottom = '1px solid var(--border-light)';
    }
  });

  // Close nav on link click in mobile view
  const navLinksList = document.querySelectorAll('.nav-link');
  navLinksList.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navLinksContainer.style.display = '';
      }
    });
  });

  // --- Active Nav Highlighting on Scroll (Scroll Spy) ---
  const sections = document.querySelectorAll('section');
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksList.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // --- Stat Counter Animations ---
  const countUp = (element, target, duration, suffix = '') => {
    let start = 0;
    const increment = target / (duration / 16); // ~60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        clearInterval(timer);
        element.textContent = Math.round(target).toLocaleString() + suffix;
      } else {
        element.textContent = Math.round(start).toLocaleString() + suffix;
      }
    }, 16);
  };

  const statsSection = document.getElementById('home');
  let countersTriggered = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersTriggered) {
        countersTriggered = true;
        countUp(document.getElementById('stat-capacity'), 20000, 1500, ' MT');
        countUp(document.getElementById('stat-chambers'), 5, 1200);
        countUp(document.getElementById('stat-humidity'), 95, 1000, '%');
      }
    });
  }, { threshold: 0.2 });

  statsObserver.observe(statsSection);

  // --- Live Status Fluctuation Simulator ---
  setInterval(() => {
    const liveTempEl = document.getElementById('live-temp');
    const liveHumidEl = document.getElementById('live-humidity');
    const liveCo2El = document.getElementById('live-co2');

    // Small fluctuations
    const newTemp = (3.1 + Math.random() * 0.3).toFixed(1);
    const newHumid = (92.0 + Math.random() * 1.5).toFixed(1);
    const newCo2 = Math.round(920 + Math.random() * 80);

    if (liveTempEl) liveTempEl.textContent = `${newTemp}°C`;
    if (liveHumidEl) liveHumidEl.textContent = `${newHumid}%`;
    if (liveCo2El) liveCo2El.textContent = `${newCo2} ppm`;
  }, 4000);

  // --- Potato Variety Storage Visualizer ---
  const varietyData = {
    seed: {
      title: 'Seed (Biyaran) Potato Preservation',
      tag: 'Seed (Biyaran) Potato',
      tagClass: 'seed',
      desc: 'Seed (Biyaran) Potatoes require low-temperature maintenance to suppress sprout development and preserve physiological age. Maintaining high relative humidity is vital to ensure zero weight loss, preserving the vitality of the seed for future sowing.',
      temp: 2.5, // range: 2-4
      humid: 95,  // range: 90-95
      co2: 900,   // target < 1000
      maxTemp: 15,
      maxCo2: 2500,
      rangeTemp: 'Target: 2°C to 4°C',
      rangeHumid: 'Target: 90% to 95%',
      rangeCo2: 'Limit: < 1000 ppm'
    },
    table: {
      title: 'Commercial Potato Storage',
      tag: 'Commercial',
      tagClass: 'table',
      desc: 'Table potatoes are stored for general food distribution. Storing at 3°C to 5°C keeps them fresh, firm, and sprout-free without inducing excess sugar accumulation. Proper humidity control guarantees excellent skin texture and minimum weight shrinkage.',
      temp: 4.0, // range: 3-5
      humid: 90,  // range: 85-90
      co2: 1200,  // target < 1500
      maxTemp: 15,
      maxCo2: 2500,
      rangeTemp: 'Target: 3°C to 5°C',
      rangeHumid: 'Target: 85% to 90%',
      rangeCo2: 'Limit: < 1500 ppm'
    },
    processing: {
      title: 'LR Variety Processing Potatoes',
      tag: 'Processing Grade',
      tagClass: 'processing',
      desc: 'LR Variety and other chipping potato varieties are stored at warmer temperatures (8°C to 10°C). This prevents cold-induced sweetening (starch turning to sugar), which causes chips to turn dark when fried. Sprouting is managed using CIPC sprout suppressants.',
      temp: 9.0, // range: 8-10
      humid: 88,  // range: 85-90
      co2: 1800,  // target < 2000
      maxTemp: 15,
      maxCo2: 2500,
      rangeTemp: 'Target: 8°C to 10°C',
      rangeHumid: 'Target: 85% to 90%',
      rangeCo2: 'Limit: < 2000 ppm'
    }
  };

  const updateGauge = (circleId, valueId, val, maxVal, unit) => {
    const circle = document.getElementById(circleId);
    const text = document.getElementById(valueId);
    if (!circle || !text) return;

    // Circle circumference is 282.7 (2 * PI * r, r=45)
    const circumference = 282.74;
    const percentage = Math.min(Math.max(val / maxVal, 0), 1);
    const strokeDashoffset = circumference - (percentage * circumference);

    circle.style.strokeDashoffset = strokeDashoffset;
    text.textContent = `${val}${unit}`;
  };

  const loadVarietyData = (key) => {
    const data = varietyData[key];
    if (!data) return;

    // Update texts
    document.getElementById('variety-title').textContent = data.title;
    document.getElementById('variety-desc').textContent = data.desc;
    
    const tagEl = document.getElementById('variety-tag-display');
    tagEl.textContent = data.tag;
    tagEl.className = `variety-tag ${data.tagClass}`;

    document.getElementById('temp-range-text').textContent = data.rangeTemp;
    document.getElementById('humid-range-text').textContent = data.rangeHumid;
    document.getElementById('co2-range-text').textContent = data.rangeCo2;

    // Update Gauges
    updateGauge('temp-progress', 'temp-val', data.temp, data.maxTemp, '°C');
    updateGauge('humid-progress', 'humid-val', data.humid, 100, '%');
    updateGauge('co2-progress', 'co2-val', data.co2, data.maxCo2, ' ppm');
  };

  // Tab switching events
  const tabContainer = document.getElementById('visualizer-tabs');
  const tabs = tabContainer.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const varietyKey = tab.getAttribute('data-variety');
      loadVarietyData(varietyKey);
    });
  });

  // Initialize gauges on Seed (Biyaran) Potato
  loadVarietyData('seed');

  // --- Chamber Capacity Simulator ---
  const chambersData = {
    1: 60,
    2: 60,
    3: 60,
    4: 60,
    5: 60
  };

  const chamberCaps = {
    1: 2500,
    2: 2500,
    3: 7500,
    4: 4000,
    5: 3500
  };

  const chamberBags = {
    1: 50000,
    2: 50000,
    3: 150000,
    4: 80000,
    5: 70000
  };

  let selectedChamberId = 1;
  const maxFacilityCapacity = 20000; // 20,000 MT

  const totalLoadText = document.getElementById('sim-active-fill');
  const utilizationText = document.getElementById('sim-percentage');
  const mainProgressBar = document.getElementById('sim-progress-bar');
  const sliderInput = document.getElementById('chamber-volume-slider');
  const sliderLabel = document.getElementById('slider-value-display');
  const selectorTitle = document.getElementById('sim-load-badge');
  const chamberBoxes = document.querySelectorAll('.chamber-box');

  const recalculateTotalCapacity = () => {
    let totalMT = 0;
    for (let chId in chambersData) {
      const percentage = chambersData[chId];
      const chamberLoadMT = (percentage / 100) * chamberCaps[chId];
      totalMT += chamberLoadMT;
    }

    const facilityUtilization = (totalMT / maxFacilityCapacity) * 100;

    totalLoadText.textContent = `${totalMT.toLocaleString()} MT`;
    utilizationText.textContent = `${Math.round(facilityUtilization)}%`;
    mainProgressBar.style.width = `${facilityUtilization}%`;
  };

  const updateChamberUI = (chId) => {
    const percentage = chambersData[chId];
    const mtValue = (percentage / 100) * chamberCaps[chId];
    const bagsValue = (percentage / 100) * chamberBags[chId];
    
    // Update individual chamber card
    const boxEl = document.querySelector(`.chamber-box[data-chamber="${chId}"]`);
    if (boxEl) {
      boxEl.setAttribute('data-fill', percentage);
      const textEl = document.getElementById(`ch-${chId}-text`);
      const barEl = document.getElementById(`ch-${chId}-bar`);
      
      if (textEl) textEl.textContent = `${percentage}% Full (${mtValue.toLocaleString()} MT / ${bagsValue.toLocaleString()} Bags)`;
      if (barEl) barEl.style.width = `${percentage}%`;
    }
  };

  // Chamber Box Clicks
  chamberBoxes.forEach(box => {
    box.addEventListener('click', () => {
      chamberBoxes.forEach(b => b.classList.remove('selected'));
      box.classList.add('selected');
      
      selectedChamberId = parseInt(box.getAttribute('data-chamber'));
      const currentFill = chambersData[selectedChamberId];
      
      // Update slider and label
      sliderInput.value = currentFill;
      const currentMT = (currentFill / 100) * chamberCaps[selectedChamberId];
      const currentBags = (currentFill / 100) * chamberBags[selectedChamberId];
      sliderLabel.textContent = `${currentFill}% (${currentMT.toLocaleString()} MT / ${currentBags.toLocaleString()} Bags)`;
      selectorTitle.textContent = `Storage Selected: Chamber ${selectedChamberId} (Capacity: ${chamberCaps[selectedChamberId].toLocaleString()} MT)`;
    });
  });

  // Slider Input Changes
  sliderInput.addEventListener('input', (e) => {
    const percentage = parseInt(e.target.value);
    chambersData[selectedChamberId] = percentage;

    // Update Selected UI
    const currentMT = (percentage / 100) * chamberCaps[selectedChamberId];
    const currentBags = (percentage / 100) * chamberBags[selectedChamberId];
    sliderLabel.textContent = `${percentage}% (${currentMT.toLocaleString()} MT / ${currentBags.toLocaleString()} Bags)`;

    // Update chamber visual box
    updateChamberUI(selectedChamberId);

    // Update total status
    recalculateTotalCapacity();
  });

  // Init total capacity calculations
  recalculateTotalCapacity();

  // --- Form submission handling ---
  const bookingForm = document.getElementById('storage-booking-form');
  const successOverlay = document.getElementById('form-success-message');
  const dismissBtn = document.getElementById('success-dismiss-btn');

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Verify fields
    const name = document.getElementById('farmer-name').value;
    const phone = document.getElementById('farmer-phone').value;
    const weight = document.getElementById('storage-weight').value;

    if (name.trim() !== '' && phone.trim() !== '' && weight > 0) {
      // Simulate booking submit success and animate
      successOverlay.classList.add('show');
    }
  });

  dismissBtn.addEventListener('click', () => {
    // Reset fields and hide success card
    bookingForm.reset();
    successOverlay.classList.remove('show');
  });

});
