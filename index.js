// Cada tarefa será um objeto
const task = {
    id: Date.now(),
    text: "Criar To Do List",
    completed: false,
    category: "Estudos",
    priority: "high", // high, medium, low
    dueDate: "2026-01-14",
};

// Todas as tarefas em um array
let tasks = [];

// ADICIONAR TAREFA

function addTask(taskData){
    // 1. Validar se o texto não está vazio
    // 2. Criar objeto da tarefa com todas as propriedades
    // 3. Adicionar ao array tasks
    // 4. Salvar no localStorage
    // 5. Renderizar a lista
    // 6. Limpar o formulário
}

// DELETAR TAREFA

function deleteTask(taskId){
    // 1. Usar filter() para remover a tarefa do array
    // 2. Atualizar localStorage
    // 3. Re-renderizar
}

// MARCAR COMO CONCLUIDA

function toggleComplete(taskId) {
    // 1. Usar find() ou map() para encontrar a tarefa
    // 2. Inverter o valor de completed
    // 3. Atualizar localStorage
    // 4. Re-renderizar
}


// EDITAR TAREFA

function editTask(taskId, newText) {
    // 1. Encontrar a tarefa
    // 2. Atualizar o texto
    // 3. Salvar e re-renderizar
}

// RENDERIZAR LISTA (MAIS IMPORTANTE)

function renderTasks(tasksToRender = tasks) {
    // 1. Selecionar o container da lista
    // 2. Limpar HTML anterior
    // 3. Loop através do array de tarefas
    // 4. Para cada tarefa, criar HTML dinamicamente
    // 5. Adicionar event listeners (click, change, etc)
    // 6. Inserir no DOM
}

