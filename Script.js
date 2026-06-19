// ==============================
//  PIZZAFIRE — Script.js
// ==============================

document.addEventListener('DOMContentLoaded', () => {

  // --- HAMBURGER MENU ---
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    // Cerrar menú al hacer click en un enlace
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // --- PIZZA SELECTOR ---
  const pizzaOpts = document.querySelectorAll('.pizza-opt');
  let selectedPizza = 'Margarita';

  pizzaOpts.forEach(btn => {
    btn.addEventListener('click', () => {
      pizzaOpts.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedPizza = btn.dataset.pizza;
    });
  });

  // --- FORM SUBMIT ---
  const btnPedir   = document.getElementById('btnPedir');
  const msgDiv     = document.getElementById('form-message');
  const inputNombre  = document.getElementById('nombre');
  const inputCorreo  = document.getElementById('correo');
  const inputTelefono = document.getElementById('telefono');

  if (btnPedir) {
    btnPedir.addEventListener('click', () => {
      const nombre   = inputNombre.value.trim();
      const correo   = inputCorreo.value.trim();
      const telefono = inputTelefono.value.trim();

      // Validación
      if (!nombre || !correo || !telefono) {
        showMessage('Por favor completa todos los campos.', 'error');
        return;
      }

      if (!isValidEmail(correo)) {
        showMessage('Ingresa un correo electrónico válido.', 'error');
        return;
      }

      // Simular envío
      btnPedir.disabled = true;
      btnPedir.textContent = 'Procesando...';

      setTimeout(() => {
        showMessage(
          `¡Perfecto, ${nombre}! Tu pedido de ${selectedPizza} está en camino. 🍕`,
          'success'
        );
        btnPedir.textContent = '¡Pedido Enviado!';
        btnPedir.style.background = '#27ae60';

        // Reset después de 4s
        setTimeout(() => {
          inputNombre.value   = '';
          inputCorreo.value   = '';
          inputTelefono.value = '';
          btnPedir.disabled = false;
          btnPedir.textContent = '¡PEDIR AHORA!';
          btnPedir.style.background = '';
          pizzaOpts.forEach((b, i) => b.classList.toggle('active', i === 0));
          selectedPizza = 'Margarita';
          msgDiv.classList.add('hidden');
        }, 4000);
      }, 1200);
    });
  }

  function showMessage(text, type) {
    msgDiv.textContent = text;
    msgDiv.className   = `form-message ${type}`;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // --- SCROLL REVEAL ---
  const reveals = document.querySelectorAll(
    '.benefit-card, .menu-card, .hero-badge, .hero-title, .hero-subtitle, .hero-features'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity    = '1';
        entry.target.style.transform  = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
    // ==============================
// CREENFIT NUTRITION
// ==============================

document.addEventListener('DOMContentLoaded', () => {

    // ==========================
    // NAVEGACIÓN SPA
    // ==========================

    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {

        link.addEventListener('click', (e) => {

            e.preventDefault();

            const targetId = link.getAttribute('href');

            sections.forEach(section => {
                section.classList.remove('active');
            });

            navLinks.forEach(item => {
                item.classList.remove('active');
            });

            document.querySelector(targetId).classList.add('active');

            link.classList.add('active');

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

        });

    });

    // ==========================
    // FORMULARIO
    // ==========================

    const form = document.getElementById('leadForm');

    if (form) {

        form.addEventListener('submit', function(e) {

            e.preventDefault();

            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;

            if (!nombre || !email) {
                alert('Completa todos los campos');
                return;
            }

            alert(
                `¡Bienvenido ${nombre}! Tu registro fue realizado correctamente.`
            );

            form.reset();

        });

    }

    // ==========================
    // RELOJ EN TIEMPO REAL
    // ==========================

    const clockDisplay = document.getElementById('clock-display');

    function updateClock() {

        if (!clockDisplay) return;

        const now = new Date();

        const fecha = now.toLocaleDateString('es-PE');

        const hora = now.toLocaleTimeString('es-PE');

        clockDisplay.textContent = `${fecha} ${hora}`;
    }

    updateClock();

    setInterval(updateClock, 1000);

    // ==========================
    // CONTADOR DE VISITAS
    // ==========================

    const counterDisplay =
        document.getElementById('counter-display');

    let visits =
        localStorage.getItem('creenfit_visits');

    visits = visits ? parseInt(visits) + 1 : 1;

    localStorage.setItem(
        'creenfit_visits',
        visits
    );

    if (counterDisplay) {
        counterDisplay.textContent = visits;
    }

    // ==========================
    // ANIMACIÓN AL SCROLL
    // ==========================

    const animatedElements = document.querySelectorAll(
        '.info-card, .card, .blog-post, .resource-item'
    );

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = '1';

                    entry.target.style.transform =
                        'translateY(0)';

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.2
        }
    );

    animatedElements.forEach(el => {

        el.style.opacity = '0';

        el.style.transform =
            'translateY(30px)';

        el.style.transition =
            'all 0.6s ease';

        observer.observe(el);

    });

});
  });

});