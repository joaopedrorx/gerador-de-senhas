const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-";

function gerarSenha() {
  const inputQuantidade = document.getElementById("quantidade");
  const tamanho = parseInt(inputQuantidade.value, 10);

  if (isNaN(tamanho) || tamanho < 8) {
    mostrarMensagem("Informe no mínimo 8 caracteres.", "aviso");
    return;
  }

  if (tamanho > 64) {
    mostrarMensagem("O tamanho máximo permitido é 64 caracteres.", "aviso");
    return;
  }

  let senha = "";

  for (let i = 0; i < tamanho; i++) {
    const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
    senha += caracteres.charAt(indiceAleatorio);
  }

  document.getElementById("senha").value = senha;
  limparMensagem();
}

function copiar() {
  const valor = document.getElementById("senha").value;

  if (valor) {
    navigator.clipboard.writeText(valor);
    mostrarMensagem("Senha Copiada", "sucesso");
  } else {
    mostrarMensagem("Nenhuma senha foi gerada", "aviso");
  }
}

function mostrarMensagem(texto, tipo) {
  const elementoMensagem = document.getElementById("mensagem");
  elementoMensagem.innerHTML = `"${texto}"`;
  elementoMensagem.className = `mensagem visivel ${tipo}`;
}

function limparMensagem() {
  const elementoMensagem = document.getElementById("mensagem");
  elementoMensagem.innerHTML = "";
  elementoMensagem.className = "mensagem";
}