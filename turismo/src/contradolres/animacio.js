  // Animaciones de burbujas y peces
        document.addEventListener('DOMContentLoaded', function() {
            const aquaticContainer = document.getElementById('aquatic-animation');
            const particlesContainer = document.getElementById('particles');
            
            // Crear burbujas
            function createBubble() {
                const bubble = document.createElement('div');
                bubble.classList.add('bubble');
                
                // Tamaño aleatorio entre 10px y 50px
                const size = Math.random() * 40 + 10;
                bubble.style.width = `${size}px`;
                bubble.style.height = `${size}px`;
                
                // Posición horizontal aleatoria
                const left = Math.random() * 100;
                bubble.style.left = `${left}%`;
                
                // Duración de la animación entre 5 y 15 segundos
                const duration = Math.random() * 10 + 5;
                bubble.style.animationDuration = `${duration}s`;
                
                // Retraso inicial aleatorio
                const delay = Math.random() * 5;
                bubble.style.animationDelay = `${delay}s`;
                
                aquaticContainer.appendChild(bubble);
                
                // Eliminar la burbuja después de que termine la animación
                setTimeout(() => {
                    if (bubble.parentNode) {
                        bubble.parentNode.removeChild(bubble);
                    }
                }, (duration + delay) * 1000);
            }
            
            // Crear peces
            function createFish() {
                const fish = document.createElement('div');
                fish.classList.add('fish');
                
                // Crear cuerpo del pez
                const fishBody = document.createElement('div');
                fishBody.classList.add('fish-body');
                
                // Crear cola del pez
                const fishTail = document.createElement('div');
                fishTail.classList.add('fish-tail');
                
                // Crear ojo del pez
                const fishEye = document.createElement('div');
                fishEye.classList.add('fish-eye');
                
                // Crear aleta del pez
                const fishFin = document.createElement('div');
                fishFin.classList.add('fish-fin');
                
                // Ensamblar el pez
                fishBody.appendChild(fishTail);
                fishBody.appendChild(fishEye);
                fishBody.appendChild(fishFin);
                fish.appendChild(fishBody);
                
                // Posición vertical aleatoria
                const top = Math.random() * 80 + 10;
                fish.style.top = `${top}%`;
                
                // Duración de la animación entre 10 y 30 segundos
                const duration = Math.random() * 20 + 10;
                fish.style.animationDuration = `${duration}s`;
                
                // Color aleatorio para el pez
                const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
                const randomColor = colors[Math.floor(Math.random() * colors.length)];
                fishBody.style.backgroundColor = randomColor;
                fishTail.style.borderLeftColor = randomColor;
                fishFin.style.borderBottomColor = randomColor;
                
                // Tamaño aleatorio
                const scale = Math.random() * 0.5 + 0.7;
                fish.style.transform = `scale(${scale})`;
                
                aquaticContainer.appendChild(fish);
                
                // Eliminar el pez después de que termine la animación
                setTimeout(() => {
                    if (fish.parentNode) {
                        fish.parentNode.removeChild(fish);
                    }
                }, duration * 1000);
            }
            
            // Crear partículas para la sección hero
            function createParticle() {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                // Tamaño aleatorio entre 2px y 8px
                const size = Math.random() * 6 + 2;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                
                // Posición horizontal aleatoria
                const left = Math.random() * 100;
                particle.style.left = `${left}%`;
                
                // Duración de la animación entre 10 y 20 segundos
                const duration = Math.random() * 10 + 10;
                particle.style.animationDuration = `${duration}s`;
                
                // Retraso inicial aleatorio
                const delay = Math.random() * 5;
                particle.style.animationDelay = `${delay}s`;
                
                particlesContainer.appendChild(particle);
                
                // Eliminar la partícula después de que termine la animación
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, (duration + delay) * 1000);
            }
            
            // Crear burbujas continuamente
            setInterval(createBubble, 500);
            
            // Crear peces continuamente
            setInterval(createFish, 3000);
            
            // Crear partículas continuamente
            setInterval(createParticle, 200);
            
            // Crear algunas burbujas, peces y partículas iniciales
            for (let i = 0; i < 20; i++) {
                setTimeout(createBubble, i * 100);
            }
            
            for (let i = 0; i < 5; i++) {
                setTimeout(createFish, i * 500);
            }
            
            for (let i = 0; i < 50; i++) {
                setTimeout(createParticle, i * 50);
            }
            
            // Navegación móvil
            const mobileMenu = document.querySelector('.mobile-menu');
            const navLinks = document.querySelector('.nav-links');
            
            mobileMenu.addEventListener('click', function() {
                navLinks.classList.toggle('active');
            });
            
            // Cambio de pestañas en destinos
            const tabBtns = document.querySelectorAll('.tab-btn');
            const tabContents = document.querySelectorAll('.tab-content');
            
            tabBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    // Remover clase active de todos los botones y contenidos
                    tabBtns.forEach(b => b.classList.remove('active'));
                    tabContents.forEach(c => c.classList.remove('active'));
                    
                    // Agregar clase active al botón clickeado
                    this.classList.add('active');
                    
                    // Mostrar el contenido correspondiente
                    const tabId = this.getAttribute('data-tab');
                    document.getElementById(tabId).classList.add('active');
                });
            });
            
            // Galería de imágenes
            const slides = document.querySelectorAll('.gallery-slide');
            const dots = document.querySelectorAll('.gallery-dot');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            let currentSlide = 0;
            
            function showSlide(n) {
                slides.forEach(slide => slide.classList.remove('active'));
                dots.forEach(dot => dot.classList.remove('active'));
                
                currentSlide = (n + slides.length) % slides.length;
                
                slides[currentSlide].classList.add('active');
                dots[currentSlide].classList.add('active');
            }
            
            prevBtn.addEventListener('click', function() {
                showSlide(currentSlide - 1);
            });
            
            nextBtn.addEventListener('click', function() {
                showSlide(currentSlide + 1);
            });
            
            dots.forEach((dot, index) => {
                dot.addEventListener('click', function() {
                    showSlide(index);
                });
            });
            
            // Cambio automático de slides cada 5 segundos
            setInterval(function() {
                showSlide(currentSlide + 1);
            }, 5000);
            
            // Chatbot
            const chatbotToggle = document.querySelector('.chatbot-toggle');
            const chatbotContainer = document.querySelector('.chatbot-container');
            const chatbotClose = document.querySelector('.chatbot-close');
            
            chatbotToggle.addEventListener('click', function() {
                chatbotContainer.style.display = 'flex';
            });
            
            chatbotClose.addEventListener('click', function() {
                chatbotContainer.style.display = 'none';
            });
            
            // Efecto de scroll en el header
            window.addEventListener('scroll', function() {
                const header = document.getElementById('header');
                if (window.scrollY > 100) {
                    header.classList.add('header-scrolled');
                } else {
                    header.classList.remove('header-scrolled');
                }
                
                // Animación de aparición al hacer scroll
                const elements = document.querySelectorAll('.hidden');
                elements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const windowHeight = window.innerHeight;
                    
                    if (elementTop < windowHeight - 100) {
                        element.classList.add('visible');
                    }
                });
            });
            
            // Inicializar elementos ocultos
            const hiddenElements = document.querySelectorAll('.card, .destination-card, .package-card, .blog-card, .hotel-card');
            hiddenElements.forEach(element => {
                element.classList.add('hidden');
            });
            
            // Simular mapa (en un caso real, aquí integrarías Google Maps o similar)
            const mapContainer = document.getElementById('map');
            mapContainer.innerHTML = `
                <div style="width:100%; height:100%; background:linear-gradient(to bottom, #1e5799, #207cca); display:flex; justify-content:center; align-items:center; color:white; font-size:1.2rem;">
                    <div style="text-align:center;">
                        <i class="fas fa-map-marker-alt" style="font-size:3rem; margin-bottom:1rem;"></i>
                        <p>Mapa interactivo</p>
                        <p>Av. del Mar 123, Barcelona</p>
                    </div>
                </div>
            `;
        });