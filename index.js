        let tasks = [];

        function addtask() {
            let textTask = document.getElementById("text-task").value
            let infoCategory = document.getElementById("category").value
            let infoPriority = document.getElementById("priority").value
            let infoDate = document.getElementById("date").value

            if(!textTask || !infoDate){
                alert("Por favor, preencha a tarefa e data.");
                return;
            }

            const newTask = {
                id: Date.now(), // ID único para facilitar a remoção
                text: textTask,
                category: infoCategory,
                priority: infoPriority,
                date: infoDate,
                completed: false
            };

            tasks.push(newTask);

            renderTasks();

            saveTasks();

            document.getElementById("text-task").value = "";

            // Limpa categoria
            document.getElementById("category").value = "Não definido";

            // Limpa prioreidade
            document.getElementById("priority").value = "Não definido";

            // Limpa data
            document.getElementById("date").value = ""


        }

        function renderTasks(tasksToRender = tasks) {
            const listElement = document.getElementById("task-list")
            // Limpar a lista
            listElement.innerHTML = "";
            // Loop pelo array tasks
            tasksToRender.forEach((task) => {
                // Cria o HTML completo para cada tarefa
                const div = document.createElement("div");
                div.className = `task-item ${task.completed ? "done" : ""}`;

                div.innerHTML = `
                    <div class="task-content">
                        <div class="task-main">
                            <input type="checkbox" ${task.completed ? "checked" : ""}
                                onclick="toggleComplete(${task.id})">
                            <span class="task-text">${task.text}</span>
                        </div>

                        <div class="task-meta">
                            <span class="tag category">${task.category}</span>
                            <span class="tag priority">${task.priority}</span>
                            <span class="tag date">${task.date}</span>
                        </div>
                    </div>

                    <button onclick="deleteTask(${task.id})" class="btn-delete">Excluir</button>
                `;
                
                listElement.appendChild(div);
            });

            updateStats();
        }

        function updateStats() {
            const total = tasks.length;
    
            const active = tasks.filter(task => !task.completed).length;

            const completed = tasks.filter(task => task.completed).length;

            document.querySelector('.stats-total').textContent = total;
            document.querySelector('.stats-active').textContent = active;
            document.querySelector('.stats-done').textContent = completed;
        }
        
        function deleteTask(id) {
            // Remover do array
            tasks = tasks.filter(task => task.id !== id);
            // Chamar renderTasks() novamente
            renderTasks();
            saveTasks();
        }

        function toggleComplete(id) {
            // Encontrar a task no array
            const task = tasks.find(task => task.id === id);
            if (task) {
                task.completed = !task.completed;
            }
            renderTasks();
            saveTasks();
        }

        function filterTasks(filterType){

            let filteredTasks;

            if(filterType === "all"){
                filteredTasks = tasks;
            } else if (filterType == "active"){
                filteredTasks = tasks.filter(task => !task.completed)
            } else if (filterType === "completed"){
                filteredTasks = tasks.filter(task => task.completed)
            }

            renderTasks(filteredTasks)
        }

        // Adiciona listeners nos botões de filtro
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const filterType = btn.dataset.filter;
                filterTasks(filterType);
        
                // Remove 'active' de todos e adiciona no clicado
                document.querySelectorAll('.filter-btn').forEach(b => {
                    b.classList.remove('active');
                });
                btn.classList.add('active');
            });
        });

        function searchTasks() {
            // 1. Pegar o valor do input de pesquisa
            const searchTerm = document.getElementById('searchTasks').value;
    
            // 2. Filtrar tarefas que contêm o termo
            const filtered = tasks.filter(task => {

               return task.text.toLowerCase().includes(searchTerm.toLowerCase())

                // Retorne true se o texto da tarefa contém o termo buscado
                // Não esqueça de converter para minúsculas!
            });
    
            // 3. Renderizar as tarefas filtradas
            renderTasks(filtered);
        }


        // LOCAL STORAGE
        function saveTasks() {
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }

        function loadTasks() {
            // Recuperar array
            const saved = localStorage.getItem('tasks');
    
            if (saved) {
                tasks = JSON.parse(saved);
                renderTasks();
            }
        }

        // Carregar ao iniciar
        loadTasks();

