// =============================
// Barbearia Prime - Scripts
// =============================

(function () {
  'use strict';

  // ---- Navegação mobile ----
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      const aberto = nav.classList.toggle('abrir');
      navToggle.setAttribute('aria-expanded', aberto);
    });

    // Fecha o menu ao clicar em um link
    document.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('abrir');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Animações ao rolar (Intersection Observer) ----
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px',
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });

  // ---- Galeria de imagens ----
  const galeria = [
    {
      src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 500%22%3E%3Crect width=%22400%22 height=%22500%22 fill=%22%23111%22/%3E%3Cpath d=%22M150 140 L250 140 L230 260 L170 260 Z%22 fill=%22%23d4af37%22/%3E%3Ccircle cx=%22200%22 cy=%22200%22 r=%2260%22 fill=%22none%22 stroke=%22%23d4af37%22 stroke-width=%228%22/%3E%3Crect x=%22170%22 y=%22340%22 width=%2260%22 height=%22140%22 fill=%22%23222%22/%3E%3C/svg%3E',
      legenda: 'Corte moderno',
    },
    {
      src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 500%22%3E%3Crect width=%22400%22 height=%22500%22 fill=%22%23111%22/%3E%3Cpath d=%22M170 160 L230 160 L220 280 L180 280 Z%22 fill=%22%23d4af37%22/%3E%3Ccircle cx=%22200%22 cy=%22200%22 r=%2255%22 fill=%22none%22 stroke=%22%23d4af37%22 stroke-width=%228%22/%3E%3Crect x=%22185%22 y=%22330%22 width=%2230%22 height=%22150%22 fill=%22%23222%22/%3E%3C/svg%3E',
      legenda: 'Barba com navalha',
    },
    {
      src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 500%22%3E%3Crect width=%22400%22 height=%22500%22 fill=%22%23111%22/%3E%3Cpath d=%22M140 130 L260 130 L250 250 L150 250 Z%22 fill=%22%23d4af37%22/%3E%3Ccircle cx=%22200%22 cy=%22190%22 r=%2265%22 fill=%22none%22 stroke=%22%23d4af37%22 stroke-width=%228%22/%3E%3Crect x=%22170%22 y=%22330%22 width=%2260%22 height=%22150%22 fill=%22%23222%22/%3E%3C/svg%3E',
      legenda: 'Corte + barba',
    },
    {
      src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 500%22%3E%3Crect width=%22400%22 height=%22500%22 fill=%22%23111%22/%3E%3Cpath d=%22M160 150 L240 150 L235 270 L165 270 Z%22 fill=%22%23d4af37%22/%3E%3Ccircle cx=%22200%22 cy=%22210%22 r=%2250%22 fill=%22none%22 stroke=%22%23d4af37%22 stroke-width=%228%22/%3E%3Crect x=%22180%22 y=%22340%22 width=%2240%22 height=%22140%22 fill=%22%23222%22/%3E%3C/svg%3E',
      legenda: 'Sobrancelha alinhada',
    },
    {
      src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 500%22%3E%3Crect width=%22400%22 height=%22500%22 fill=%22%23111%22/%3E%3Cpath d=%22M155 145 L245 145 L235 265 L165 265 Z%22 fill=%22%23d4af37%22/%3E%3Ccircle cx=%22200%22 cy=%22205%22 r=%2258%22 fill=%22none%22 stroke=%22%23d4af37%22 stroke-width=%228%22/%3E%3Crect x=%22175%22 y=%22335%22 width=%2250%22 height=%22145%22 fill=%22%23222%22/%3E%3C/svg%3E',
      legenda: 'Visual completo',
    },
    {
      src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 500%22%3E%3Crect width=%22400%22 height=%22500%22 fill=%22%23111%22/%3E%3Cpath d=%22M145 135 L255 135 L245 255 L155 255 Z%22 fill=%22%23d4af37%22/%3E%3Ccircle cx=%22200%22 cy=%22195%22 r=%2262%22 fill=%22none%22 stroke=%22%23d4af37%22 stroke-width=%228%22/%3E%3Crect x=%22170%22 y=%22325%22 width=%2260%22 height=%22155%22 fill=%22%23222%22/%3E%3C/svg%3E',
      legenda: 'Estilo e tradição',
    },
  ];

  const galeriaGrid = document.getElementById('galeria-grid');

  if (galeriaGrid) {
    galeria.forEach(function (item, index) {
      const figure = document.createElement('figure');
      figure.className = 'galeria-item reveal';
      figure.style.animationDelay = index * 0.08 + 's';
      figure.innerHTML =
        '<img src="' +
        item.src +
        '" alt="' +
        item.legenda +
        '" loading="lazy">';
      figure.querySelector('img').addEventListener('load', function () {
        this.classList.add('loaded');
      });
      // Fallback para imagens que já estão em cache
      if (figure.querySelector('img').complete) {
        figure.querySelector('img').classList.add('loaded');
      }
      galeriaGrid.appendChild(figure);
      observer.observe(figure);
    });
  }

  // ---- Ano no footer ----
  const anoEl = document.getElementById('ano');
  if (anoEl) {
    anoEl.textContent = new Date().getFullYear();
  }

  // ---- Header solto ao rolar ----
  const header = document.getElementById('header');
  let ultimoScroll = 0;
  window.addEventListener('scroll', function () {
    const scrollAtual = window.pageYOffset;
    if (header) {
      if (scrollAtual > 100) {
        header.classList.add('solto');
      } else {
        header.classList.remove('solto');
      }
    }
    ultimoScroll = scrollAtual;
  });
})();
