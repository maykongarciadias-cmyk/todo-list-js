const botao = document.getElementById('btn-add');
const listaDeTarefas = document.getElementById('lista-tarefas');
const tarefainput = document.getElementById('input-tarefa');

botao.addEventListener('click', function () {
    if (tarefainput.value.trim() === "") {
        alert('A tarefa precisa de um título');
    } else {
        const novoItem = document.createElement('li');
        novoItem.innerHTML = `<input type="checkbox"> <label> ${tarefainput.value} </label>`;
        listaDeTarefas.appendChild(novoItem);
        tarefainput.value = "";
        tarefainput.focus();
    }
});

listaDeTarefas.addEventListener('change', function (event) {
    if (event.target.type === 'checkbox' && event.target.checked == true) {
        const itemLi = event.target.parentElement;
        itemLi.style.textDecoration = 'line-through';
        setTimeout(function () {
            itemLi.remove();
        }, 500);
    }
});