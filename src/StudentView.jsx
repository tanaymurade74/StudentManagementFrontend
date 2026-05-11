import { useDispatch, useSelector } from "react-redux";
import { fetchStudents } from "./StudentSlice";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import StudentList from "./StudentList";

const StudentView = () => {
  const dispatch = useDispatch();
  const { students, error, status } = useSelector((state) => state.students);

  console.log("Students", students);
  console.log("Status", status);
  useEffect(() => {
    dispatch(fetchStudents());
  }, []);

  return (
    <div className="container">
      {status === "loading" && <p>loading...</p>}
      {/* {error && <p>{error}</p>} */}
      {students && (
        <div>
          <h1>Student View</h1>
          <Link  className="btn btn-primary" to = "/addStudent">Add Student</Link>
          <StudentList students={students} />
        </div>
      )}
    </div>
  );
};
export default StudentView;
