const express = require('express');
const { getAllStudents,getStudentByID, insertStudent, updateStudent,deleteStudent, checkLogin  } = require('../services/student.service');
const {authMiddleware} = require("../middlewares/auth.middleware");

const routeStudent = express.Router();

routeStudent.use(authMiddleware);

routeStudent.get('/', async (req, res) => {
    const data = await getAllStudents();
    res.send(data);
}); 

routeStudent.get('/:id',async (req, res) => {
    const data = await getStudentByID(req.params.id);
    res.send(data);
}); 

//login
routeStudent.post('/login',async (req, res) => {
    const data = await checkLogin(req.body);
    res.send(data);
});

routeStudent.post('/',async (req, res) => {
    const data = await insertStudent(req.body);
    res.send(data);
}); 

routeStudent.put('/:id', async (req, res) => {
    const data = await updateStudent(req.params.id, req.body);
    res.send(data);
}); 

routeStudent.delete('/:id',async (req, res) => {
    const data = await deleteStudent(req.params.id);
    res.send(data);
}); 

module.exports = routeStudent;