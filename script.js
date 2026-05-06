/* =========================================
   REVEAL ON SCROLL
   ========================================= */
   const revealEls = document.querySelectorAll('.reveal');
  const quickNavLinks = document.querySelectorAll('.quick-nav a');

   const observer = new IntersectionObserver((entries) => {
     entries.forEach(e => {
       if (e.isIntersecting) {
         e.target.classList.add('visible');
         observer.unobserve(e.target);
       }
     });
   }, { threshold: 0.12 });
   
   revealEls.forEach(el => observer.observe(el));
   
   /* =========================================
      ANIMATED COUNTERS
      ========================================= */
   function animateCounter(el, target, duration = 1800) {
     const start = performance.now();
     const isLarge = target >= 1000;
   
     function step(now) {
       const elapsed = now - start;
       const progress = Math.min(elapsed / duration, 1);
       const ease = 1 - Math.pow(1 - progress, 4);
       const current = Math.round(ease * target);
   
       if (isLarge) {
         el.textContent = current.toLocaleString('pt-BR');
       } else {
         el.textContent = current;
       }
   
       if (progress < 1) requestAnimationFrame(step);
       else el.textContent = isLarge ? target.toLocaleString('pt-BR') : target;
     }
     requestAnimationFrame(step);
   }
   
   const counterObserver = new IntersectionObserver((entries) => {
     entries.forEach(e => {
       if (e.isIntersecting) {
         const target = parseInt(e.target.dataset.target);
         animateCounter(e.target, target);
         counterObserver.unobserve(e.target);
       }
     });
   }, { threshold: 0.5 });
   
   document.querySelectorAll('.big-num').forEach(el => counterObserver.observe(el));

  /* =========================================
     SCROLL PROGRESS + NAV HIGHLIGHT
     ========================================= */
  const progressBar = document.getElementById('scrollProgress');

  function updateScrollProgress() {
    if (!progressBar) return;
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progressBar.style.width = `${Math.min(progress, 100)}%`;
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', updateScrollProgress);
  updateScrollProgress();

  if (quickNavLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        quickNavLinks.forEach((link) => {
          const isActive = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', isActive);
        });
      });
    }, { threshold: 0.45 });

    document.querySelectorAll('section[id]').forEach((section) => {
      sectionObserver.observe(section);
    });
  }
   
   /* =========================================
      CHART.JS – VISUALIZAÇÕES POR MÊS
      ========================================= */
   document.addEventListener('DOMContentLoaded', () => {
     const ctx = document.getElementById('viewsChart');
     if (!ctx) return;
   
     const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
     gradient.addColorStop(0, 'rgba(200,242,80,.35)');
     gradient.addColorStop(1, 'rgba(200,242,80,0)');
   
     new Chart(ctx, {
       type: 'bar',
       data: {
         labels: ['Fevereiro', 'Março', 'Abril'],
         datasets: [
           {
             label: 'Visualizações',
             data: [20000, 10000, 9300],
             backgroundColor: [
               'rgba(200,242,80,.85)',
               'rgba(123,110,246,.75)',
               'rgba(123,110,246,.55)',
             ],
             borderRadius: 10,
             borderSkipped: false,
           },
           {
             label: 'Novos Seguidores',
             data: [79, 25, 14],
             backgroundColor: 'rgba(255,180,80,.5)',
             borderRadius: 10,
             borderSkipped: false,
             yAxisID: 'y2',
           }
         ]
       },
       options: {
         responsive: true,
         interaction: { mode: 'index', intersect: false },
         plugins: {
           legend: {
             labels: {
               color: '#aaa',
               font: { family: 'DM Sans', size: 13 },
               boxWidth: 12,
               boxHeight: 12,
               borderRadius: 4,
             }
           },
           tooltip: {
             backgroundColor: '#17171f',
             borderColor: 'rgba(255,255,255,.1)',
             borderWidth: 1,
             titleColor: '#f0f0f0',
             bodyColor: '#aaa',
             padding: 12,
             callbacks: {
               label: ctx => {
                 const val = ctx.parsed.y;
                 return ` ${ctx.dataset.label}: ${val.toLocaleString('pt-BR')}`;
               }
             }
           }
         },
         scales: {
           x: {
             grid: { color: 'rgba(255,255,255,.04)' },
             ticks: { color: '#888', font: { family: 'DM Sans', size: 13 } }
           },
           y: {
             grid: { color: 'rgba(255,255,255,.04)' },
             ticks: {
               color: '#888',
               font: { family: 'DM Sans', size: 12 },
               callback: v => v.toLocaleString('pt-BR')
             },
             title: {
               display: true,
               text: 'Visualizações',
               color: '#666',
               font: { family: 'DM Sans', size: 12 }
             }
           },
           y2: {
             position: 'right',
             grid: { drawOnChartArea: false },
             ticks: { color: '#888', font: { family: 'DM Sans', size: 12 } },
             title: {
               display: true,
               text: 'Novos Seguidores',
               color: '#666',
               font: { family: 'DM Sans', size: 12 }
             }
           }
         }
       }
     });
   });