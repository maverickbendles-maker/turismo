// script-optimized.js
// Versión optimizada y unificada del script compartido
// - Elimina duplicaciones
// - Unifica DOMContentLoaded
// - Validaciones de existencia de elementos
// - Intervalos ajustados para rendimiento

(function () {
  'use strict';

  // Configuración (ajustar según necesidad)
  const GALLERY_INTERVAL = 5000;       // ms
  const BUBBLE_INTERVAL = 800;         // ms
  const FISH_INTERVAL = 3000;          // ms
  const PARTICLE_INTERVAL = 400;       // ms
  const PARTICLE_COUNT = 30;

  /* ==========================
     Utilidades
     ==========================
  */
  const q = (sel, ctx = document) => ctx.querySelector(sel);
  const qa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ==========================
     Navegación móvil
     ==========================
  */
  function initMobileNav() {
    const mobileMenu = q('.mobile-menu');
    const navLinks = q('.nav-links');
    if (!mobileMenu || !navLinks) return;

    mobileMenu.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  /* ==========================
     Header scroll
     ==========================
  */
  function initHeaderScroll() {
    const header = q('#header');
    if (!header) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) header.classList.add('header-scrolled');
      else header.classList.remove('header-scrolled');
    });
  }

  /* ==========================
     Pestañas (tabs)
     ==========================
  */
  function initTabs() {
    const tabBtns = qa('.tab-btn');
    const tabContents = qa('.tab-content');
    if (!tabBtns.length || !tabContents.length) return;

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        const target = q(`#${tabId}-content`);
        if (target) target.classList.add('active');
      });
    });
  }

  /* ==========================
     Galería de imágenes
     ==========================
  */
  function initGallery() {
    const slides = qa('.gallery-slide');
    const prevBtn = q('.gallery-btn.prev');
    const nextBtn = q('.gallery-btn.next');
    const dots = qa('.gallery-dot');
    if (!slides.length || !dots.length || !prevBtn || !nextBtn) return;

    let current = 0;
    const total = slides.length;

    function show(index) {
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      slides[index].classList.add('active');
      dots[index].classList.add('active');
    }

    function next() { current = (current + 1) % total; show(current); }
    function prev() { current = (current - 1 + total) % total; show(current); }

    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    dots.forEach((dot, i) => dot.addEventListener('click', () => { current = i; show(i); }));

    // Intervalo automático (se limpia si el usuario interactúa)
    let interval = setInterval(next, GALLERY_INTERVAL);

    const userInteract = () => {
      clearInterval(interval);
      interval = setInterval(next, GALLERY_INTERVAL);
    };

    [nextBtn, prevBtn, ...dots].forEach(el => el.addEventListener('click', userInteract));

    // Mostrar primer slide
    show(0);
  }

  /* ==========================
     Partículas hero (creación inicial)
     ==========================
  */
  function createHeroParticles() {
    const container = q('#particles');
    if (!container) return;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');

      const size = Math.random() * 10 + 5;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      const duration = Math.random() * 20 + 10;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${Math.random() * 5}s`;

      container.appendChild(particle);
    }
  }

  /* ==========================
     Animaciones acuáticas (burbujas, peces y partículas continuas)
     ==========================
  */
  function initAquaticAnimations() {
    const aquatic = q('#aquatic-animation');
    const particlesContainer = q('#particles');
    if (!aquatic && !particlesContainer) return;

    function createBubble() {
      if (!aquatic) return;
      const bubble = document.createElement('div');
      bubble.classList.add('bubble');
      const size = Math.random() * 40 + 10;
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.left = `${Math.random() * 100}%`;
      const duration = Math.random() * 10 + 5;
      bubble.style.animationDuration = `${duration}s`;
      bubble.style.animationDelay = `${Math.random() * 5}s`;
      aquatic.appendChild(bubble);
      setTimeout(() => bubble.remove(), (duration + 5) * 1000);
    }

    function createFish() {
      if (!aquatic) return;
      const fish = document.createElement('div');
      fish.classList.add('fish');

      const fishBody = document.createElement('div'); fishBody.classList.add('fish-body');
      const fishTail = document.createElement('div'); fishTail.classList.add('fish-tail');
      const fishEye = document.createElement('div'); fishEye.classList.add('fish-eye');
      const fishFin = document.createElement('div'); fishFin.classList.add('fish-fin');

      fishBody.appendChild(fishTail);
      fishBody.appendChild(fishEye);
      fishBody.appendChild(fishFin);
      fish.appendChild(fishBody);

      fish.style.top = `${Math.random() * 80 + 10}%`;
      const duration = Math.random() * 20 + 10;
      fish.style.animationDuration = `${duration}s`;

      const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
      const c = colors[Math.floor(Math.random() * colors.length)];
      fishBody.style.backgroundColor = c;
      fishTail.style.borderLeftColor = c;
      fishFin.style.borderBottomColor = c;

      const scale = Math.random() * 0.5 + 0.7;
      fish.style.transform = `scale(${scale})`;

      aquatic.appendChild(fish);
      setTimeout(() => fish.remove(), duration * 1000 + 1000);
    }

    function createParticle() {
      if (!particlesContainer) return;
      const p = document.createElement('div');
      p.classList.add('particle');
      const size = Math.random() * 6 + 2;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${Math.random() * 100}%`;
      const duration = Math.random() * 10 + 10;
      p.style.animationDuration = `${duration}s`;
      p.style.animationDelay = `${Math.random() * 5}s`;
      particlesContainer.appendChild(p);
      setTimeout(() => p.remove(), (duration + 5) * 1000);
    }

    // Intervalos controlados
    setInterval(createBubble, BUBBLE_INTERVAL);
    setInterval(createFish, FISH_INTERVAL);
    setInterval(createParticle, PARTICLE_INTERVAL);

    // Crear algunos elementos iniciales
    for (let i = 0; i < 10; i++) setTimeout(createBubble, i * 200);
    for (let i = 0; i < 3; i++) setTimeout(createFish, i * 500);
    for (let i = 0; i < 30; i++) setTimeout(createParticle, i * 50);
  }

  /* ==========================
     Animación reveal al hacer scroll
     ==========================
  */
  function initScrollReveal() {
    const elements = qa('.hidden');
    if (!elements.length) return;

    function check() {
      const windowHeight = window.innerHeight;
      elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < windowHeight - 100) el.classList.add('visible');
      });
    }

    check();
    window.addEventListener('scroll', check);
  }

  /* ==========================
     Mapa con Leaflet (inicialización y markers personalizados)
     ==========================
  */
  function initMap() {
    const mapEl = q('#map');
    if (!mapEl || typeof L === 'undefined') return;

    const map = L.map('map').setView([12.0, -83.75], 8);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    const destinations = [
      {
        name: 'Bluefields', coords: [12.013, -83.764],
        image: '/src/img/blufield.jpg',
        description: 'Capital cultural del Caribe Sur con vibrante cultura garífuna y creole'
      },
      { name: 'Corn Island', coords: [12.173, -83.041], image: '/src/img/MUELLE-CORN.webp', description: 'Playas paradisíacas y excelentes oportunidades para buceo' },
      { name: 'Laguna de Perlas', coords: [12.35, -83.67], image: '/src/img/puerto cabeza.jpg', description: 'Comunidades miskitas y experiencias de pesca artesanal' },
      { name: 'Bilwi (Puerto Cabezas)', coords: [14.033, -83.383], image: '/src/img/puerto cabeza.jpg', description: 'Capital cultural miskita con vibrantes festivales y artesanías' },
      { name: 'Cayos Miskitos', coords: [14.4, -82.8], image: '/src/img/449 Cayos Miskitos-San Andrés and Providencia moist forests - Luis Barreto.avif', description: 'Biodiversidad marina excepcional y avistamiento de tortugas' }
    ];

    destinations.forEach(dest => {
      const customIcon = L.divIcon({
        html: `<div style="background-image: url('${dest.image}'); background-size: cover; width: 40px; height: 40px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
        className: 'custom-marker',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
      });

      L.marker(dest.coords, { icon: customIcon })
        .addTo(map)
        .bindPopup(`
          <div style="width: 250px;">
            <img src="${dest.image}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; margin-bottom: 10px;">
            <h3 style="margin: 0 0 5px 0; color: var(--azul-profundo);">${dest.name}</h3>
            <p style="margin: 0; color: #666;">${dest.description}</p>
            <a href="#contact" style="display: inline-block; margin-top: 10px; padding: 5px 10px; background: var(--turquesa); color: white; text-decoration: none; border-radius: 3px; font-size: 0.9rem;">Reservar tour</a>
          </div>
        `);
    });
  }

  /* ==========================
     Chatbot simple (respuestas por palabras clave)
     ==========================
  */
  function initChatbot() {
    const chatbotToggle = q('#chatbotToggle');
    const chatbotContainer = q('#chatbotContainer');
    const chatbotClose = q('#chatbotClose');
    const messages = q('#chatbotMessages');
    const input = q('#chatbotInput');
    const send = q('#chatbotSend');
    if (!chatbotToggle || !chatbotContainer || !messages || !input || !send) return;

    chatbotToggle.addEventListener('click', () => { chatbotContainer.style.display = 'flex'; });
    chatbotClose.addEventListener('click', () => { chatbotContainer.style.display = 'none'; });

    function addMessage(text, isUser = false) {
      const div = document.createElement('div');
      div.classList.add('message', isUser ? 'user-message' : 'bot-message');
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function getResponse(msg) {
      const m = msg.toLowerCase();
      if (m.includes('precio') || m.includes('costo')) return 'Nuestros paquetes turísticos comienzan desde $250. ¿Te gustaría más información?';
      if (m.includes('disponibilidad') || m.includes('fecha')) return 'Tenemos disponibilidad durante todo el año. ¿Para qué fecha estás interesado?';
      if (m.includes('reserva') || m.includes('reservar')) return 'Puedes reservar vía formulario o llamarnos al +505 1234 5678. ¿Te ayudo con un paquete?';
      if (m.includes('hotel') || m.includes('alojamiento')) return 'Ofrecemos opciones desde eco-lodges hasta hoteles de lujo. ¿Qué prefieres?';
      return 'Gracias por tu mensaje. Un agente se pondrá en contacto pronto. ¿Necesitas información sobre destinos o paquetes?';
    }

    function handleSend() {
      const text = input.value.trim();
      if (!text) return;
      addMessage(text, true);
      input.value = '';
      setTimeout(() => addMessage(getResponse(text)), 800);
    }

    send.addEventListener('click', handleSend);
    input.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });
  }

  /* ==========================
     Modal de reserva de hotel
     ==========================
  */
  function initHotelModal() {
    const hotelModal = q('#hotelModal');
    const modalClose = q('#modalClose');
    const reserveButtons = qa('.hotel-reserve');
    const hotelNameInput = q('#hotel-name');
    const form = q('#hotel-reservation-form');
    if (!hotelModal || !modalClose || !reserveButtons.length || !hotelNameInput || !form) return;

    reserveButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-hotel') || '';
        hotelNameInput.value = name;
        hotelModal.style.display = 'flex';
      });
    });

    modalClose.addEventListener('click', () => { hotelModal.style.display = 'none'; });
    window.addEventListener('click', (e) => { if (e.target === hotelModal) hotelModal.style.display = 'none'; });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('¡Gracias por tu reserva! Nos pondremos en contacto pronto para confirmar.');
      hotelModal.style.display = 'none';
      form.reset();
    });
  }

  /* ==========================
     Formulario general de reservas (contact/reservation)
     ==========================
  */
  function initReservationForm() {
    const form = q('#reservation-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('¡Gracias por tu interés! Nos pondremos en contacto contigo pronto para confirmar los detalles de tu reserva.');
      this.reset();
    });
  }

  /* ==========================
     Inicialización general al cargar el DOM
     ==========================
  */
  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initHeaderScroll();
    initTabs();
    initGallery();
    createHeroParticles();
    initAquaticAnimations();
    initScrollReveal();
    initMap();
    initChatbot();
    initHotelModal();
    initReservationForm();
  });

})();
