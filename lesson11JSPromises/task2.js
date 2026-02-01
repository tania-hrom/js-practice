function getToDo() {
    return fetch(`https://jsonplaceholder.typicode.com/todos/1`)
        .then(response => response.json());
}

function getUser() {
    return fetch(`https://jsonplaceholder.typicode.com/users/1`)
        .then(response => response.json());
}

Promise.all([getToDo(), getUser()])
    .then(([toDo, user]) => {
        console.log(`Promise.all output `);
        console.log(`ToDo info is :`, toDo);
        console.log(`User info is:`, user);
    })
    .catch(error => console.error(error));

Promise.race([getToDo(), getUser()])
    .then(result => {
        console.log(`Promise.race output `, result);
    })
    .catch(error => console.error(error));
