import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function UploadDocs({ role }) {
    const navigate = useNavigate();

    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [studentMentoringID, setStudentMentoringID] = useState("");
    const [studentMentorID, setStudentMentorID] = useState("");
    const [files, setFiles] = useState([]);

    // Fetch existing documents
    useEffect(() => {
        fetch("http://localhost:5000/studentMentorings", {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        })
            .then(res => res.json())
            .then(result => {
                if (!result.error) {
                    const docs = result.data
                        .filter(x => x.MentoringDocument)
                        .map(x => ({
                            id: x.StudentMentoringID,
                            StudentMentoringID: x.StudentMentoringID,
                            StudentMentorID: x.StudentMentorID,
                            MentoringDocument: x.MentoringDocument
                        }));

                    setUploadedFiles(docs);
                }
            });
    }, []);

    async function handleUpload() {

        for (let file of files) {

            const formData = new FormData();
            formData.append("StudentMentoringID", studentMentoringID);
            formData.append("StudentMentorID", studentMentorID);
            formData.append("MentoringDocument", file);

            const res = await fetch("http://localhost:5000/studentMentorings/upload", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                },
                body: formData
            });

            const result = await res.json();

            if (!result.error) {
                setUploadedFiles(prev => [
                    ...prev,
                    {
                        id: result.data.StudentMentoringID,
                        StudentMentoringID: studentMentoringID,
                        StudentMentorID: studentMentorID,
                        MentoringDocument: file.name
                    }
                ]);
            }
        }

        setFiles([]);
    }

    async function deleteDoc(id) {

        await fetch(`http://localhost:5000/studentMentorings/document/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });

        setUploadedFiles(uploadedFiles.filter(x => x.id !== id));
    }

    return (
        <div className="session-container py-4" style={{ marginTop: "60px" }}>
            <div className="leftsection" align="center">

                <h3>Upload Documents</h3>

                <input
                    type="text"
                    className="form-control my-3"
                    placeholder="Student Mentoring ID"
                    value={studentMentoringID}
                    onChange={e => setStudentMentoringID(e.target.value)}
                />

                <input
                    type="text"
                    className="form-control my-3"
                    placeholder="Student Mentor ID"
                    value={studentMentorID}
                    onChange={e => setStudentMentorID(e.target.value)}
                />

                <input
                    type="file"
                    className="form-control"
                    multiple
                    onChange={(e) => setFiles(Array.from(e.target.files))}
                />
                <button
                    className="btn btn-primary mt-2"
                    onClick={handleUpload}
                >
                    Upload
                </button>

                <table className="table table-bordered table-striped mt-3">
                    <thead>
                        <tr>
                            <th>Student Mentoring ID</th>
                            <th>Student Mentor ID</th>
                            <th>File Name</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {uploadedFiles.map(f => (
                            <tr key={f.id}>
                                <td>{f.StudentMentoringID}</td>
                                <td>{f.StudentMentorID}</td>
                                <td>{f.MentoringDocument}</td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => deleteDoc(f.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <button
                    className="btn btn-secondary mt-3"
                    onClick={() => navigate("/" + role + "/sessions")}
                >
                    Back to sessions
                </button>

            </div>
        </div>
    );
}