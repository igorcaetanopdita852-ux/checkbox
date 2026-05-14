let tarefas = [];

        const inputDescricao = document.getElementById('inputDescricao');
        const listaContainer = document.getElementById('listaTarefas');

        //  adiciona uma  tarefa
        function adicionarTarefa() {
            const descricao = inputDescricao.value.trim();

            if (descricao === "") {
                alert("Por favor, digite uma descrição.");
                return;
            }
            
            const novaTarefa = {        // Cria o objeto e adiciona ao array
                descricao: descricao,
                status: false 
            };

            tarefas.push(novaTarefa);
            

            // Limpa o input e atualiza a tela
            inputDescricao.value = "";
            renderizarTarefas();

            let li = document.createElement('li');
            li.innerHTML = inputDescricao.value;
            listaContainer.appendChild(li);
        }

        // muda o status da checkbox
        function alternarStatus(index) {
            tarefas[index].status = !tarefas[index].status;
            renderizarTarefas();
        }

        function renderizarTarefas() {
            listaContainer.innerHTML = ""; // Limpa a lista atual

            tarefas.forEach((tarefa, index) => {
                const div = document.createElement('div');
                div.className = 'tarefa-item';

                // Cria o checkbox
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = tarefa.status;
                checkbox.onclick = () => alternarStatus(index);

                // Cria o texto da tarefa
                const span = document.createElement('span');
                span.textContent = tarefa.descricao;
                if (tarefa.status) {
                    span.className = 'concluida';
                }

                div.appendChild(checkbox);
                div.appendChild(span);
                listaContainer.appendChild(div);
            });
        }

