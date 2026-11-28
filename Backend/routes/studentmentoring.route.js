const express = require('express');
const { getAllSession,getSessionByID, insertSession, updateSession,deleteSession  } = require('../services/studentmentoring.service');

const routeSession = express.Router();

routeSession.get('/', async (req, res) => {
    const data = await getAllSession();
    res.send(data);
}); 

routeSession.get('/:id',async (req, res) => {
    const data = await getSessionByID(req.params.id);
    res.send(data);
}); 

routeSession.post('/',async (req, res) => {
    const data = await insertSession(req.body);
    res.send(data);
}); 

routeSession.put('/:id', async (req, res) => {
    const data = await updateSession(req.params.id, req.body);
    res.send(data);
}); 

routeSession.delete('/:id',async (req, res) => {
    const data = await deleteSession(req.params.id);
    res.send(data);
}); 

module.exports = routeSession;