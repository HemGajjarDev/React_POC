
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Pagination from '../components/Pagination';
import { getUsers, deleteUser } from '../services/userService';

const PAGE_SIZE = 5;

export default function UserList() {
    const [users, setUsers] = useState(getUsers);
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);


    const term = search.toLowerCase();
    const filteredUsers = users.filter((user) =>
        [user.name, user.email, user.phone, user.address]
            .some((field) => field.toLowerCase().includes(term))
    );


    const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
    const page = Math.min(currentPage, totalPages);
    const start = (page - 1) * PAGE_SIZE;
    const paginatedUsers = filteredUsers.slice(start, start + PAGE_SIZE);

    const handleSearch = (e) => {
        setSearch(e.target.value);
        setCurrentPage(1);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            deleteUser(id);
            setUsers(getUsers());
        }
    };

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="mb-0">Users</h2>
                <Link to="/users/new" className="btn btn-primary">+ Add User</Link>
            </div>

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Search by name, email, phone or address..."
                value={search}
                onChange={handleSearch}
            />

            <table className="table table-striped table-hover align-middle">
                <thead className="table-dark">
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Age</th>
                        <th className="text-end">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {paginatedUsers.length === 0 ? (
                        <tr>
                            <td colSpan="6" className="text-center text-muted">No users found</td>
                        </tr>
                    ) : (
                        paginatedUsers.map((user, index) => (
                            <tr key={user.id}>
                                <td>{start + index + 1}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                                <td>{user.age}</td>
                                <td className="text-end">
                                    <Link to={`/users/${user.id}`} className="btn btn-sm btn-info me-1">View</Link>
                                    <Link to={`/users/${user.id}/edit`} className="btn btn-sm btn-warning me-1">Edit</Link>
                                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(user.id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            <div className="d-flex justify-content-between align-items-center">
                <small className="text-muted">
                    Showing {paginatedUsers.length} of {filteredUsers.length} users
                </small>
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={setCurrentPage} />
            </div>
        </>
    );
}