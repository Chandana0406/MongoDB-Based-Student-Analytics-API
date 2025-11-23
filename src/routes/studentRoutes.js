const express = require("express");
const router = express.Router();
const controller = require("../controllers/studentController");

router.get("/", controller.getStudents);
router.get("/analytics", controller.getAnalytics);
router.get("/limit/:num", controller.limitStudents);
router.get("/skip/:num", controller.skipStudents);
router.get("/threshold/:value", controller.getByThreshold);
router.post("/seed", controller.generateSample);

module.exports = router;
