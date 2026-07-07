// ============================================================
// Aplica os links definidos em config.js aos botões da página.
// Não é necessário editar este arquivo — apenas config.js.
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
  var elements = document.querySelectorAll("[data-link]");

  elements.forEach(function (el) {
    var key = el.getAttribute("data-link");
    var url = LINKS[key];

    if (url) {
      el.setAttribute("href", url);
    }

    // Todos os botões abrem em nova aba, conforme solicitado.
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  // Revela os elementos com animação de entrada assim que o script carrega,
  // evitando "flash" de conteúdo estático antes do JS rodar.
  document.documentElement.classList.add("is-ready");

  // Revelação suave dos cards da seção institucional ao entrar na tela.
  var revealTargets = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window && revealTargets.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Sem suporte a IntersectionObserver: apenas mostra os elementos.
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
});
