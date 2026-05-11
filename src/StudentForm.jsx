import { useState } from "react"
import { postStudents } from "./StudentSlice"
import { useDispatch } from "react-redux"
import { useLocation, useNavigate } from "react-router-dom"
import { updateStudentAsync } from "./StudentSlice"
const StudentForm = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const studentToEdit = location.state;

    const [name, setName] = useState(studentToEdit?.name || null);
    const [age, setAge] = useState(studentToEdit?.age || null);
    const [grade, setGrade] = useState(studentToEdit?.grade || null);
    const [gender, setGender] = useState(studentToEdit?.gender || null);
    const [attendance, setAttendance] = useState(studentToEdit?.attendance || null);
    const [marks, setMarks] = useState(studentToEdit?.marks || null);

    const dispatch = useDispatch();

    const handleAdd = async (e) => {
        e.preventDefault();
        const studentData = { name, age: Number(age), grade, gender };

        if (studentToEdit) {
            console.log("marks",studentData.marks)
            {attendance !== undefined ? studentData.attendance = Number(attendance) : ""}
            
            {marks !== undefined ? studentData.marks = Number(marks) : ""}
             await dispatch(updateStudentAsync({ id: studentToEdit._id, ...studentData })).unwrap();
             navigate(`/studentDetails/${studentToEdit._id}`)
        } else {
            await dispatch(postStudents(studentData)).unwrap();
            navigate("/");
        }

        
    };

    return (
        <div className="container mt-2">
            <h2>{studentToEdit ? "Edit Student" : "Add Student"}</h2>
            <form className="form-control">
                <label>Name: </label><br/>
                <input className="form-control" type="text" required value={name} onChange={(e) => setName(e.target.value)} /><br/><br/>

                <label>Age: </label><br/>
                <input className="form-control" type="number" required value={age} onChange={(e) => setAge(e.target.value)} /><br/><br/>

                <label>Grade: </label><br/>
                <input className="form-control" type="text" required value={grade} onChange={(e) => setGrade(e.target.value)} /><br/><br/>

                <label>Gender: </label><br/>
                <input type="radio" name="gender" value="Male" required checked={gender === "Male"} onChange={(e) => setGender(e.target.value)} /> Male<br/>
                <input type="radio" name="gender" value="Female" required checked={gender === "Female"} onChange={(e) => setGender(e.target.value)} /> Female
                <br/><br/>

                {studentToEdit && (
                    <>
                        <label>Attendance: </label><br/>
                        <input className="form-control" type="number" required value={attendance} onChange={(e) => setAttendance(e.target.value)} /><br/><br/>

                        <label>Marks: </label><br/>
                        <input className="form-control" type="number" required value={marks} onChange={(e) => setMarks(e.target.value)} /><br/><br/>
                    </>
                )}

                <button onClick={handleAdd}>{studentToEdit ? "Update" : "Add"}</button>
            </form>
        </div>
    );
};
export default StudentForm;