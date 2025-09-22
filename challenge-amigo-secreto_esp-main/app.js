
let amigos = [];
// Función para agregar un amigo
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim(); 

    const regex = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]{2,}$/;

    if (nombre === "") {
        alert("Por favor, ingresa un nombre");
        return;
    }

    if (!regex.test(nombre)) {
        alert("El nombre no es válido. Usa solo letras y al menos 2 caracteres.");
        return;
    }

    amigos.push(nombre);
    mostrarAmigos();
    input.value = "";
}

// esta funcioon sera solo para mostrar 
function mostrarAmigos() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}
//esta sera la funcion para el sorteo 
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay amigos en la lista para sortear");
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indice];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}
