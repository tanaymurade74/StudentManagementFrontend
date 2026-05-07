

const StudentForm = () => {
    const [name, setName] = useState("")
    const [age, setAge] = useState()
    const [grade, setGrade] = useState("")
    const [gender, setGender] = useState("")
    const [attendance, setAttendance] = useState("")
    const [marks, setMarks] = useState()


    return <div>
        <form>
        <label>Name: </label>
        <input type = "text" required onChange = {(e) => setName(e.target.value)}/><br/><br/>

        <label>Age: </label>
        <input type = "number" required onChange = {(e) => setAge(Number(e.target.value))}/><br/><br/>

        <label>Grade: </label>
        <input type = "text" required onChange = {(e) => setGrade(e.target.value)}/><br/><br/>

        <label id = "gender" onChange = {(e) => setGender(e.target.value)}>Gender: </label>
        <input type = "radio" name = "gender" value = "Male"  required />Male
        <input type ="radio" name = "gender" value = "Female" required/> Female

        <label>Attendance: </label>
        <input type = "text" required onChange = {(e) => setAttendance(e.target.value)}/><br/><br/>

        <label>Marks: </label>
        <input type = "number" required onChange = {(e) => setMarks(e.target.value)}/><br/><br/>
        
        <button onClick = {() =>  handleAdd()}>Add</button>
        </form>


    </div>


    
} 