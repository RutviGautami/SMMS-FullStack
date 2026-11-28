const express = require('express');
const { getAllRemind,getRemindByID, insertRemind, updateRemind,deleteRemind  } = require('../services/remainders.service');

const routeRemind = express.Router();


routeRemind.get('/', async (req, res) => {
    const data = await getAllRemind(); 
    res.send(data);
}); 

routeRemind.get('/:id',async (req, res) => {
    const data = await getRemindByID(req.params.id);
    res.send(data);
}); 


routeRemind.post('/',async (req, res) => {
    const data = await insertRemind(req.body);
    res.send(data);
}); 

routeRemind.put('/:id', async (req, res) => {
    const data = await updateRemind(req.params.id, req.body);
    res.send(data);
}); 

routeRemind.delete('/:id',async (req, res) => {
    const data = await deleteRemind(req.params.id);
    res.send(data);
}); 

module.exports = routeRemind;