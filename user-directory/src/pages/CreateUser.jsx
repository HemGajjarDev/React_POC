import { useNavigate } from "react-router-dom";
import { createUser } from "../services/userService";
import UserForm from "../components/UserForm";

export default function CreateUser() {
    const navigate = useNavigate();

    const handleCreate = (data) => {
        createUser(data);
        navigate('/');
    }
    return (
        <div className="row justify-content-center">
            <div className="col-md-6">
                <div className="card">
                    <div className="card-body">
                        <h3 className="card-title mb-3">Create User</h3>
                        <UserForm onSubmit={handleCreate} submitLabel="Create" />
                    </div>
                </div>
            </div>
        </div>
    );
}