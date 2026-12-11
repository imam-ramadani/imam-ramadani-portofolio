/* ==========================================================================
   Imam Ramadani Portfolio — Interactive Application Logic
   Theme persistence, Mobile Nav, Projects Carousel, SVG Architecture Diagram
   ========================================================================== */

(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  /* ------------------------------------------------------------------------
     1. Enterprise Financial Systems Architecture Dataset (CV 2026)
     ------------------------------------------------------------------------ */
  const architectureData = {
    nodes: [
      {
        id: 'livin',
        title: "Livin' Ecosystem",
        subtitle: "Livin' Food · Merchant",
        category: 'Channels & UI',
        categoryColor: '#2563EB',
        domains: ['all', 'mandiri'],
        x: 160,
        y: 68,
        description:
          "Customer and merchant-facing digital banking channels within PT Bank Mandiri's Livin' Food and Livin' Merchant ecosystems.",
        technologies: ["Livin' Food", "Livin' Merchant", 'RESTful APIs', 'Digital Onboarding'],
        impact: 'Streamlined merchant & food partner onboarding journeys at national banking scale.'
      },
      {
        id: 'dashboards',
        title: 'RMT & BPD Analytics',
        subtitle: 'Enterprise Dashboards',
        category: 'Channels & UI',
        categoryColor: '#2563EB',
        domains: ['all', 'mandiri'],
        x: 440,
        y: 68,
        description:
          'Relation Manager Tools (RMT) and Branch Performance Dashboard (BPD) powered by complex backend metrics aggregation services.',
        technologies: ['Performance Aggregation', 'RESTful APIs', 'Redis Cache', 'Cron Jobs'],
        impact: 'Delivered responsive branch KPI visibility and real-time operational metrics for Bank Mandiri teams.'
      },
      {
        id: 'cams-ui',
        title: 'CAMS React Portal',
        subtitle: 'Vendor · Audit UI',
        category: 'Channels & UI',
        categoryColor: '#2563EB',
        domains: ['all', 'cams'],
        x: 720,
        y: 68,
        description:
          'Cash & Assets Management System (CAMS) frontend and operational reporting modules for vendor maintenance and financial auditing.',
        technologies: ['React.js', 'JavaScript ES6+', 'Transaction Monitoring', 'Audit Reporting'],
        impact: 'Enhanced operational visibility, vendor governance, and financial audit readiness at Mandiri Utama Finance.'
      },
      {
        id: 'onboarding',
        title: 'Core Microservices',
        subtitle: 'Java 17/21 · Spring Boot',
        category: 'Core Microservices',
        categoryColor: '#D4AF37',
        domains: ['all', 'mandiri', 'funding'],
        x: 160,
        y: 222,
        description:
          'Scalable Java (11/17/21) Spring Boot microservices implementing onboarding workflows, disbursement validation, and receivable restructuring logic.',
        technologies: ['Java 11/17/21', 'Spring Boot', 'JUnit', 'Idempotency', 'CodeIgniter'],
        impact: 'High-reliability core business logic backed by automated JUnit test coverage and idempotent transaction processing.'
      },
      {
        id: 'grpc-kafka',
        title: 'gRPC · Kafka · Redis',
        subtitle: 'Event Bus & Cache',
        category: 'Core Microservices',
        categoryColor: '#D4AF37',
        domains: ['all', 'mandiri'],
        x: 440,
        y: 222,
        description:
          'High-throughput inter-service communication with gRPC, real-time asynchronous event streaming via Apache Kafka, Redis caching, and Cron Job schedulers.',
        technologies: ['gRPC', 'Apache Kafka', 'Redis', 'Cron Jobs / Schedulers'],
        impact: 'Maximized system responsiveness and decoupled real-time event processing across banking microservices.'
      },
      {
        id: 'etl-journal',
        title: 'ETL & Journal Engine',
        subtitle: 'Pentaho · SSIS · PL/SQL',
        category: 'Data, ETL & Banks',
        categoryColor: '#059669',
        domains: ['all', 'cams', 'funding'],
        x: 720,
        y: 222,
        description:
          'Automated journal processing engine for CAMS and receivable rescheduling / payment-date mismatch validation pipelines using Pentaho, SSIS, and stored procedures.',
        technologies: ['Pentaho ETL', 'SSIS', 'PostgreSQL Stored Procs', 'Oracle PL/SQL'],
        impact: 'Automated daily financial journaling, audit reporting, and disbursement accuracy across multi-finance operations.'
      },
      {
        id: 'databases',
        title: 'Enterprise Databases',
        subtitle: 'Oracle · SQL Server · PG',
        category: 'Data, ETL & Banks',
        categoryColor: '#059669',
        domains: ['all', 'mandiri', 'cams', 'funding'],
        x: 160,
        y: 378,
        description:
          'Multi-engine relational data tier managing core banking, CAMS journals, and receivable records with versioned schema migrations via Flyway.',
        technologies: ['Oracle', 'SQL Server', 'PostgreSQL', 'MySQL', 'Flyway'],
        impact: 'Consistent, auditable database schema evolution and high-performance query execution.'
      },
      {
        id: 'funding-banks',
        title: 'Multi-Bank Funding',
        subtitle: 'Mandiri · BSI · BTPN · Jago',
        category: 'Data, ETL & Banks',
        categoryColor: '#059669',
        domains: ['all', 'funding'],
        x: 440,
        y: 378,
        description:
          'Disbursement eligibility validation, optimized JSON integration, and funding partner onboarding across Bank Mandiri, Bank BSI, BTPN, BMTP, and Bank Jago.',
        technologies: ['JSON Optimization', 'Disbursement Validation', 'Bank APIs', 'ETL Sync'],
        impact: 'Successfully integrated 5+ funding bank institutions with strict disbursement eligibility validation.'
      },
      {
        id: 'cicd-cloud',
        title: 'CI/CD & OpenShift',
        subtitle: 'Docker · Jenkins · OCP',
        category: 'DevOps & CI/CD',
        categoryColor: '#8B5CF6',
        domains: ['all', 'mandiri', 'cams'],
        x: 720,
        y: 378,
        description:
          'Containerized enterprise delivery pipelines using Jenkins, Docker, Red Hat OpenShift (OCP), JFrog artifact registry, Bitbucket, JIRA, and Confluence.',
        technologies: ['Docker', 'Red Hat OpenShift (OCP)', 'Jenkins', 'JFrog', 'Bitbucket', 'JIRA & Confluence'],
        impact: 'Repeatable, automated containerized deployments across Agile/Scrum banking engineering squads.'
      }
    ],
    edges: [
      { from: 'livin', to: 'onboarding', domains: ['all', 'mandiri'] },
      { from: 'dashboards', to: 'grpc-kafka', domains: ['all', 'mandiri'] },
      { from: 'cams-ui', to: 'etl-journal', domains: ['all', 'cams'] },
      { from: 'cams-ui', to: 'onboarding', domains: ['all', 'cams'] },
      { from: 'onboarding', to: 'grpc-kafka', domains: ['all', 'mandiri'] },
      { from: 'onboarding', to: 'databases', domains: ['all', 'mandiri', 'cams', 'funding'] },
      { from: 'onboarding', to: 'funding-banks', domains: ['all', 'funding'] },
      { from: 'grpc-kafka', to: 'databases', domains: ['all', 'mandiri'] },
      { from: 'etl-journal', to: 'databases', domains: ['all', 'cams', 'funding'] },
      { from: 'etl-journal', to: 'funding-banks', domains: ['all', 'funding'] },
      { from: 'cicd-cloud', to: 'onboarding', domains: ['all', 'mandiri'] },
      { from: 'cicd-cloud', to: 'grpc-kafka', domains: ['all', 'mandiri'] },
      { from: 'cicd-cloud', to: 'etl-journal', domains: ['all', 'cams'] }
    ]
  };

  /* ------------------------------------------------------------------------
     2. Theme Management (Light / Dark Mode)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!toggleBtn) return;

    function applyTheme(theme, persist) {
      document.documentElement.setAttribute('data-theme', theme);
      toggleBtn.setAttribute('aria-pressed', String(theme === 'dark'));
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'dark' ? '#0B1120' : '#0F172A');
      }
      if (persist) {
        localStorage.setItem('theme', theme);
      }
    }

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(currentTheme, false);

    toggleBtn.addEventListener('click', function () {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });

    if (window.matchMedia) {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      media.addEventListener('change', function (event) {
        if (!localStorage.getItem('theme')) {
          applyTheme(event.matches ? 'dark' : 'light', false);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer & Scroll Spy
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));

    function setMenuOpen(isOpen) {
      if (!menuToggle || !navMenu) return;
      navMenu.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    }

    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', function () {
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!expanded);
      });

      navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          setMenuOpen(false);
        });
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
          setMenuOpen(false);
        }
      });

      document.addEventListener('click', function (event) {
        if (
          navMenu.classList.contains('active') &&
          !navMenu.contains(event.target) &&
          !menuToggle.contains(event.target)
        ) {
          setMenuOpen(false);
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024) {
          setMenuOpen(false);
        }
      });
    }

    // Active section highlight via IntersectionObserver
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              const isMatch = link.getAttribute('href') === '#' + id;
              link.classList.toggle('active', isMatch);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach(function (section) {
        observer.observe(section);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Featured Projects Carousel (Buttons, Dots, Keyboard & Touch Swipe)
     ------------------------------------------------------------------------ */
  function initCarousel() {
    const track = document.getElementById('carousel-track');
    const viewport = document.getElementById('carousel-viewport');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const counter = document.getElementById('carousel-counter');
    const dots = Array.from(document.querySelectorAll('.carousel-dot'));

    if (!track || !viewport) return;

    const totalSlides = track.children.length;
    let currentIndex = 0;
    let touchStartX = 0;

    function goToSlide(index) {
      currentIndex = (index + totalSlides) % totalSlides;
      track.style.transform = 'translateX(-' + currentIndex * 100 + '%)';

      if (counter) {
        counter.textContent = currentIndex + 1 + ' / ' + totalSlides;
      }

      dots.forEach(function (dot, idx) {
        const isActive = idx === currentIndex;
        dot.classList.toggle('active', isActive);
        if (isActive) {
          dot.setAttribute('aria-current', 'true');
        } else {
          dot.removeAttribute('aria-current');
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(currentIndex + 1);
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        const slideIndex = Number(dot.getAttribute('data-slide'));
        if (!Number.isNaN(slideIndex)) {
          goToSlide(slideIndex);
        }
      });
    });

    // Touch swipe support for mobile-first UX
    viewport.addEventListener(
      'touchstart',
      function (event) {
        touchStartX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );

    viewport.addEventListener(
      'touchend',
      function (event) {
        const deltaX = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 45) {
          goToSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
        }
      },
      { passive: true }
    );

    goToSlide(0);
  }

  /* ------------------------------------------------------------------------
     5. Interactive Financial Systems Architecture SVG Diagram
     ------------------------------------------------------------------------ */
  function initArchitectureDiagram() {
    const svg = document.getElementById('architecture-svg');
    const filterButtons = Array.from(document.querySelectorAll('.filter-chip'));
    const panelCategory = document.getElementById('panel-category');
    const panelTitle = document.getElementById('panel-title');
    const panelDescription = document.getElementById('panel-description');
    const panelTech = document.getElementById('panel-tech');
    const panelImpact = document.getElementById('panel-impact');
    const panelConnections = document.getElementById('panel-connections');

    if (!svg) return;

    const NODE_W = 186;
    const NODE_H = 68;
    const nodeMap = new Map(architectureData.nodes.map(function (n) { return [n.id, n]; }));

    let activeFilter = 'all';
    let selectedNodeId = 'onboarding';

    function createSvgEl(tag, attrs) {
      const el = document.createElementNS(SVG_NS, tag);
      Object.keys(attrs).forEach(function (key) {
        el.setAttribute(key, attrs[key]);
      });
      return el;
    }

    function getConnectedNodeIds(nodeId) {
      const connected = new Set();
      architectureData.edges.forEach(function (edge) {
        if (edge.from === nodeId) connected.add(edge.to);
        if (edge.to === nodeId) connected.add(edge.from);
      });
      return Array.from(connected);
    }

    function renderPanel(nodeId) {
      const node = nodeMap.get(nodeId);
      if (!node) return;

      panelCategory.textContent = node.category;
      panelTitle.textContent = node.title;
      panelDescription.textContent = node.description;
      panelImpact.textContent = node.impact;

      panelTech.innerHTML = '';
      node.technologies.forEach(function (tech) {
        const li = document.createElement('li');
        li.textContent = tech;
        panelTech.appendChild(li);
      });

      panelConnections.innerHTML = '';
      getConnectedNodeIds(nodeId).forEach(function (connId) {
        const target = nodeMap.get(connId);
        if (!target) return;
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = target.title;
        btn.addEventListener('click', function () {
          selectNode(target.id);
        });
        li.appendChild(btn);
        panelConnections.appendChild(li);
      });
    }

    function updateVisualState() {
      const connectedIds = new Set(getConnectedNodeIds(selectedNodeId));
      connectedIds.add(selectedNodeId);

      svg.querySelectorAll('.arch-node').forEach(function (group) {
        const id = group.getAttribute('data-id');
        const node = nodeMap.get(id);
        const matchesFilter = activeFilter === 'all' || (node && node.domains.includes(activeFilter));
        const isSelected = id === selectedNodeId;

        group.classList.toggle('is-selected', isSelected);
        group.classList.toggle('is-dimmed', !matchesFilter);
        group.setAttribute('aria-pressed', String(isSelected));
      });

      svg.querySelectorAll('.arch-edge').forEach(function (line) {
        const from = line.getAttribute('data-from');
        const to = line.getAttribute('data-to');
        const edgeObj = architectureData.edges.find(function (e) {
          return e.from === from && e.to === to;
        });
        const matchesFilter = activeFilter === 'all' || (edgeObj && edgeObj.domains.includes(activeFilter));
        const touchesSelected = from === selectedNodeId || to === selectedNodeId;

        line.classList.toggle('is-highlighted', matchesFilter && touchesSelected);
        line.classList.toggle('is-dimmed', !matchesFilter);
      });
    }

    function selectNode(nodeId) {
      selectedNodeId = nodeId;
      renderPanel(nodeId);
      updateVisualState();
    }

    // Build SVG layers (Edges below Nodes)
    const edgesLayer = createSvgEl('g', { class: 'arch-edges-layer' });
    const nodesLayer = createSvgEl('g', { class: 'arch-nodes-layer' });

    architectureData.edges.forEach(function (edge) {
      const fromNode = nodeMap.get(edge.from);
      const toNode = nodeMap.get(edge.to);
      if (!fromNode || !toNode) return;

      const line = createSvgEl('line', {
        x1: String(fromNode.x),
        y1: String(fromNode.y),
        x2: String(toNode.x),
        y2: String(toNode.y),
        class: 'arch-edge',
        'data-from': edge.from,
        'data-to': edge.to
      });
      edgesLayer.appendChild(line);
    });

    architectureData.nodes.forEach(function (node) {
      const group = createSvgEl('g', {
        class: 'arch-node',
        'data-id': node.id,
        tabindex: '0',
        role: 'button',
        'aria-label': node.title + ' — ' + node.subtitle
      });

      const rect = createSvgEl('rect', {
        x: String(node.x - NODE_W / 2),
        y: String(node.y - NODE_H / 2),
        width: String(NODE_W),
        height: String(NODE_H),
        rx: '12',
        class: 'arch-node-rect'
      });

      const accentBar = createSvgEl('rect', {
        x: String(node.x - NODE_W / 2 + 12),
        y: String(node.y - NODE_H / 2 + 8),
        width: String(NODE_W - 24),
        height: '4',
        fill: node.categoryColor,
        class: 'arch-node-accent'
      });

      const title = createSvgEl('text', {
        x: String(node.x),
        y: String(node.y - 4),
        class: 'arch-node-title'
      });
      title.textContent = node.title;

      const subtitle = createSvgEl('text', {
        x: String(node.x),
        y: String(node.y + 15),
        class: 'arch-node-sub'
      });
      subtitle.textContent = node.subtitle;

      group.appendChild(rect);
      group.appendChild(accentBar);
      group.appendChild(title);
      group.appendChild(subtitle);

      group.addEventListener('click', function () {
        selectNode(node.id);
      });

      group.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectNode(node.id);
        }
      });

      nodesLayer.appendChild(group);
    });

    svg.innerHTML = '';
    svg.appendChild(edgesLayer);
    svg.appendChild(nodesLayer);

    // Filter chips
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.getAttribute('data-filter') || 'all';
        filterButtons.forEach(function (b) {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });

        const currentNode = nodeMap.get(selectedNodeId);
        if (activeFilter !== 'all' && currentNode && !currentNode.domains.includes(activeFilter)) {
          const firstMatch = architectureData.nodes.find(function (n) {
            return n.domains.includes(activeFilter);
          });
          if (firstMatch) {
            selectedNodeId = firstMatch.id;
            renderPanel(selectedNodeId);
          }
        }
        updateVisualState();
      });
    });

    selectNode(selectedNodeId);
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal & Footer Year
     ------------------------------------------------------------------------ */
  function initReveal() {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initNavigation();
    initCarousel();
    initArchitectureDiagram();
    initReveal();
    initYear();
  });
})();
