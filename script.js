// =========================================
// JAVIER VILORIA — PORTAFOLIO
// script.js — Semana 3: JavaScript interactivo
// =========================================

// ─── 1. Mensaje de bienvenida en pantalla ───────────────────────────────────
(function showWelcome() {
  const welcome = document.createElement('div');
  welcome.id = 'welcome-toast';
  welcome.textContent = '👋 Bienvenido al portafolio de Javier Viloria';
  Object.assign(welcome.style, {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    background: '#c8f135',
    color: '#0b0c0e',
    fontFamily: 'Syne, sans-serif',
    fontWeight: '700',
    fontSize: '0.88rem',
    padding: '0.85rem 1.4rem',
    borderRadius: '8px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
    zIndex: '9999',
    transform: 'translateY(80px)',
    opacity: '0',
    transition: 'transform 0.5s ease, opacity 0.5s ease',
  });
  document.body.appendChild(welcome);

  // Aparece después de 600ms
  setTimeout(() => {
    welcome.style.transform = 'translateY(0)';
    welcome.style.opacity = '1';
  }, 600);

  // Desaparece después de 4s
  setTimeout(() => {
    welcome.style.transform = 'translateY(80px)';
    welcome.style.opacity = '0';
    setTimeout(() => welcome.remove(), 500);
  }, 4000);
})();


// ─── 2. Menú de navegación móvil ────────────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const mainNav   = document.querySelector('.main-nav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', function () {
    mainNav.classList.toggle('open');
    // Cambia el ícono del botón al abrir/cerrar
    navToggle.textContent = mainNav.classList.contains('open') ? '✕' : '☰';
  });

  // Cierra el menú al hacer clic en un enlace
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.textContent = '☰';
    });
  });
}


// ─── 3. Cambiar texto de un párrafo al hacer clic en un botón ───────────────
// Este botón se inyecta dinámicamente en la sección "Sobre mí"
(function addTextToggle() {
  const sobreSection = document.getElementById('sobre-mi');
  if (!sobreSection) return;

  const messages = [
    'Hola, soy <strong>Javier Viloria</strong>, desarrollador web apasionado por crear interfaces limpias y funcionales. Me enfoco en el desarrollo front-end con HTML semántico, CSS moderno y JavaScript interactivo.',
    '💡 Dato curioso: escribo mejor código con música de fondo. Mi stack favorito es HTML + CSS + JS vanilla, pero siempre estoy explorando nuevas herramientas.',
    '🚀 Meta 2025: construir al menos 5 proyectos reales y seguir aprendiendo frameworks modernos. ¡El aprendizaje nunca para!',
  ];
  let current = 0;

  const toggleBtn = document.createElement('button');
  toggleBtn.textContent = '🔄 Más sobre mí';
  toggleBtn.className = 'btn-primary';
  toggleBtn.style.marginTop = '1.25rem';
  toggleBtn.style.fontSize = '0.82rem';

  const sobreText = sobreSection.querySelector('.sobre-text');
  const firstParagraph = sobreText ? sobreText.querySelector('p') : null;

  if (sobreText && firstParagraph) {
    sobreText.appendChild(toggleBtn);

    // Al hacer clic cambia el contenido del párrafo (interacción JS)
    toggleBtn.addEventListener('click', function () {
      current = (current + 1) % messages.length;
      firstParagraph.innerHTML = messages[current];

      // Efecto visual al cambiar
      firstParagraph.style.transition = 'opacity 0.3s ease';
      firstParagraph.style.opacity = '0';
      setTimeout(() => { firstParagraph.style.opacity = '1'; }, 50);
    });
  }
})();


// ─── 4. Formulario de contacto — efecto dinámico al enviar ──────────────────
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm && formFeedback) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Previene recarga de página

    const nombre = document.getElementById('nombre').value.trim();

    // Muestra mensaje de éxito dinámico
    formFeedback.textContent = `✅ ¡Gracias, ${nombre}! Tu mensaje fue enviado correctamente.`;
    formFeedback.style.animation = 'none';

    // Pequeña animación de entrada para el feedback
    requestAnimationFrame(() => {
      formFeedback.style.transition = 'opacity 0.4s ease';
      formFeedback.style.opacity = '0';
      requestAnimationFrame(() => {
        formFeedback.style.opacity = '1';
      });
    });

    // Resetea el formulario después de 2s
    setTimeout(() => {
      contactForm.reset();
      setTimeout(() => {
        formFeedback.textContent = '';
      }, 3000);
    }, 2000);
  });
}


// ─── 5. Botón "mostrar/ocultar" proyectos adicionales (efecto dinámico) ──────
(function addToggleProjects() {
  const proyectosSection = document.getElementById('proyectos');
  if (!proyectosSection) return;

  const grid = proyectosSection.querySelector('.projects-grid');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.project-card'));
  // Oculta las últimas 2 tarjetas inicialmente
  if (cards.length > 2) {
    cards.slice(2).forEach(card => {
      card.style.display = 'none';
    });

    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = '➕ Ver más proyectos';
    toggleBtn.className = 'btn-primary';
    toggleBtn.style.marginTop = '2rem';
    toggleBtn.style.display = 'block';

    proyectosSection.appendChild(toggleBtn);

    let expanded = false;

    toggleBtn.addEventListener('click', function () {
      expanded = !expanded;
      cards.slice(2).forEach(card => {
        card.style.display = expanded ? 'flex' : 'none';
        if (expanded) {
          // Animación de aparición
          card.style.opacity = '0';
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.transform = 'translateY(20px)';
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        }
      });
      // Cambia el texto del botón dinámicamente
      toggleBtn.textContent = expanded ? '➖ Ver menos' : '➕ Ver más proyectos';
    });
  }
})();


// ─── 6. Scroll suave: resalta el enlace activo en la nav ────────────────────
(function activeNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav a');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.style.color = 'var(--color-accent)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(sec => observer.observe(sec));
})();
