export class Student {
    constructor(id, name, age, course) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.course = course;
    }

    getDetails() {
        const { id, name, age, course } = this;

        return `
            <div class="student">
                <h3>${name}</h3>
                <p>Student ID: ${id}</p>
                <p>Age: ${age}</p>
                <p>Course: ${course}</p>
            </div>
        `;
    }
}