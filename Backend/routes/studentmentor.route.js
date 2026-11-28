const express = require('express');
const { getAllStudentMentor,getStudentMentorByID, insertStudentMentor, updateStudentMentor,deleteStudentMentor  } = require('../services/studentmentor.service');

const routeStudentMentor = express.Router();

routeStudentMentor.get('/', async (req, res) => {
    const data = await getAllStudentMentor();
    res.send(data);
}); 

routeStudentMentor.get('/:id',async (req, res) => {
    const data = await getStudentMentorByID(req.params.id);
    res.send(data);
}); 

routeStudentMentor.post('/',async (req, res) => {
    const data = await insertStudentMentor(req.body);
    res.send(data);
}); 

routeStudentMentor.put('/:id', async (req, res) => {
    const data = await updateStudentMentor(req.params.id, req.body);
    res.send(data);
}); 

routeStudentMentor.delete('/:id',async (req, res) => {
    const data = await deleteStudentMentor(req.params.id);
    res.send(data);
}); 

module.exports = routeStudentMentor;