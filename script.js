const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    const mensagem = document.getElementById("mensagem");

    // Validação do e-mail
    if(!email.includes("@")){
        mensagem.style.color = "red";
        mensagem.textContent = "E-mail inválido!";
        return;
    }

    // Validação da senha
    if(senha.length < 6){
        mensagem.style.color = "red";
        mensagem.textContent = "A senha deve possuir no mínimo 6 caracteres!";
        return;
    }

    // Sucesso
    mensagem.style.color = "green";
    mensagem.textContent = "Login realizado com sucesso!";
});
