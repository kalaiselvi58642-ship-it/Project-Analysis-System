import { useEffect, useState } from "react";

function Projectform () {

const [projects,setProjects]=useState([]);

useEffect(()=>{
loadProjects();
},[]);

const loadProjects=async()=>{

const response=await fetch("http://localhost:8080/getAll");
const data=await response.json();
setProjects(data);

};

const approveProject=async(id)=>{

await fetch(`http://localhost:8080/approve/${id}`,{
method:"PUT"
});

loadProjects();

};

const deleteProject=async(id)=>{

await fetch(`http://localhost:8080/delete/${id}`,{
method:"DELETE"
});

loadProjects();

};

return(

<div>

<h2>Registered Projects</h2>

<table border="1">

<thead>

<tr>

<th>Project Id</th>
<th>Project Name</th>
<th>Roll No</th>
<th>Student</th>
<th>Department</th>
<th>Year</th>
<th>Frontend</th>
<th>Backend</th>
<th>Database</th>
<th>Guide</th>
<th>Duration</th>
<th>Status</th>
<th>Approve</th>
<th>Delete</th>

</tr>

</thead>

<tbody>

{
projects.map((p)=>(

<tr key={p.projectid}>

<td>{p.projectid}</td>
<td>{p.projectname}</td>
<td>{p.rollno}</td>
<td>{p.studentname}</td>
<td>{p.department}</td>
<td>{p.year}</td>
<td>{p.frontEnd}</td>
<td>{p.backEnd}</td>
<td>{p.database_name}</td>
<td>{p.guide}</td>
<td>{p.duration}</td>
<td>{p.status}</td>

<td>

<button
onClick={()=>approveProject(p.projectid)}
>
Approve
</button>

</td>

<td>

<button
onClick={()=>deleteProject(p.projectid)}
>
Delete
</button>

</td>

</tr>

))

}

</tbody>

</table>

</div>

);

}

export default Projectform;