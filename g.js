const meusCampos = document.querySelectorAll('.input-materia');
const meuBotao = document.getElementById('btn-salvar');

const totalDeCampos = meusCampos.length;

for (let i = 0; i < totalDeCampos; i++) {
  const valorSalvo = localStorage.getItem(`materia-${i}`);

  if (valorSalvo !== null) {
    meusCampos[i].value = valorSalvo;
  }
}

meuBotao.addEventListener("click", () => {

  const totalDeCampos = meusCampos.length;
  for (let i = 0; i < totalDeCampos; i++) {
  const campoAtual = meusCampos[i];
  localStorage.setItem(`materia-${i}`, campoAtual.value);
  }
  alert("Salvo com sucesso!");
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js")
    .then(() => console.log("Service Worker registrado com sucesso!"))
    .catch((err) => console.log("Erro ao registrar o Service Worker:", err));
}