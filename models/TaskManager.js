class Task {
    constructor(id, title, description, completed = false) {
        this.id = id || Date.now();
        this.title = title;
        this.description = description;
        this.completed = completed;
    }

    toggle() {
        this.completed = !this.completed;
    }
}

class TaskManager {
    constructor(tasksArray = []) {
        // Convierte los datos de la cookie en objetos reales
        this.tasks = tasksArray.map(t => new Task(t.id, t.title, t.description, t.completed));
    }

    add(title, description) {
        const newTask = new Task(null, title, description);
        this.tasks.push(newTask);
    }

    delete(id) {
        this.tasks = this.tasks.filter(t => t.id != id);
    }

    toggle(id) {
        const task = this.tasks.find(t => t.id == id);
        if (task) task.toggle();
    }

    getTasks() {
        return this.tasks;
    }
}

module.exports = { Task, TaskManager };