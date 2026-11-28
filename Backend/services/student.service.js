const { getAllStu, getStuByID, insertStu, updateStu, deleteStu, getStuByEmailAddress } = require("../models/student.model");
const jwt = require("jsonwebtoken");

async function getAllStudents() {
    const data = await  getAllStu();
    if(data) {
        return {
            error: false,
            data,
            message: "Students retrieved successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while retriving"
        }
    }
}

async function getStudentByID(id) {
    const data = await  getStuByID(id);
    if(data) {
        return {
            error: false,
            data,
            message: "Student retrieved successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while retriving Student"
        }
    }
}

//login
async function checkLogin(formData) {
    const data = await  getStuByEmailAddress(formData.EmailAddress);
    if(data) {
        if(data.Password === formData.Password){
            var token = jwt.sign(data,"shhh")
            return {
                error: false,
                data: token,
                id: data.StudentID,
                message: "Student retrieved successfully"
            }
        }

        else{
            return {
                error: true,
                message : "UserName/Password does not match"
            }
        }
    }

    else{
        return {
            error: true,
            message : "UserName/Password does not match"
        }
    }
}

async function insertStudent(student) {
    const data = await  insertStu(student);
    if(data) {
        return {
            error: false,
            data,
            message: "Student inserted successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while inserting Student"
        }
    }
}

async function updateStudent(id, student) {
    const data = await  updateStu(id,student);
    if(data) {
        return {
            error: false,
            data,
            message: "Student updated successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while updating Student"
        }
    }
}   

async function deleteStudent(id) {
    const data = await  deleteStu(id);
    if(data) {
        return {
            error: false,
            data,
            message: "Student deleted successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while deleting Student"
        }
    }
}

module.exports = {
    getAllStudents,
    getStudentByID,
    insertStudent,
    updateStudent,
    deleteStudent,
    checkLogin
};