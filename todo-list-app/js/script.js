// JavaScript functionality for the to-do list application

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('date-input');
    const todoList = document.getElementById('todo-list');
    const filterInput = document.getElementById('filter-input');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        addTodo();
    });

    filterInput.addEventListener('input', filterTodos);

    function addTodo() {
        const todoText = todoInput.value.trim();
        const dateText = dateInput.value.trim();

        if (todoText === '' || dateText === '') {
            alert('Please enter both a to-do item and a date.');
            return;
        }

        const li = document.createElement('li');
        li.textContent = `${todoText} - ${dateText}`;
        li.appendChild(createDeleteButton());
        todoList.appendChild(li);

        todoInput.value = '';
        dateInput.value = '';
    }

    function createDeleteButton() {
        const button = document.createElement('button');
        button.textContent = 'Delete';
        button.addEventListener('click', (e) => {
            e.target.parentElement.remove();
        });
        return button;
    }

    function filterTodos() {
        const filterText = filterInput.value.toLowerCase();
        const todos = todoList.getElementsByTagName('li');

        Array.from(todos).forEach(todo => {
            const text = todo.textContent.toLowerCase();
            todo.style.display = text.includes(filterText) ? '' : 'none';
        });
    }
});