const STORAGE_KEY = 'users';
const seedUsers = [
    { id: '1', name: 'John Smith', age: 32, email: 'john@example.com', phone: '9876543210', address: '12 Park Street, New York' },
    { id: '2', name: 'Emma Johnson', age: 28, email: 'emma@example.com', phone: '9876543211', address: '45 Lake Road, Chicago' },
    { id: '3', name: 'Michael Brown', age: 41, email: 'michael@example.com', phone: '9876543212', address: '78 Hill Avenue, Boston' },
    { id: '4', name: 'Sophia Davis', age: 25, email: 'sophia@example.com', phone: '9876543213', address: '9 River Lane, Seattle' },
    { id: '5', name: 'David Wilson', age: 37, email: 'david@example.com', phone: '9876543214', address: '23 Oak Street, Austin' },
    { id: '6', name: 'Olivia Martinez', age: 30, email: 'olivia@example.com', phone: '9876543215', address: '56 Pine Road, Denver' },
    { id: '7', name: 'James Taylor', age: 45, email: 'james@example.com', phone: '9876543216', address: '34 Maple Drive, Miami' },
    { id: '8', name: 'Ava Anderson', age: 22, email: 'ava@example.com', phone: '9876543217', address: '67 Cedar Court, Dallas' },
]

function load() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedUsers));
    return seedUsers;
}

function save(users) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

export function getUsers() {
    return load();
}

export function getUserById(id) {
    return load().find((user) => user.id === id);
}

export function createUser(user) {
    const newUser = { ...user, id: Date.now().toString() };
    save([...load(), newUser]);
    return newUser;
}

export function updateUser(id, data) {
    save(load().map((user) => (user.id === id ? { ...data, id } : user)));
}

export function deleteUser(id) {
    save(load().filter((user) => user.id !== id));
}