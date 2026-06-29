console.log("Aplicativo iniciado!");

let totalTarefas = 0;

function adicionarTarefa() {
    let inputTarefa = document.querySelector("input");
    let tarefa = inputTarefa.value.trim();

    if (tarefa === "") {
        alert("Digite uma tarefa!");
        return;
    }

    let lista = document.getElementById("listaTarefas");
    let item = document.createElement("li");
    item.innerHTML = tarefa;

    item.onclick = function() {
        if (item.style.textDecoration === "line-through") {
            item.style.textDecoration = "none";
            item.style.opacity = "1";
        } else {
            item.style.textDecoration = "line-through";
            item.style.opacity = "0.6";
        }
    };

    lista.appendChild(item);

    inputTarefa.value = "";
    inputTarefa.focus();

    totalTarefas++;
    document.getElementById("contador").innerHTML = "Total de tarefas: " + totalTarefas;
}

function mostrarTela(tela) {
    let telas = document.querySelectorAll(".tela");
    telas.forEach(function(item) {
        item.classList.remove("ativa");
    });
    document.getElementById(tela).classList.add("ativa");
}

function alterarTema() {
    let escolha = document.getElementById("tema").value;
    if (escolha === "escuro") {
        document.body.classList.add("escuro");
        localStorage.setItem("tema", "escuro");
    } else {
        document.body.classList.remove("escuro");
        localStorage.setItem("tema", "claro");
    }
}

window.onload = function() {
    let temaSalvo = localStorage.getItem("tema");
    if (temaSalvo === "escuro") {
        document.body.classList.add("escuro");
        document.getElementById("tema").value = "escuro";
    }
}