// seleciona elementos do DOM e armazena em variaveisa
const tarefaInput = document.getElementById("tarefaInput");
const btn_adicionar = document.getElementById("btn_adicionar");
const btn_limpar = document.getElementById("btn_limpar");
const lista = document.getElementById("lista");

// função para adicionar tarefa
function adicionarTarefa(){
    const texto = tarefaInput.value.trim();

    // verificando se o campo está vazio
    if (texto === ""){
        alert("Digite uma tarefa!");
        return;
    }

    // criar um novo item na lista
    const li = document.createElement("li");

    // criar um span para armazenar o texto no app
    const span = document.createElement("span");
    span.textContent = texto

    // evento para marcar/desmarcar como concluida
    span.addEventListener("click", function(){
        span.classList.toggle("concluida");
    });

    // criar botao de remover
    const btn_remover = document.createElement("button");
    btn_remover.textContent = "❌"

    // criar evento de remover tarefa
    btn_remover.addEventListener("click", function(){
        lista.removeChild(li);
    });

    // adicionar o texto e o botao dentro da li
    li.appendChild(span);
    li.appendChild(btn_remover);

    // adicionar os elementos dentro da lista
    lista.appendChild(li)

    // limpa e foca o campo input
    tarefaInput.value = "";
    tarefaInput.focus();

}

// evento do botao de adicionar
btn_adicionar.addEventListener("click", adicionarTarefa);

// evento para adicionar tarefa pressionando Enter
tarefaInput.addEventListener("keydown", function(event){
    if (event.key === "Enter"){
        adicionarTarefa();
    }
});

// evento de limpar lista
btn_limpar.addEventListener("click", function(){
    lista.innerHTML = ""; // remover todos os itens
});