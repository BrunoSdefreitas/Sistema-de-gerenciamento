const listaTarefas = document.getElementById("listaTarefas");
const inputTarefa = document.getElementById("novaTarefa");
const btnAdicionar = document.getElementById("btnAdicionar");

// Adicionar tarefa
function adicionarTarefa() {
    const texto = inputTarefa.value.trim();
    if(texto === "") return;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = texto;
    span.onclick = () => li.classList.toggle("completed");

    const divAcoes = document.createElement("div");
    divAcoes.className = "acoes";

    const btnApagar = document.createElement("button");
    btnApagar.textContent = "Apagar";
    btnApagar.onclick = () => li.remove();

    divAcoes.appendChild(btnApagar);
    li.appendChild(span);
    li.appendChild(divAcoes);

    listaTarefas.appendChild(li);
    inputTarefa.value = "";
    inputTarefa.focus();
}

// Evento para o botão adicionar
btnAdicionar.addEventListener("click", adicionarTarefa);

// Evento para apertar Enter no input
inputTarefa.addEventListener("keypress", function(e){
    if(e.key === "Enter") adicionarTarefa();
});