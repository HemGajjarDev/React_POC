import { Link, useNavigate, useParams } from "react-router-dom";
import { getUserById, updateUser } from "../services/userService";
import UserForm from "../components/UserForm";

export default function EditUser() {
    const { id } = useParams();
    const navigate = useNavigate();
    const user = getUserById(id);

    if (!user) {
        return <div className="alert alert-danger">User not found. <Link to="/">Go back</Link></div>;
    }
    const handleUpdate = (data) => {
        updateUser(id, data);
        navigate(`/users/${id}`);
    }

    return (
        <div className="row justify-content-center">
            <div className="col-md-6">
                <div className="card">
                    <div className="card-body">
                        <h3 className="card-title mb-3">Edit User</h3>
                        <UserForm initialData={user} onSubmit={handleUpdate} submitLabel="Update" />
                    </div>
                </div>
            </div>
        </div>
    );
}