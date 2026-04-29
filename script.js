// student object
const student1 = {
  name: "Samuel",
  math: 80,
  english: 90,
  science: 85
};

const student2 = {
  name: "Grace",
  math: 95,
  english: 60,
  science: 93
};

const student3 = {
  name: "John",
  math: 40,
  english: 55,
  science: 35
};

// Array storage
const students = [student1, student2, student3];


// to check pass or fail
function checkPassOrFail(score) {
  if (score >= 50) {
    return "Pass";
  } else {
    return "Fail";
  }
}
console.log(checkPassOrFail(80)); // Pass
console.log(checkPassOrFail(30)); // Fail


// full student summaray
function printStudentSummary(student) {
  console.log("---- Student Summary ----");
  console.log("Name:", student.name);
  console.log("Math:", student.math);
  console.log("English:", student.english);
  console.log("Science:", student.science);

  let average = (student.math + student.english + student.science) / 3;
  console.log("Average:", average);
}
printStudentSummary(student1);
printStudentSummary(student2);
printStudentSummary(student3);

// to display all students name
function displayAllStudentNames(studentArray) {
  console.log("Student Names:");
  for (let student of studentArray) {
    console.log(student.name);
  }
}

displayAllStudentNames(students);

// to find the best student
function findBestStudent(studentArray) {
  let bestStudent = studentArray[0];
  let highestAverage = 0;

  for (let student of studentArray) {
    let average = (student.math + student.english + student.science) / 3;

    if (average > highestAverage) {
      highestAverage = average;
      bestStudent = student;
    }
  }

  console.log("Best Student is:", bestStudent.name);
}

findBestStudent(students);

// to check pass or fail
function passedAllSubjects(student) {
  if (
    student.math >= 50 &&
    student.english >= 50 &&
    student.science >= 50
  ) {
    return true;
  } else {
    return false;
  }
}

console.log(passedAllSubjects(student1)); // true/false

// to display student with lowest score
function findLowestStudent(studentArray) {
  let lowestStudent = studentArray[0];
  let lowestAverage = 100;

  for (let student of studentArray) {
    let average = (student.math + student.english + student.science) / 3;

    if (average < lowestAverage) {
      lowestAverage = average;
      lowestStudent = student;
    }
  }

  console.log("Lowest Student is:", lowestStudent.name);
}

findLowestStudent(students);