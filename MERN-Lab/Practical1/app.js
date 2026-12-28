import { Student } from './student.js';

import {
    getStudentData,
    getCourses
} from './course.js';

const output = document.getElementById("output");

const loadBtn = document.getElementById("loadBtn");

// Arrow Function + Async/Await
loadBtn.addEventListener("click", async () => {

    output.innerHTML = "<h3>Loading Student Data...</h3>";

    try {

        const students = await getStudentData();

        // Destructuring
        const [firstStudent] = students;

        output.innerHTML = `
            <h2>Student Information</h2>
            <p>Total Students: ${students.length}</p>
            <p>First Student: ${firstStudent.name}</p>

            <h2>Available Courses</h2>
            <ul>
                ${getCourses().map(course =>
                    `<li>${course}</li>`
                ).join("")}
            </ul>
        `;

        // Arrow Function + Map
        students.forEach(student => {

            const newStudent = new Student(
                student.id,
                student.name,
                student.age,
                student.course
            );

            output.innerHTML += newStudent.getDetails();

        });

    } catch (error) {

        output.innerHTML = `<p>Error loading data: ${error.message}</p>`;

    }

});