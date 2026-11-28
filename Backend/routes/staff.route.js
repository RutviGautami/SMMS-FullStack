const express = require('express');
const { getAllstaff,getstaffByID, insertstaff, updatestaff,deletestaff, checkLogin  } = require('../services/staff.service');
const {authMiddleware} = require("../middlewares/auth.middleware");

const routeStaff = express.Router();

routeStaff.use(authMiddleware);

routeStaff.get('/', async (req, res) => {
    const data = await getAllstaff(); 
    res.send(data);
}); 

routeStaff.get('/:id',async (req, res) => {
    const data = await getstaffByID(req.params.id);
    res.send(data);
}); 

//login
routeStaff.post('/login',async (req, res) => {
    const data = await checkLogin(req.body);
    res.send(data);
});


routeStaff.post('/',async (req, res) => {
    const data = await insertstaff(req.body);
    res.send(data);
}); 

routeStaff.put('/:id', async (req, res) => {
    const data = await updatestaff(req.params.id, req.body);
    res.send(data);
}); 

routeStaff.delete('/:id',async (req, res) => {
    const data = await deletestaff(req.params.id);
    res.send(data);
}); 

module.exports = routeStaff;