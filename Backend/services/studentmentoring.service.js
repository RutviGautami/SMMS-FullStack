const { getAllsession, getsessionByID, insertsession, updatesession, deletesession } = require("../models/studentMentoring.model");

async function getAllSession() {
    const data = await  getAllsession();
    if(data) {
        return {
            error: false,
            data,
            message: "Session retrieved successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while retriving"
        }
    }
}

async function getSessionByID(id) {
    const data = await  getsessionByID(id);
    if(data) {
        return {
            error: false,
            data,
            message: "Session retrieved successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while retriving Session"
        }
    }
}

async function insertSession(Session) {
    const data = await  insertsession(Session);
    if(data) {
        return {
            error: false,
            data,
            message: "Session inserted successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while inserting Session"
        }
    }
}

async function updateSession(id, Session) {
    const data = await  updatesession(id,Session);
    if(data) {
        return {
            error: false,
            data,
            message: "Session updated successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while updating Session"
        }
    }
}   

async function deleteSession(id) {
    const data = await  deletesession(id);
    if(data) {
        return {
            error: false,
            data,
            message: "Session deleted successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while deleting Session"
        }
    }
}

module.exports = {
    getAllSession,
    getSessionByID,
    insertSession,
    updateSession,
    deleteSession
};