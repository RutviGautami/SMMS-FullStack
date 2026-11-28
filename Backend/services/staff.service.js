const { getAllStaff,getStaffByID,insertStaff,updateStaff,deleteStaff,getStaffByEmailAddress} = require("../models/staff.model");
const jwt = require("jsonwebtoken");

async function getAllstaff() {
    const data = await  getAllStaff();
    if(data) {
        return {
            error: false,
            data,
            message: "Staffs retrieved successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while retriving"
        }
    }
}

async function getstaffByID(id) {
    const data = await  getStaffByID(id);
    if(data) {
        return {
            error: false,
            data,
            message: "Staff retrieved successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while retriving Staff"
        }
    }
}

//login
async function checkLogin(formData) {
    const data = await  getStaffByEmailAddress(formData.EmailAddress);
    if(data) {
        if(data.Password === formData.Password){
            var token = jwt.sign(data,"shhh")
            return {
                error: false,
                data: token,
                id: data.StaffID,
                message: "Staff retrieved successfully"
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

async function insertstaff(Staff) {
    const data = await  insertStaff(Staff);
    if(data) {
        return {
            error: false,
            data,
            message: "Staff inserted successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while inserting Staff"
        }
    }
}

async function updatestaff(id, Staff) {
    const data = await  updateStaff(id,Staff);
    if(data) {
        return {
            error: false,
            data,
            message: "Staff updated successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while updating Staff"
        }
    }
}   

async function deletestaff(id) {
    const data = await  deleteStaff(id);
    if(data) {
        return {
            error: false,
            data,
            message: "Staff deleted successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while deleting Staff"
        }
    }
}

module.exports = {
    getAllstaff,
    getstaffByID,
    insertstaff,
    updatestaff,
    deletestaff,
    checkLogin
};