import { useState } from "react";
import { Link } from "react-router-dom";

const emptyUser = { name: '', age: '', email: '', phone: '', address: '' };

const fields = [
    { name: 'name', label: 'Full Name', type: 'text' },
    { name: 'age', label: 'Age', type: 'number' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'phone', label: 'Phone Number', type: 'tel' },
    { name: 'address', label: 'Address', type: 'textarea' },
];

export default function UserForm({ initialData = emptyUser, onSubmit, submitLabel }) {
    const [form, setForm] = useState(initialData);
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    const validate = () => {
        const errs = {};
        if (!form.name.trim()) errs.name = 'Name is required';
        if (!form.age || form.age < 1 || form.age > 120) errs.age = 'Enter a valid age (1-120)'
        if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
        if (!/^\d{10}$/.test(form.phone)) errs.phone = 'Phone number must be 10 digits';
        if (!form.address.trim()) errs.address = 'Address is required';
        return errs;
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length === 0) {
            onSubmit({ ...form, age: Number(form.age) })
        }
    }
    return (
        <form onSubmit={handleSubmit} noValidate>
            {fields.map(({ name, label, type }) => {
                const inputClass = `form-control ${errors[name] ? 'is-invalid' : ''}`;
                return (
                    <div className="mb-3" key={name}>
                        <label htmlFor={name} className="form-label">{label}</label>
                        {type === 'textarea' ? (
                            <textarea id={name} name={name} rows="3" className={inputClass}
                                value={form[name]} onChange={handleChange} />
                        ) : (
                            <input id={name} name={name} type={type} className={inputClass}
                                value={form[name]} onChange={handleChange} />
                        )}
                        <div className="invalid-feedback">{errors[name]}</div>
                    </div>
                );
            })}

            <button type="submit" className="btn btn-primary me-2">{submitLabel}</button>
            <Link to="/" className="btn btn-secondary">Cancel</Link>
        </form>
    );
}