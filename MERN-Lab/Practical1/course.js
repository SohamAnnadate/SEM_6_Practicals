export const courses = [
    "Information Technology",
    "Computer Engineering",
    "Artificial Intelligence",
    "Data Science"
];

// Arrow Function
export const getCourses = () => courses;

// Promise
export const fetchStudents = () => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const students = [
                {
                    id: 1,
                    name: "Soham",
                    age: 20,
                    course: "Information Technology"
                },
                {
                    id: 2,
                    name: "Rahul",
                    age: 21,
                    course: "Computer Engineering"
                },
                {
                    id: 3,
                    name: "Priya",
                    age: 20,
                    course: "Data Science"
                }
            ];

            resolve(students);

        }, 1000);

    });
};

// Async/Await
export const getStudentData = async () => {

    try {
        const students = await fetchStudents();
        return students;

    } catch (error) {
        console.log("Error:", error);
        return [];
    }
};