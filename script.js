






function testando() {

    var x = document.getElementById("letra").textContent;


    var usuario = document.getElementById("usuario").value;
    var senha = document.getElementById("senha").value;


    if (usuario == "ADM" && senha == "123") {

        window.location.href = "pagina.html";
    }

    else {
        alert("Usuario ou Senha incorretos.")
    }










    if (x >= 0) {
        document.getElementById("caixa").style.backgroundColor = "purple";
        document.getElementById("letra").innerText = "você acabou de logar";
        document.getElementById("titulo").style.color = "white";
    }




}




document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Por favor, preencha todos os campos.");
    }

});




















