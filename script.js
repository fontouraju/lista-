
const formulario = document.getElementById("formulario");
const campoTarefa = document.getElementById("campoTarefa");
const listaTarefas = document.getElementById("lista");

const chave = "listaTarefas";

let tarefas = JSON.parse(localStorage.getItem(chave)) || [];

function salvarTarefas() {
    localStorage.setItem(chave, JSON.stringify(tarefas));
}

function adicionarTarefa(texto) {

    const novaTarefa = {
        id: Date.now(),
        texto: texto.trim(),
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvarTarefas();
    renderizarTarefas();
}

function alternarTarefa(id) {

    tarefas = tarefas.map(function(tarefa) {

        if (tarefa.id === id) {
            return {
                ...tarefa,
                concluida: !tarefa.concluida
            };
        }

        return tarefa;
    });

    salvarTarefas();
    renderizarTarefas();
}

function removerTarefa(id) {

    tarefas = tarefas.filter(function(tarefa) {
        return tarefa.id !== id;
    });

    salvarTarefas();
    renderizarTarefas();
}

function renderizarTarefas() {

    listaTarefas.innerHTML = "";

    if (tarefas.length === 0) {
        listaTarefas.textContent = "Nenhuma tarefa aqui ainda! :)";
        return;
    }

    tarefas.forEach(function(tarefa) {

        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        const span = document.createElement("span");
        const botao = document.createElement("button");

        checkbox.type = "checkbox";
        checkbox.checked = tarefa.concluida;

        span.textContent = tarefa.texto;

        if (tarefa.concluida) {
            span.classList.add("concluida");
        }

        botao.textContent = "Excluir";

        checkbox.addEventListener("change", function() {
            alternarTarefa(tarefa.id);
        });

        botao.addEventListener("click", function() {
            removerTarefa(tarefa.id);
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(botao);

        listaTarefas.appendChild(li);
    });
}

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const texto = campoTarefa.value;

    if (texto.trim() === "") {
        return;
    }

    adicionarTarefa(texto);

    campoTarefa.value = "";
    campoTarefa.focus();
});

renderizarTarefas();
