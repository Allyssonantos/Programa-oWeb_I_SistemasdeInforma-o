const listaArray = [];

lista = document.getElementById("lista");

function renderizarlistaArray() {
    lista.innerHTML = "";

    for (let i = 0; i < listaArray.length; i++) {
        lista.innerHTML += "<li>" + listaArray[i] + "</li>";
    }
}

function AddItem() {
    const input = document.getElementById("newitem");
    const novoItem = input.value.trim();

    if (novoItem != ""){
        listaArray.push(novoItem);
        renderizarlistaArray();
        input.value = "";
    }
    
}

renderizarlistaArray()