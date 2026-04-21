
let students = ["Ali", "Ahmed", "Sara", "Ayesha", "Usman"];

function generateRollNumbers(studentList) {
    let rollNumbers = [];

    for (let i = 0; i < studentList.length; i++) {
        let rollNo = "STU" + (i + 1);
        rollNumbers.push({
            name: studentList[i],
            rollNumber: rollNo
        });
    }

    return rollNumbers;
}

function verifyStudent(rollList, nameToCheck) {
    for (let i = 0; i < rollList.length; i++) {
        if (rollList[i].name === nameToCheck) {
            console.log("✅ Student Found!");
            console.log("Name:", rollList[i].name);
            console.log("Roll Number:", rollList[i].rollNumber);
            return;
        }
    }

    console.log("❌ Student Not Found!");
}


let studentData = generateRollNumbers(students);


console.log("All Students:");
console.log(studentData);


verifyStudent(studentData, "Sara");   
verifyStudent(studentData, "Zain");   