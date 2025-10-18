// public/app.js
const formlogin = document.querySelector('#login');
const formcadastrar = document.querySelector('#cadastrar');
const botaocor = document.querySelector('.botaocor');

const btnLogin = document.querySelector('#botaologin');
const btnCadastre = document.querySelector('#botaocadastre');

if (btnLogin && btnCadastre && botaocor) {
  btnLogin.addEventListener('click', () => {
    formlogin.style.left = "25px";
    formcadastrar.style.left = "450px";
    botaocor.style.left = "0px";
  });

  btnCadastre.addEventListener('click', () => {
    formlogin.style.left = "-450px";
    formcadastrar.style.left = "25px";
    botaocor.style.left = "110px";
  });
}

// Função de login simples
function loginusu() {
  const bm = document.getElementById('bm').value.trim();
  const bs = document.getElementById('bs').value.trim();

  // Login temporário
  if (bm === "usuario" && bs === "usuario") {
    alert('Login realizado com sucesso!');
    window.location.href = "gerente.html";
  } else {
    alert('Usuário ou senha incorretos!');
  }
}

// Evento de cadastro (simples, local)
const btnCadastro = document.querySelector('#cadast');
if (btnCadastro) {
  btnCadastro.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Cadastro realizado com sucesso!');
    formlogin.style.left = "25px";
    formcadastrar.style.left = "450px";
    botaocor.style.left = "0px";
  });
}
