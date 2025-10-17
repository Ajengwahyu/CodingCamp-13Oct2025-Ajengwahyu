let tasksDB = [];

function addTask() {
    const taskInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('date-input');

    if (validateData(taskInput.value, dateInput.value)) {
        const newTask = {
            task: taskInput.value,
            dueDate: dateInput.value
        };  
        tasksDB.push(newTask);
        renderTasks();

        taskInput.value = '';
        dateInput.value = '';
    }
}

function renderTasks(list = tasksDB) {
    const taskListSection = document.getElementById('task-list');
    taskListSection.innerHTML = '';

    if (list.length === 0) {
        taskListSection.innerHTML = '<li>No tasks found</li>';
        return;
    }

    list.forEach((taskObj, index) => {
        taskListSection.innerHTML += `
        <li class="flex justify-between items-center border-b py-2">
            <span>${taskObj.task} - Due: ${taskObj.dueDate}</span>
            <button class="bg-red-500 text-white rounded p-2" onclick="deleteTask(${index});">Delete</button>
        </li>`;
    });   
}

function deleteAll() {
     if (confirm("Delete all tasks?")) {
        tasksDB = [];
        renderTasks();
     }   
}

function deleteTask(index) {
    tasksDB.splice(index, 1);
    renderTasks();
}

function filterTask() { 
     const dateInput = document.getElementById('date-input').value.trim();

  if (dateInput === '') {
    renderTasks(tasksDB);
    alert('Showing all tasks (no date filter).');
    return;
  }

  const filtered = tasksDB.filter(task => task.dueDate === dateInput);

  if (filtered.length === 0) {
    alert(`No tasks found for the selected date: ${dateInput}.`);
  }

  renderTasks(filtered);
}

function showAllTasks() {
  renderTasks(tasksDB);
}

function validateData(task, dueDate) {
    if (task.trim() === '' || dueDate.trim() === '') {
        alert('Please enter both task and due date.');
        return false;   
    }
    return true;    
}