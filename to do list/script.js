document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('new-task-input');
  const addBtn = document.getElementById('add-task-btn');
  const taskList = document.getElementById('task-list');

 
  addBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (text !== '') {
      addTask(text);
      input.value = '';
      input.focus();
    }
  });

  // Optionally, allow "Enter" key to add
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      addBtn.click();
    }
  });

  function addTask(text) {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = text;

    const btnContainer = document.createElement('div');
    btnContainer.className = 'task-buttons';

    const completeBtn = document.createElement('button');
    completeBtn.textContent = '✔';
    completeBtn.className = 'complete-btn';
    completeBtn.addEventListener('click', () => {
      li.classList.toggle('completed');
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', () => {
      taskList.removeChild(li);
    });

    btnContainer.appendChild(completeBtn);
    btnContainer.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(btnContainer);

    taskList.appendChild(li);
  }
});
