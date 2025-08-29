(function () {
  const imgs = [
    {
      src: "Memorial_Luiz_Carlos_Prestes_POA.jpg",
      alt: "Memorial Luiz Carlos Prestes em Porto Alegre",
      caption: "Memorial Luiz Carlos Prestes (Porto Alegre, RS).",
      creditHtml: 'Foto de <a href="https://commons.wikimedia.org/wiki/File:Memorial_Luiz_Carlos_Prestes_(Porto_Alegre,_Brasil).jpg" target="_blank" rel="noopener">Eugenio Hansen, OFS (CC BY-SA 4.0)</a>.'
    },
    {
      src: "Memorial_Luiz_Carlos_Prestes_POA_2.jpg",
      alt: "Memorial Luiz Carlos Prestes (outra vista)",
      caption: "Memorial Luiz Carlos Prestes — vista externa.",
      creditHtml: 'Foto de <a href="https://commons.wikimedia.org/wiki/File:Memorial_Luiz_Carlos_Prestes_(Porto_Alegre,_Brasil)_4.jpg" target="_blank" rel="noopener">Eugenio Hansen, OFS (CC BY-SA 4.0)</a>.'
    },
    {
      src: "Trajeto_da_Coluna_Prestes_MT.jpg",
      alt: "Mapa do trajeto em Mato Grosso",
      caption: "Trajeto da Coluna Prestes em Mato Grosso (1925).",
      creditHtml: 'Mapa em <a href="https://commons.wikimedia.org/wiki/File:Trajeto_da_Coluna_Prestes_em_Mato_Grosso.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'
    }
  ];
  const imgEl = document.getElementById('carousel-image');
  const capEl = document.getElementById('carousel-caption');
  const creditEl = document.getElementById('carousel-credit');
  if (imgEl && capEl && creditEl) {
    let i = 0;
    function show(idx) {
      const it = imgs[idx];
      imgEl.src = it.src;
      imgEl.alt = it.alt;
      capEl.textContent = it.caption;
      creditEl.innerHTML = it.creditHtml;
    }
    show(0);
    const prev = document.getElementById('prev');
    const next = document.getElementById('next');
    prev && prev.addEventListener('click', () => { i = (i - 1 + imgs.length) % imgs.length; show(i); });
    next && next.addEventListener('click', () => { i = (i + 1) % imgs.length; show(i); });
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mq.matches) {
      setInterval(() => { i = (i + 1) % imgs.length; show(i); }, 8000);
    }
  }

  const btn = document.getElementById('backToTop');
  if (btn) {
    window.addEventListener('scroll', () => {
      btn.style.display = window.scrollY > 200 ? 'block' : 'none';
    });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
})();
