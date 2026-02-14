function App(){

  const [name, setName] = React.useState("");
  const [course, setCourse] = React.useState("");
  const [students, setStudents] = React.useState([]);

  function addStudent(){

    if(name === "" || course === ""){
      alert("Please enter all fields");
      return;
    }

    const newStudent = {
      name: name,
      course: course
    };

    setStudents([...students, newStudent]);
    setName("");
    setCourse("");
  }

  return(
    <div className="container">
      <h2>Student List</h2>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e)=>setCourse(e.target.value)}
      />

      <button onClick={addStudent}>Add Student</button>

      <ul>
        {
          students.map((s,index)=>(
            <li key={index}>
              {s.name} - {s.course}
            </li>
          ))
        }
      </ul>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
