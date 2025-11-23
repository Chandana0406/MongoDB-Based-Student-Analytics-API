const { connectDB } = require("../config/db");
const Student = require("../models/Student");

const departments = ["CSE", "ECE", "MECH", "CIVIL", "EEE"];

async function seedData() {
  await connectDB();
  await Student.deleteMany({});

  const data = [];

  for (let i = 1; i <= 50; i++) {
    data.push({
      name: `Student_${i}`,
      age: 18 + (i % 6),
      grade: Math.floor(Math.random() * 100) + 1,
      department: departments[i % departments.length]
    });
  }

  await Student.insertMany(data);
  console.log("50 Students inserted successfully");
  process.exit();
}

seedData();
