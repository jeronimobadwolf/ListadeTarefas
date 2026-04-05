let contador = 0;
let input = document.getElementById("inputTarefa");
let btnAdd = document.getElementById("btn-add");
let main = document.getElementById("areaLista");

function addTarefa() {
    let valorInput = input.value; // Corrigido para 'value' minúsculo

    if ((valorInput !== "") && (valorInput !== null) && (valorInput !== undefined)) {
       
        ++contador;

        // Usando crases (`) no início e no fim para o bloco HTML
        let novoItem = `
        <div id="${contador}" class="item">
            <div onclick="marcarTarefa(${contador})" class="item-icone">
                <i id="icone_${contador}" class="fa-regular fa-circle"></i>
            </div>
            <div onclick="marcarTarefa(${contador})" class="item-nome">
                ${valorInput} 
            </div>
            <div class="item-botao">
                <button onclick="deletar(${contador})" class="delete"><i class="fa-regular fa-trash-can"></i>Delete</button>
            </div>
        </div>`;

        main.innerHTML += novoItem;
        
        // Limpar o campo após adicionar
        input.value = "";
        input.focus();
        
    } // Fechamento do IF que faltava
}

function deletar(id) {
    var tarefa = document.getElementById(id);

    // 1. Adiciona a classe que inicia a animação suave
    tarefa.classList.add("item-removendo");

    // 2. Espera 300ms (tempo da transição CSS) antes de remover de vez do HTML
    setTimeout(() => {
        tarefa.remove();
    }, 300);
}



function marcarTarefa(id) {
    var item = document.getElementById(id);
    var classe = item.getAttribute("class");
    var icone = document.getElementById("icone_" + id);

    if (classe == "item") {
        // Se estiver desmarcado, ele MARCA
        item.classList.add("clicado");

        icone.classList.remove("fa-circle");
        icone.classList.add("fa-check-circle");

        // Move para o final da lista automaticamente
        item.parentNode.appendChild(item);

    } else {
        // Se já tiver a classe "clicado", ele DESMARCA
        item.classList.remove("clicado");

        icone.classList.remove("fa-check-circle");
        icone.classList.add("fa-circle");
    }
}
function atualizarRelogio() {
    const display = document.getElementById('container-projeto');
    const agora = new Date();
    
    const data = agora.toLocaleDateString('pt-BR');
    const hora = agora.toLocaleTimeString('pt-BR');
    
    // Inserindo a informação no HTML
    display.textContent = `${data} - ${hora}`;
}

// Atualiza a cada segundo
setInterval(atualizarRelogio, 1000);
atualizarRelogio();

