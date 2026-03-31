// Array to store all tasks
let tasks = [];
let editingId = null; // Track which task is being edited

// Get DOM elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const editModal = document.getElementById('editModal');
const editInput = document.getElementById('editInput');
const saveEditBtn = document.getElementById('saveEditBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');

// Add event listeners
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

editInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        saveEdit();
    }
});

saveEditBtn.addEventListener('click', saveEdit);
cancelEditBtn.addEventListener('click', closeEditModal);

// Add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    // Don't add empty tasks
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    // Create a task object
    const task = {
        id: Date.now(), // Unique ID using timestamp
        text: taskText,
        completed: false
    };
    
    // Add task to array
    tasks.push(task);
    
    // Clear input field
    taskInput.value = '';
    taskInput.focus();
    
    // Save to localStorage
    saveTasks();
    
    // Render the list
    renderTasks();
}

// Delete a task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// Open edit modal
function openEditModal(id) {
    editingId = id;
    const task = tasks.find(task => task.id === id);
    if (task) {
        editInput.value = task.text;
        editInput.focus();
        editModal.classList.add('show');
    }
}

// Close edit modal
function closeEditModal() {
    editingId = null;
    editModal.classList.remove('show');
}

// Save edited task
function saveEdit() {
    if (editingId === null) return;
    
    const newText = editInput.value.trim();
    if (newText === '') {
        alert('Task cannot be empty!');
        return;
    }
    
    const task = tasks.find(task => task.id === editingId);
    if (task) {
        task.text = newText;
        saveTasks();
        renderTasks();
        closeEditModal();
    }
}

// Toggle task completion
function toggleTask(id) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
    }
    renderTasks();
}

// Render all tasks to the DOM
function renderTasks() {
    taskList.innerHTML = ''; // Clear the list
    
    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="empty-message">No tasks yet. Add one to get started!</li>';
        return;
    }
    
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <span class="task-text" onclick="toggleTask(${task.id})">${task.text}</span>
            <div class="button-group">
                <button class="edit-btn" onclick="openEditModal(${task.id})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
        
        taskList.appendChild(li);
    });
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
    const saved = localStorage.getItem('tasks');
    if (saved) {
        tasks = JSON.parse(saved);
    }
}

// Load tasks and render
loadTasks();
renderTasks();
