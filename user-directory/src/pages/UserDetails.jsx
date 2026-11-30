import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteUser, getUserById } from "../services/userService";


export default function UserDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const user = getUserById(id);

    if (!user) {
        return <div className="alert alert-danger">User not found. <Link to="/">Go back</Link></div>;
    }

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            deleteUser(id);
            navigate('/');
        }
    }

    return (
        <div className="row justify-content-center">
            <div className="col-md-6">
                <div className="card">
                    <div className="card-header">
                        <h4 className="mb-0">{user.name}</h4>
                    </div>
                    <div className="card-body">
                        <p><strong>Age:</strong> {user.age}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Phone:</strong> {user.phone}</p>
                        <p className="mb-0"><strong>Address:</strong> {user.address}</p>
                    </div>
                    <div className="card-footer">
                        <Link to={`/users/${id}/edit`} className="btn btn-warning me-2">Edit</Link>
                        <button className="btn btn-danger me-2" onClick={handleDelete}>Delete</button>
                        <Link to="/" className="btn btn-secondary">Back</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}