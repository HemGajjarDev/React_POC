// src/components/Navbar.jsx
import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="navbar navbar-dark bg-dark mb-4">
            <div className="container">
                <Link className="navbar-brand" to="/">User Directory</Link>
                <Link className="btn btn-outline-light btn-sm" to="/users/new">+ Add User</Link>
            </div>
        </nav>
    );
}