class ToDoEndpoint {
    constructor(path = `https://jsonplaceholder.typicode.com/todos/1`) {
        this.path = path;
    }

    async fetchToDo() {
        const response = await fetch(this.path);
        const data = await response.json();
        return data;
    }
}

class UserEndpoint {
    constructor(path = `https://jsonplaceholder.typicode.com/users/1`) {
        this.path = path;
    }

    async fetchUser() {
        const response = await fetch(this.path);
        const data = await response.json();
        return data;
    }
}

async function getAllData() {
    const toDoEndpoint = new ToDoEndpoint();
    const userEndpoint = new UserEndpoint();
    try {
        const allResults = await Promise.all([
            toDoEndpoint.fetchToDo(),
            userEndpoint.fetchUser()
        ]);
        console.log('Promise.all output:');
        console.log('ToDo info:', allResults[0]);
        console.log('User info:', allResults[1])
    } catch (error) {
        console.error('Error:', error);
    }
}

async function getFirstData() {
    const toDoEndpoint = new ToDoEndpoint();
    const userEndpoint = new UserEndpoint();
    try {
        const firstResult = await Promise.race([
            toDoEndpoint.fetchToDo(),
            userEndpoint.fetchUser()
        ]);
        console.log('Promise.race output:', firstResult);
    } catch (error) {
        console.error('Error:', error);
    }
}

getAllData();
getFirstData();
