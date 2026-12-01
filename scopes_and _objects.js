// TODO: Create a global variable called globalCount
let globalCount = 7;

// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
    let LocalCount = 12; // This variable is only accessible within this function
    console.log("Local Count: " + LocalCount);
}

// TODO: Create a function that tries to modify both variables
function modifyCounts() {
    globalCount += 1;
    let LocalCount = 4; 
    console.log("Modified Local Count: " + LocalCount);
    console.log("Modified Global Count: " + globalCount);
}

demonstrateLocalScope();
modifyCounts(); 

// TODO: Create a Student constructor function
class Student {
    constructor(name, age, subject) {
        this.name = name;
        this.age = age;
        this.subject = subject;
    }
}

// TODO: Create several student instances
let student1 = new Student("Jamiee", 19, "Math");
let student2 = new Student("Alex", 22, "History");
let student3 = new Student("Taylor", 20, "Physics");

// TODO: Create an object literal with nested properties
let course = {
    name: "JavaScript Fundamentals",
    instructor: "John James",
    students: [student1, student2, student3]
};
console.log(course); 
console.log(student1.name); 
console.log(student2.name); 
console.log(student3.name); 
console.log(course.students[1].age); 
console.log(course.students[2].subject); 