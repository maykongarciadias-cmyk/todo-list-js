# ✅ To Do List — JavaScript Puro

Aplicação web interativa para gerenciamento de tarefas diárias, desenvolvida durante a trilha **Fundamentos de Desenvolvimento Web** (TIC em Trilhas / Venturus) com foco na prática de manipulação do DOM e eventos sem uso de frameworks.

🔗 **Acesse o projeto online:** [Clique aqui para testar](https://maykongarciadias-cmyk.github.io/todo-list-js/)

## 🚀 Funcionalidades
- **Adição dinâmica de tarefas:** Criação de novos itens (`<li>`) em tempo real na interface.
- **Validação de entrada:** Impede o cadastro de tarefas vazias ou compostas apenas por espaços em branco (`.trim()`).
- **Delegação de eventos:** Um único ouvinte na lista (`<ul>`) gerencia a marcação de todos os checkboxes, inclusive os adicionados dinamicamente.
- **Conclusão com feedback visual:** Risca o texto da tarefa concluída e a remove automaticamente da lista após 500ms.

## 🛠️ Tecnologias Utilizadas
- **HTML5** (estrutura semântica)
- **CSS3** (Flexbox para alinhamento e pseudo-classe `:nth-child` para estilização alternada)
- **JavaScript (ES6+)** (DOM API, `addEventListener`, `setTimeout`)