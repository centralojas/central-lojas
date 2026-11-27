// Lê o código de autorização devolvido pelo Mercado Livre e mostra na tela.
// Não envia nada para nenhum servidor e não guarda nada no navegador.
(function () {
  var params = new URLSearchParams(window.location.search);
  var codigo = params.get("code");
  var erro = params.get("error");

  // Tira o código da barra de endereço e do histórico do navegador
  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, "", window.location.pathname);
  }

  if (codigo) {
    document.getElementById("codigo").textContent = codigo;
    document.getElementById("ok").hidden = false;
    document.getElementById("copiar").addEventListener("click", function () {
      var botao = this;
      navigator.clipboard.writeText(codigo).then(function () {
        botao.textContent = "Copiado!";
      });
    });
  } else {
    document.getElementById("erro").hidden = false;
    if (erro) {
      document.getElementById("detalhe").textContent = "Mensagem do Mercado Livre: " + erro;
    }
  }
})();
