import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents, setFilter, setSortBy } from "./StudentSlice";

const ClassView = () => {
    const { students, filter, sortBy, status, error } = useSelector(state => state.students);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchStudents());
    }, []);

    const filteredStudents = students.filter(student => {
        if (filter === "All") return true;
        if (filter === "Boys") return student.gender === "Male";
        if (filter === "Girls") return student.gender === "Female";
        return true;
    });

    const sortedStudents = [...filteredStudents].sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "marks") return b.marks - a.marks;
        if (sortBy === "attendance") return b.attendance - a.attendance;
        return 0;
    });
    

    return (
        <div className="container">
            <h2 className="mb-4">Class View</h2>
            {status === "loading" && <p>Loading...</p>}
            {/* {error && <p>{error}</p>} */}

            <label>Filter: </label>
            <select value={filter} onChange={e => dispatch(setFilter(e.target.value))}>
                <option value="All">All</option>
                <option value="Boys">Boys</option>
                <option value="Girls">Girls</option>
            </select>

            <label> Sort By: </label>
            <select value={sortBy} onChange={e => dispatch(setSortBy(e.target.value))}>
                <option value="name">Name</option>
                <option value="marks">Marks</option>
                <option value="attendance">Attendance</option>
            </select>
            <br/><br/>

            {status !== "loading" && sortedStudents && sortedStudents.map((student, index) => (
                
                <div key={index}>
                    <p>{student.name} — Gender: {student.gender}, Marks: {student.marks !== undefined ? student.marks : "Unknown"}, Attendance: {student.attendance !== undefined ? student.attendance : "Unknown"}%</p>
                </div>
            ))}
        </div>
    );
};

export default ClassView;