import { useEffect, useState } from "react";

function DeveloperDashboard() {

    const [projects, setProjects] = useState([]);

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {

        const response = await fetch("http://localhost:8080/project/all");

        const data = await response.json();

        setProjects(data);

    };

    const approveProject = async (id) => {

        await fetch(`http://localhost:8080/project/approve/${id}`, {
            method: "PUT"
        });

        loadProjects();

    };

    return (
     <form> 

        <div>

            <h2>Developer Dashboard</h2>

            <table border="1">

                <thead>

                    <tr>
                        <th>Project ID</th>
                        <th>Project Name</th>
                        <th>Student</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {projects.map((project) => (

                        <tr key={project.projectid}>

                            <td>{project.projectid}</td>

                            <td>{project.projectname}</td>

                            <td>{project.studentname}</td>

                            <td>{project.status}</td>

                            <td>

                                {
                                    project.status === "APPROVED"

                                    ?

                                    <button disabled>
                                        Approved
                                    </button>

                                    :

                                    <button
                                        onClick={() => approveProject(project.projectid)}
                                    >
                                        Approve
                                    </button>

                                }

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
        </form>

    );

}

export default DeveloperDashboard;