/* Filtros da página inicial e botão "Voltar ao topo". */
(function () {
  var fEl = document.getElementById('filters');
  var gEl = document.getElementById('grid');
  var oEl = document.getElementById('origem');
  var nada = document.getElementById('nada');

  if (fEl && gEl) {
    var botoes = Array.prototype.slice.call(fEl.querySelectorAll('button'));
    var itens = Array.prototype.slice.call(gEl.querySelectorAll('.item'));
    var total = botoes.length - 1; // sem o "Todos"
    var sel = new Set();
    var origem = 'tudo';

    function aplicar() {
      botoes.forEach(function (b) {
        var c = b.dataset.cat;
        b.setAttribute('aria-pressed', c === 'todos' ? sel.size === 0 : sel.has(c));
      });
      var visiveis = 0;
      itens.forEach(function (it) {
        var cats = (it.dataset.cats || '').trim().split(/\s+/);
        var okCat = sel.size === 0 ||
          cats.some(function (c) { return sel.has(c); }) ||
          (sel.has('premiados') && it.dataset.premio === '1');
        var antes = it.dataset.antes === '1';
        var okO = origem === 'tudo' || (origem === 'antes' ? antes : !antes);
        it.hidden = !(okCat && okO);
        if (!it.hidden) visiveis++;
      });
      if (nada) nada.hidden = visiveis > 0;
      // um filtro só marcado vira endereço (ex.: estudiofeira.com.br/#jornal)
      try {
        var h = sel.size === 1 ? '#' + Array.from(sel)[0] : ' ';
        history.replaceState(null, '', h === ' ' ? location.pathname : h);
      } catch (e) {}
    }

    fEl.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var c = b.dataset.cat;
      if (c === 'todos') sel.clear();
      else if (sel.has(c)) sel.delete(c);
      else sel.add(c);
      if (sel.size === total) sel.clear();
      aplicar();
    });

    if (oEl) {
      oEl.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        origem = b.dataset.o;
        oEl.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        aplicar();
      });
    }

    // abre já filtrado se o endereço tiver #categoria
    var inicial = decodeURIComponent(location.hash.slice(1));
    if (inicial && botoes.some(function (b) { return b.dataset.cat === inicial; })) {
      sel.add(inicial);
      aplicar();
      var w = document.getElementById('t-works');
      if (w) w.scrollIntoView();
    }
  }

  var topo = document.querySelector('.topo-link');
  if (topo) {
    topo.addEventListener('click', function (e) {
      e.preventDefault();
      var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduz ? 'auto' : 'smooth' });
    });
  }
})();

/* imagens pequenas (do site antigo) não são ampliadas:
   ficam no tamanho real e, na galeria, duas por linha */
(function(){
  function ajusta(img){
    var w=img.naturalWidth; if(!w) return;
    if(w<800){ img.classList.add('pequena'); img.style.maxWidth=w+'px'; }
  }
  document.querySelectorAll('.gal img, img.cover').forEach(function(img){
    if(img.complete) ajusta(img); else img.addEventListener('load',function(){ajusta(img);});
  });
})();
