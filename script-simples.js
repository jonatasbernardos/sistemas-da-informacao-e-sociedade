// JavaScript bem basico - coloca o ano no rodape
(function () {
  var el = document.getElementById("ano");
  if (el) {
    el.textContent = new Date().getFullYear();
  }
})();
