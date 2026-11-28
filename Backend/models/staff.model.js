const db = require("../db/mysql");

async function getAllStaff() {
    try {
      const [data,fields] = await db.query("SELECT * FROM staff");
      return data;  
    }catch(err){
        return false;
    }   
}

async function getStaffByID(id) {
    try {
      const [data,fields] = await db.query("SELECT * FROM staff where StaffID = "+id);
      return data[0];  
    }catch(err){
        return false;
    }   
}

//login
async function getStaffByEmailAddress(EmailAddress) {
    try {
      const [data,fields] = await db.query("SELECT * FROM staff where EmailAddress = '"+EmailAddress+"'");
      return data[0];  
    }catch(err){
        return err;
    }   
}

async function insertStaff(formData) {
    try {
      const [data,fields] = await db.query(`INSERT INTO staff (StaffName, Password, MobileNo, EmailAddress, Description, Created, Modified) VALUES ('${formData.StaffName}', '${formData.Password}', '${formData.MobileNo}', '${formData.EmailAddress}', '${formData.Description}', current_timestamp(), current_timestamp())`);
      return data;  
    }catch(err){
        return err;
    }   
}

async function updateStaff(id,formData) {
    try {
      const [data,fields] = await db.query(`UPDATE Staff SET staffName = '${formData.StaffName}', Password = '${formData.Password}', MobileNo = '${formData.MobileNo}', EmailAddress = '${formData.EmailAddress}', Description = '${formData.Description}', Modified = current_timestamp() WHERE StaffID = ${id}`);
      return data;  
    }catch(err){
        return err;
    }   
}

async function deleteStaff(id) {
    try {
      const [data,fields] = await db.query(`DELETE FROM Staff WHERE StaffID = ${id}`);
      return data;  
    }catch(err){
        return err;
    }   
}

module.exports = {getAllStaff, getStaffByID, insertStaff, updateStaff, deleteStaff, getStaffByEmailAddress}