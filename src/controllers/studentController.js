const Student = require("../models/Student");

// List all students
exports.getStudents = async (req, res) => {
  const students = await Student.find();
  res.json(students);
};

// Analytics: count, avg, min, max
exports.getAnalytics = async (req, res) => {
  const result = await Student.aggregate([
    {
      $group: {
        _id: null,
        count: { $sum: 1 },
        avgGrade: { $avg: "$grade" },
        minGrade: { $min: "$grade" },
        maxGrade: { $max: "$grade" }
      }
    }
  ]);

  res.json(result[0]);
};

// Limit function
exports.limitStudents = async (req, res) => {
  const num = parseInt(req.params.num);
  const students = await Student.find().limit(num);
  res.json(students);
};

// Skip function
exports.skipStudents = async (req, res) => {
  const num = parseInt(req.params.num);
  const students = await Student.find().skip(num);
  res.json(students);
};

// Threshold filter: above & below grade
exports.getByThreshold = async (req, res) => {
  const threshold = parseInt(req.params.value);

  const above = await Student.find({ grade: { $gt: threshold } });
  const below = await Student.find({ grade: { $lt: threshold } });

  res.json({ threshold, above, below });
};

// Generate 50 sample students
exports.generateSample = async (req, res) => {
  await Student.deleteMany({});

  const departments = ["CSE", "ECE", "MECH", "CIVIL", "EEE"];
  const sample = [];

  for (let i = 1; i <= 50; i++) {
    sample.push({
      name: `Student_${i}`,
      age: 18 + (i % 5),
      grade: Math.floor(Math.random() * 100) + 1,
      department: departments[i % departments.length]
    });
  }

  await Student.insertMany(sample);
  res.json({ message: "50 sample students generated successfully" });
};
