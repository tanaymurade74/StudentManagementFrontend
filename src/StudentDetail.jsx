import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { deleteStudent, fetchStudents } from "./StudentSlice";
import { Link } from "react-router-dom";
const StudentDetail = () => {
    const { id } = useParams();
    const { students } = useSelector(state => state.students);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchStudents());
    }, []);

    const desiredStudent = students.find(stud => stud._id === id);

    if (!desiredStudent) return <p>Loading...</p>;
    // console.log("check",desiredStudent.marks)

    return (
        <div className="container">
            <h2>Student Detail</h2>
            <p>Name: {desiredStudent.name}</p>
            <p>Age: {desiredStudent.age}</p>
            <p>Grade: {desiredStudent.grade}</p>
            <p>Gender: {desiredStudent.gender}</p>
            {( desiredStudent.attendance != "" && desiredStudent.attendance !== undefined)&& <p>Attendance: {desiredStudent.attendance}</p>}
            {( desiredStudent.marks != "" && desiredStudent.marks !== undefined)&& <p>Marks: {desiredStudent.marks}</p>}
      
      
            <Link className="btn btn-primary" to="/addStudent" state={desiredStudent}>Edit Details</Link>
            <button className="btn btn-danger ms-2" onClick={() => {
                dispatch(deleteStudent(desiredStudent._id));
                navigate("/");
            }}>Delete</button>
        </div>
    );
};

export default StudentDetail;
