import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents, setTopStudent, updateSchoolStats } from "./StudentSlice";

const SchoolStats = () => {
    const {students, error, status, schoolStats, topStudent} = useSelector(state=> state.students);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchStudents());
    }, []);

    console.log("Students", students);

    useEffect(() => {
        if(students.length > 0) {
            const totalStudents = students.length;
            const studentsWithAttendance = students.filter(s => s.attendance != null);
            const studentsWithMarks = students.filter(s => s.marks != null);

            const avgAttendance = (studentsWithAttendance.reduce((acc, item) => acc + item.attendance, 0)/studentsWithAttendance.length).toFixed(2);
            const avgMarks = (studentsWithMarks.reduce((acc, item)=> acc + item.marks, 0)/studentsWithMarks.length).toFixed(2);
            const topStudent = studentsWithMarks.reduce((acc, item) => item.marks > acc.marks ? item : acc, studentsWithMarks[0])
            // console.log("Top", topStudent)
            dispatch(updateSchoolStats({
                totalStudents,
                averageAttendance: avgAttendance,
                averageMarks: avgMarks
            }));
            dispatch(setTopStudent(topStudent.name));
        }
    }, [students]);

    console.log("SchoolStats", students)
        console.log("top", topStudent)


    return <div className="container mt-3">

        <h2>School View</h2>
        <div className="mt-3">
        <p>Total Students: {schoolStats.totalStudents}</p>
        <p>Average Attendance: {schoolStats.averageAttendance}</p>
        <p>Average Marks: {schoolStats.averageMarks}</p>
        <p>Top Student: {topStudent}</p>
        </div>


    </div>
}

export default SchoolStats;