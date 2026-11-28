const { getAllStuMen, getStuMenByID, insertStuMen, updateStuMen, deleteStuMen } = require("../models/studentMentor.model");

async function getAllStudentMentor() {
    const data = await  getAllStuMen();
    if(data) {
        return {
            error: false,
            data,
            message: "StudentMentor retrieved successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while retriving"
        }
    }
}

async function getStudentMentorByID(id) {
    const data = await  getStuMenByID(id);
    if(data) {
        return {
            error: false,
            data,
            message: "StudentMentor retrieved successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while retriving StudentMentor"
        }
    }
}

async function insertStudentMentor(StudentMentor) {
    const data = await  insertStuMen(StudentMentor);
    if(data) {
        return {
            error: false,
            data,
            message: "StudentMentor inserted successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while inserting StudentMentor"
        }
    }
}

async function updateStudentMentor(id, StudentMentor) {
    const data = await  updateStuMen(id,StudentMentor);
    if(data) {
        return {
            error: false,
            data,
            message: "StudentMentor updated successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while updating StudentMentor"
        }
    }
}   

async function deleteStudentMentor(id) {
    const data = await  deleteStuMen(id);
    if(data) {
        return {
            error: false,
            data,
            message: "StudentMentor deleted successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while deleting StudentMentor"
        }
    }
}

module.exports = {
    getAllStudentMentor,
    getStudentMentorByID,
    insertStudentMentor,
    updateStudentMentor,
    deleteStudentMentor
};