import{useState,useEffect}from "react";
import axios from"axios";
function Students(){
    const[student,setStudent]=useState([]);
    const[id,SetId]=useState("");
    const[name,setName]=useState("");
    const[course,setCourse]=useState("");
    useEffect(()=>{
        getStudents();
    },[]);
function getStudents(){
    axios.get("http://localhost:3000/students")
    .then((response)=>{
        setStudent(response.data);
}).catch(()=>{
    console.log("Data not found");
});
    }
    function addStudents() {
  axios.post("http://localhost:3000/students", {
    id: id,
    name: name,
    course: course,
  })
  .then(() => {
    getStudents();
    setId("");
    setName("");
    setCourse("");
  })
  .catch(() => {
    console.log("Error adding student");
  });
}
  function updateStudent() {
  axios.put(`http://localhost:3000/students/${id}`, {
    id: id,
    name: name,
    course: course,
  })
  .then(() => {
    getStudents();
    setId("");
    setName("");
    setCourse("");
  })
  .catch(() => {
    console.log("Error updating student");
  });
}
  function editStudent(id) {
  axios.get(`http://localhost:3000/students/${id}`)
    .then((response) => {
      setId(data.id);
      setName(data.name);
      setCourse(data.course);
    })
    .catch(() => {
      console.log("Error fetching student");
    });
}
    function deleteStudent(id) {
  axios.delete(`http://localhost:3000/students/${id}`)
    .then(() => {
      getStudents();
    })
    .catch(() => {
      console.log("Error deleting student");
    });
    }
return(
    <div style={{textAlign:"center"}}>
        <h1>students Details</h1>
        <br /> <br/>
        <br></br>
        <input type="text" placeholder="Enter name" value={name} onChange={(e)=>{setName(e.target.value);
        }}/>
        <br /> <br />
        <input type="text" placeholder="Enter course" value={course} onChange={(e)=>{
            setCourse(e.target.value);
        }}/>
        <br /> <br />
        
        <table border="1" style={{margin:"auto"}}>
        <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Course</th>
            </tr>
                <tbody>
                    {student.map((item)=>(
                        <tr key={item.id}>
                         <td>{item.id}</td>
                         <td>{item.name}</td>
                         <td>{item.course}</td>
                         <td>
                            <button onClick={()=>editStudents(students)}>Edit</button>
                         </td>
                         <td>
                          <button onClick={()=>deleteStudents(students.id)}>Delete</button>

                         </td>
                        </tr>                   
))}
</tbody>
    </table>
    </div>
)
}
export default Students;
