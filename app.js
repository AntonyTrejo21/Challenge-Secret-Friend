// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo() {
    let nombre = document.getElementById("amigo").value;
    if (nombre.trim().length > 0) {
        amigos.push(nombre);
        document.getElementById("amigo").value = "";
        mostrarAmigos();
    }
    else{
        alert("Por favor, inserte un nombre");
    }
}

function mostrarAmigos() {
    let listaAmigos = document.getElementById("listaAmigos");
    listaAmigos.innerHTML = "";
    amigos.forEach(function(amigo) {
        let li = document.createElement("li");
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    });
}

function sortearAmigo() {
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "";
    if(amigos.length === 0){
        alert("No hay amigos");
        return;
    }
    let amigoSecreto = amigos[Math.floor(Math.random() * amigos.length)];
    console.log(amigoSecreto);
    resultado.innerHTML = amigoSecreto;
}
