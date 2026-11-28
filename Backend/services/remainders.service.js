const { getAllReminders, getReminderByID, insertReminder, updateReminder, deleteReminder } = require("../models/remainder.model");
async function getAllRemind() {
    const data = await  getAllReminders();
    if(data) {
        return {
            error: false,
            data,
            message: "Reminders retrieved successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while retriving"
        }
    }
}

async function getRemindByID(id) {
    const data = await  getReminderByID(id);
    if(data) {
        return {
            error: false,
            data,
            message: "Reminder retrieved successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while retriving Reminder"
        }
    }
}

async function insertRemind(Reminder) {
    const data = await  insertReminder(Reminder);
    if(data) {
        return {
            error: false,
            data,
            message: "Reminder inserted successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while inserting Reminder"
        }
    }
}

async function updateRemind(id, Reminder) {
    const data = await  updateReminder(id,Reminder);
    if(data) {
        return {
            error: false,
            data,
            message: "Reminder updated successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while updating Reminder"
        }
    }
}   

async function deleteRemind(id) {
    const data = await  deleteReminder(id);
    if(data) {
        return {
            error: false,
            data,
            message: "Reminder deleted successfully"
        }
    }
    else{
        return {
            error: true,
            message : "some error occured while deleting Reminder"
        }
    }
}

module.exports = {
    getAllRemind,
    getRemindByID,
    insertRemind,
    updateRemind,
    deleteRemind
};