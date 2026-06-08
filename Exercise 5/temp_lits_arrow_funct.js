// TODO: Create a multiline string using template literals

const aboutMe = `
Hi, I'm Saajidah.
I'm a LifeChoices Academy student learning Front-End Web Development.
My current focus:
  1. HTML & CSS
    2. JavaScript 
    3. Building real projects
`;

console.log("=== MULTILINE TEMPLATE LITERAL ===");
console.log(aboutMe);

// TODO: Create a function that uses template literals for HTML generation

function createProjectCard(title, description, techStack, githubLink) {

    // Template literals make HTML generation way cleaner than string concatenation

    return `
        <article class="project-card">
            <h3>${title}</h3>
            <p>${description}</p>
            <div class="tech-stack">
                <strong>Tech:</strong> ${techStack.join(', ')}
            </div>
            <a href="${githubLink}" class="btn" target="_blank">View on GitHub</a>
        </article>
    `;
}

console.log("\n=== HTML GENERATION WITH TEMPLATE LITERALS ===");
const myProject = createProjectCard(
    "JS Calculator", 
    "A calculator that handles errors gracefully using try-catch blocks.",
    ["HTML", "CSS", "JavaScript"],
    "https://github.com/yourname/calculator"
);
console.log(myProject);

// TODO: Convert regular functions to arrow functions
// Old way - regular function

function greetUser(name) {
    return "Hello, " + name + "!";
}

// New way - arrow function
const greetUserArrow = (name) => `Hello, ${name}!`;

// Old way - regular function with multiple lines
function calculateArea(width, height) {
    const area = width * height;
    return area;
}

// New way - arrow function with multiple lines
const calculateAreaArrow = (width, height) => {
    const area = width * height;
    return area;
};

// Super short arrow function - implicit return
const double = (num) => num * 2;

console.log("\n=== REGULAR VS ARROW FUNCTIONS ===");
console.log("Regular:", greetUser("Saajidah"));
console.log("Arrow:", greetUserArrow("Saajidah"));
console.log("Area regular:", calculateArea(8, 16));
console.log("Area arrow:", calculateAreaArrow(8, 16));
console.log("Double 8:", double(8));

// TODO: Use arrow functions with array methods

const students = [
    { name: "Mawaddah", score: 85, course: "JavaScript" },
    { name: "Natheerah", score: 92, course: "HTML" },
    { name: "Zahraa", score: 78, course: "JavaScript" },
    { name: "Saajidah", score: 65, course: "CSS" }
];

console.log("\n=== ARROW FUNCTIONS WITH ARRAY METHODS ===");

// 1. map() - transform each item

const studentNames = students.map(student => student.name);
console.log("All Names:", studentNames);

// 2. filter() - get items that match condition 

const jsStudents = students.filter(student => student.course === "JavaScript");
console.log("JS Students:", jsStudents);

// 3. find() - get first item that matches

const topStudent = students.find(student => student.score > 90);
console.log("Top Student:", topStudent);

// 4. reduce() - get single value from array

const totalScore = students.reduce((sum, student) => sum + student.score, 0);
const averageScore = totalScore / students.length;
console.log("Average Score:", averageScore.toFixed(1));

// 5. forEach() - do something with each item

console.log("Student Reports:");
students.forEach(student => {
    console.log(`${student.name}: ${student.score}% in ${student.course}`);
});
