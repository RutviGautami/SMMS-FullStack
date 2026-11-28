const db = require("../db/mysql");

async function getAllReminders() {
    try {
      const [data,fields] = await db.query("SELECT * FROM reminders");
      return data;  
    }catch(err){
        return false;
    }   
}

async function getReminderByID(id) {
    try {
      const [data,fields] = await db.query("SELECT * FROM reminders where ReminderID = "+id);
      return data[0];  
    }catch(err){
        return false;
    }   
}

async function insertReminder(formData) {
    try {
      const [data,fields] = await db.query(`INSERT INTO reminders (ReminderDate, Note) VALUES ('${formData.ReminderDate}', '${formData.Note}')`);
      return data;  
    }catch(err){
        return err;
    }   
}

async function updateReminder(id,formData) {
    try {
      const [data,fields] = await db.query(`UPDATE reminders SET ReminderDate = '${formData.ReminderDate}', Note = '${formData.Note}', Created = current_timestamp() WHERE ReminderID = ${id}`);
      return data;  
    }catch(err){
        return err;
    }   
}

async function deleteReminder(id) {
    try {
      const [data,fields] = await db.query(`DELETE FROM reminders WHERE ReminderID = ${id}`);
      return data;  
    }catch(err){
        return err;
    }   
}

module.exports = {getAllReminders, getReminderByID, insertReminder, updateReminder, deleteReminder}