const express = require('express');
const cors = require('cors');
const routeStudent = require('./routes/student.route');
const routeStaff = require('./routes/staff.route');
const routeStudentMentor = require('./routes/studentmentor.route');
const routeSession = require('./routes/studentmentoring.route');
const routeRemind = require('./routes/remainder.route');

const app = express();
app.use(cors({
  origin: "http://localhost:3000"
}));
app.use(express.json());

app.use("/students", routeStudent);
app.use("/staffs", routeStaff);
app.use("/studentMentors", routeStudentMentor);
app.use("/studentMentorings", routeSession);
app.use("/reminders", routeRemind);

app.listen(5000, () => {
    console.log('Server is running on port 5000');  
});