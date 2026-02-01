async function getToDo() {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/1`)
        if (!response.ok) {
            throw new Error('Request failed');
        }
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.error('An error occurred:', error);
        throw error;
    }
}

async function getUser() {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/1`)
        if (!response.ok) {
            throw new Error('Request failed');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('An error occurred:', error);
        throw error;
    }
}

async function fetchAll() {
    try {
        const allResults = await Promise.all([getToDo(), getUser()]);
        console.log('Promise.all output ', allResults);
        return { allResults };
    } catch (error) {
        console.error(error);
    }
}

async function fetchRace() {
    try {
        const raceResults = await Promise.race([getToDo(), getUser()]);
        console.log('Promise.race output ', raceResults);
        return { raceResults };
    } catch (error) {
        console.error(error);
    }
}

fetchAll();
fetchRace();
