var formlogin = document.querySelector('#login')
var formcadastrar = document.querySelector('#cadastrar')
var botaocor = document.querySelector('.botaocor')

document.querySelector('#botaologin')
    .addEventListener('click', () => {
        login.style.left = "25px"
        cadastrar.style.left = "450px"
        botaocor.style.left = "0px"

})
document.querySelector('#botaocadastre')
    .addEventListener('click', () => {
        login.style.left = "-450px"
        cadastrar.style.left = "25px"
        botaocor.style.left = "110px"

})

function loginusu(){
    var bm = document.getElementById('bm').value;
    var bs = document.getElementById('bs').value;

    if (bm == "usuario" && bs == "usuario") {
        alert('Sucesso');
        location.href = "projeto.html";
    } else {
        alert('Usuário ou senha incorretos');
    }
}