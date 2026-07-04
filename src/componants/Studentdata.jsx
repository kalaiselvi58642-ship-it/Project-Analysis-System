import { useState } from "react";


/*const student=[
   {rollno:1,tname:"kalai",stemail:"kalai@gmail.com"},
   {rollno:2,tname:"ramya",stemail:"ramya@gmail.com"},
   {rollno:3,tname:"sandhiya",stemail:"sandhiya@gmail.com"}
];*/




function Studentdata({sk}) {
    return(
       /* <div>
            <table rules="all" cellpadding="20px" cellspacing="20px" border="1px" align="center">
                <tr>
                    <th>Rollno</th>
                    <th>Name</th>
                    <th>Email id</th>
                </tr>
                
                <tr>
                    <td>{r}</td>
                    <td>{n}</td>
                    <td>{e}</td>
                </tr>
                {student.map((data) => (
                    <tr>
                        <td>{data.rollno}</td>
                        <td>{data.tname}</td>
                        <td>{data.stemail}</td>
                    </tr>
                ))}
            </table>
        </div>*/
            <div>
                <table rules="all" cellpadding="20px" cellspacing="20px" border="1px" align="center">
                    <tr>
                        <th>Name</th>
                        <th>CurrentAge</th>
                        <th>FutureAge</th>
                        <th>FutureProfession</th>
                        <th>DreamCompany</th>   
                        <th>DreamSalary</th>
                        <th>LifeGoals</th>

                    </tr>
                    {sk.map((st,index) => (
                        <tr  key={index}>
                            <td>{st.name}</td>
                            <td>{st.currentAge}</td>
                            <td>{st.futureAge}</td>
                            <td>{st.futureProfession}</td>
                            <td>{st.dreamCompany}</td>
                            <td>{st.dreamSalary}</td>
                            <td>{st.lifeGoals}</td>
                        </tr>
                    ))}
                </table>
            </div>
    )

}
export default Studentdata;