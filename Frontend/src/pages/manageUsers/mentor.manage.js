// src/pages/Users.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./manage.css";
import getStaff from "../../data/mentor.data";

export function Mentors() {
    const navigate = useNavigate();
    const [mentors, setMentors] = useState([]);
    useState(() => {
        getStaff().then(data => {
            setMentors(data);
        });
    }, []);

    const [form, setForm] = useState({
        StaffName: "",
        EmailAddress: "",
        MobileNo: "",
        Description: "",
        Password: ""
    });
    const [edit, setEdit] = useState(null);

    async function save() {
        const url = edit
            ? `http://localhost:5000/staffs/${edit.StaffID}`
            : `http://localhost:5000/staffs`;

        const method = edit ? "PUT" : "POST";

        const res = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            body: JSON.stringify(form)
        });

        const result = await res.json();

        if (!result.error) {
            getStaff().then(data => setMentors(data));
        }

        setForm({
            StaffName: "",
            EmailAddress: "",
            MobileNo: "",
            Description: "",
            Password: ""
        });

        setEdit(null);
    }

    async function deleteMentor(id) {
    await fetch(`http://localhost:5000/staffs/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    });

    getStaff().then(data => setMentors(data));
}

    return (
        <div className="managment-container" align="center">
            <div className="rightsection">
                <div className="buttoncontainer" style={{ textAlign: "center" }}>
                    <button className="btn" onClick={() => navigate("/admin/users/mentors")}>Mentors</button>
                    <button className="btn" onClick={() => navigate("/admin/users/students")}>Students</button>
                    <button className="btn" onClick={() => navigate("/admin/users/assign")}>Assign Mentor</button>
                    <button className="btn" onClick={() => navigate("/admin/users/roles")}>Roles</button>
                </div>
                <h3>Mentors</h3>

                {/* Inline Form */}
                <div className="card p-3 mb-3">
                    <h5>{edit ? "Edit Mentor" : "Add Mentor"}</h5>
                    <input
                        className="form-control mb-2"
                        placeholder="Name"
                        value={form.StaffName}
                        onChange={e => setForm({ ...form, StaffName: e.target.value })}
                    />
                    <input
                        className="form-control mb-2"
                        placeholder="Email"
                        value={form.EmailAddress}
                        onChange={e => setForm({ ...form, EmailAddress: e.target.value })}
                    />
                    <input
                        type="number"
                        className="form-control mb-2"
                        placeholder="Phone"
                        value={form.MobileNo}
                        onChange={e => setForm({ ...form, MobileNo: e.target.value })}
                    />
                    <input
                        className="form-control mb-2"
                        placeholder="Description"
                        value={form.Description}
                        onChange={e => setForm({ ...form, Description: e.target.value })}
                    />
                    <input
                        className="form-control mb-2"
                        placeholder="Password"
                        value={form.Password}
                        onChange={e => setForm({ ...form, Password: e.target.value })}
                    />
                    <button className="btn btn-primary me-2" onClick={save}>Save</button>
                    {edit && (
                        <button
                            className="btn btn-secondary"
                            onClick={() => {
                                setEdit(null);
                                setForm({ StaffName: "", EmailAddress: "", MobileNo: "", Description: "", Password: "" });
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </div>

                {/* Table */}
                <table className="table table-bordered table-striped">
                    <thead>
                        <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Description</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {mentors.map(m => (
                            <tr key={m.StaffID}>
                                <td>{m.StaffID}</td>
                                <td>{m.StaffName}</td>
                                <td>{m.EmailAddress}</td>
                                <td>{m.MobileNo}</td>
                                <td>{m.Description}</td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-info me-2"
                                        onClick={() => { setEdit(m); setForm(m); }}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => deleteMentor(m.StaffID)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}