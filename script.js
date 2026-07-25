const tasksList = document.getElementById('tasksList');
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');

const STORAGE_KEY = 'dailyHabitTrackerHabits';
let habits = [];

function saveHabits() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

function loadHabits() {
    const storedHabits = localStorage.getItem(STORAGE_KEY);
    return storedHabits ? JSON.parse(storedHabits) : [];
}

function createTaskItem(habit) {
    const listItem = document.createElement('li');
    listItem.className = 'task-item';
    listItem.dataset.id = habit.id;

    if (habit.completed) {
        listItem.classList.add('completed');
    }

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = habit.completed;
    checkbox.setAttribute('aria-label', `Mark ${habit.text} as completed`);

    const label = document.createElement('label');
    label.className = 'task-label';
    label.textContent = habit.text;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-btn';
    deleteButton.textContent = 'Delete';

    listItem.append(checkbox, label, deleteButton);
    return listItem;
}

function render() {
    tasksList.innerHTML = '';

    if (habits.length === 0) {
        return;
    }

    const fragment = document.createDocumentFragment();

    habits.forEach((habit) => {
        fragment.appendChild(createTaskItem(habit));
    });

    tasksList.appendChild(fragment);
}

function addHabit() {
    const text = taskInput.value.trim();

    if (text === '') {
        taskInput.focus();
        return;
    }

    const newHabit = {
        id: Date.now(),
        text,
        completed: false,
    };

    habits.push(newHabit);
    saveHabits();
    render();

    taskInput.value = '';
    taskInput.focus();
}

function toggleHabitCompletion(habitId) {
    habits = habits.map((habit) => {
        if (habit.id === habitId) {
            return {
                ...habit,
                completed: !habit.completed,
            };
        }

        return habit;
    });

    saveHabits();
    render();
}

function deleteHabit(habitId) {
    habits = habits.filter((habit) => habit.id !== habitId);
    saveHabits();
    render();
}

addBtn.addEventListener('click', (event) => {
    event.preventDefault();
    addHabit();
});

taskInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        addHabit();
    }
});

tasksList.addEventListener('click', (event) => {
    const taskItem = event.target.closest('.task-item');
    if (!taskItem) {
        return;
    }

    const habitId = Number(taskItem.dataset.id);

    if (event.target.matches('.task-checkbox')) {
        toggleHabitCompletion(habitId);
        return;
    }

    if (event.target.matches('.delete-btn')) {
        deleteHabit(habitId);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    habits = loadHabits();
    render();
});
