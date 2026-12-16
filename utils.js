
const students = [
    { name: "Hana", score: 90, track: "Frontend" },
    { name: "Dawit", score: 72, track: "Backend" },
    { name: "Sara", score: 85, track: "Frontend" },
    { name: "Samuel", score: 58, track: "Backend" }
];

const calculateGrade = (score) => {
    if (score >= 90) {
        return "A";
    }
    else if (score >= 80) {
        return "B";
    }
    else if (score >= 70) {
        return "C";
    }
    else {
        return "F";
    }
};

console.log(calculateGrade(85));


const filterStudents = (students, minScore) => {
    return students.filter(s => s.score >= minScore);
};

console.log(filterStudents(students, 80));


const averageScore = (students) => {

    // Step 1: Check if the array is empty

if (students.length === 0) {
    return 0;
}
    // Step 2: Extract the scores using map()

const scores = students.map(s => s.score);
    // Step 3: Calculate the total using reduce()

const total = scores.reduce((sum, n) => sum + n, 0);
    // Step 4: Calculate the average

const average = total / students.length;
    // Step 5: Round to two decimal places
return Number(average.toFixed(2));
};
console.log(averageScore(students));

console.log(averageScore([]));

const searchByName = (students, query) => {
    return students.filter(s =>
        s.name.toLowerCase().includes(query.toLowerCase())
    );
};

// Test the searchByName function
console.log(searchByName(students, "sam"));
console.log(searchByName(students, "HAN"));
console.log(searchByName(students, "ar"));

// Function 5: Get student summary
const getSummary = (students) => {
    if (students.length === 0) {
        return {
            total: 0,
            average: 0,
            highest: 0,
            lowest: 0
        };
    }

    const scores = students.map(s => s.score);

    return {
        total: students.length,
        average: averageScore(students),
        highest: Math.max(...scores),
        lowest: Math.min(...scores)
    };
};

// Test getSummary
console.log(getSummary(students));
console.log(getSummary([]));