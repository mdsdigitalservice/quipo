/* Executa antes da pintura: esconde só o que anima na 1ª dobra (header e hero),
   para evitar "flash" antes do GSAP. Sem movimento reduzido. Tem failsafe de 4s. */
(function () {
  var d = document.documentElement;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  d.classList.add('js-anim');
  setTimeout(function () { d.classList.remove('js-anim'); }, 4000);
})();
