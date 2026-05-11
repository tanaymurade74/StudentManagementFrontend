import { Link } from "react-router-dom";

const StudentList = ({ students }) => {
  console.log("Students", students);

  return (
    <div className="container">
        <br/>
      <h2>Student List</h2>
    
      {students &&
        students.map((stud) => (
          <div>
            <ul>
              <li>
                <Link to = {`/studentDetails/${stud._id}`}>
                  {stud.name} (Age: {stud.age})
                </Link>
              </li>
            </ul>
          </div>
        ))}
    </div>
  );
};

export default StudentList;
