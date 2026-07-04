import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import DeveloperDashboard from './componant1/DeveloperDashboard.jsx'


function App() { 
    const [formdata, setFormdata] = useState({
        projectid: "",
        projectname: "",
        rollno: "",
        studentname: "",
        department: "",
        year: "",
        frontend: "",
        backend: "",
        database_name: "",
        guide: "",
        duration: ""
    });
    
const handleChange = (e) => {
    setFormdata({
        ...formdata,
        [e.target.name]: e.target.value
    });

} 
 const handleSubmit = async (e) => {
    e.preventDefault();
    console .log("handleSubmit called");

    try {
        const response = await fetch("http://localhost:8080/project/save", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formdata)
        });

        if (response.ok) {
            alert("Project Registered Successfully");

            setFormdata({
                projectid: "",
                projectname: "",
                rollno: "",
                studentname: "",
                department: "",
                year: "",
                frontend: "",
                backend: "",
                database_name: "",
                guide: "",
                duration: ""
            })

        } else {
            alert("Failed to Register");
        }

    } catch (error) {
        console.log(error);
    }
}


    
 


  return(
    <>
    {/*
       <h1>PROJECT ANALYSIS FORM</h1>
       Project Id:
       <label>Project Name:</label><input type="text" name:Project_Nme></input>
       <label>RollNo:</label><input type="text" name:RollNo></input>
       <label>Student Name:</label><input type="text" name:Student_Name></input>
       <label>Department:</label><input type="text" name:Department></input>
       <label>Year_Of_Project:</label><input type="text" name:Year_Of_Project></input>
       */}
    <meta charset="UTF-8"></meta>
    <div className="form-container">
    <h1>PROJECT ANALYSIS FORM</h1>

    <div className="form-group">
        <label>Project ID</label><input type="text" name="projectid" onChange={handleChange}></input>
    </div>
    <div className="form-group">
        <label>Project Name</label> <input type="text"name="projectname" onChange={handleChange}></input>
    </div>
    <div className="form-group">
        <label>Roll No</label> <input type="text" name="rollno" onChange={handleChange}></input>
    </div>
    <div className ="form-group">
        <label>Student Name</label> <input type="text" name="studentname" onChange={handleChange}></input>
    </div>
    <div className="form-group">
        <label>Department</label><input type="text" name="department" onChange={handleChange}></input>
    </div>
    <div className="form-group">
        <label>Year Of Project</label> <input type="text" name="year" onChange={handleChange}></input>
    </div>
    <div className="form-group">
        <label> Guide</label> <input type="text" name="guide" onChange={handleChange}></input>
    </div>
    <div className="form-group">
        <label> Front End</label>
         <select id="d1" name="frontend" onChange={handleChange}>
            <option> react js</option>
            <option>next js</option>
            <option>anglur</option>
        </select>

    </div>
    <div className="form-group">
        <label> Back End</label>
         <select id="d2" name="backend" onChange={handleChange}>
            <option> Spring Boot</option>
            <option>ASP</option>
            <option>Node</option>
        </select>

    </div>
    <div className="form-group">
        <label> Database</label>
         <select id="d3" name="database_name" onChange={handleChange}>
            <option> MySql</option>
            <option>MangoDB</option>
            <option>Oracal</option>
        </select>

    </div>
    <div className="form-group" onChange={handleChange }>
        <label> Project Duration</label>
         <select id="d3" name="duration" onChange={handleChange}>
            <option> 2024-2025</option>
            <option>2025-2026</option>
            <option>2026-2027</option>
        </select>

    </div>

    
    <button  onClick={handleSubmit} type="submit">Submit</button>
    
</div>  
 

    {/*<Projectform/> */}
    <DeveloperDashboard />
    </>
);
}
   



export default App

