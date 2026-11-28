const db = require("../db/mysql");

async function getAllStu() {
    try {
      const [data,fields] = await db.query("SELECT * FROM student");
      return data;  
    }catch(err){
        return false;
    }   
}

async function getStuByID(id) {
    try {
      const [data,fields] = await db.query("SELECT * FROM student where StudentID = "+id);
      return data[0];  
    }catch(err){
        return false;
    }   
}

//login
async function getStuByEmailAddress(EmailAddress) {
    try {
      const [data,fields] = await db.query("SELECT * FROM student where EmailAddress = '"+EmailAddress+"'");
      return data[0];  
    }catch(err){
        return err;
    }   
}

async function insertStu(formData) {
    try {
      const [data,fields] = await db.query(`INSERT INTO student (StudentName, EnrollmentNo, Password, MobileNo, EmailAddress, Description, Created, Modified) VALUES ('${formData.StudentName}', '${formData.EnrollmentNo}', '${formData.Password}', '${formData.MobileNo}', '${formData.EmailAddress}', '${formData.Description}', current_timestamp(), current_timestamp())`);
      return data;  
    }catch(err){
        return err;
    }   
}

async function updateStu(id,formData) {
    try {
      const [data,fields] = await db.query(`UPDATE student SET StudentName = '${formData.StudentName}', EnrollmentNo = '${formData.EnrollmentNo}', Password = '${formData.Password}', MobileNo = '${formData.MobileNo}', EmailAddress = '${formData.EmailAddress}', Description = '${formData.Description}', Modified = current_timestamp() WHERE StudentID = ${id}`);
      return data;  
    }catch(err){
        return err;
    }   
}

async function deleteStu(id) {
    try {
      const [data,fields] = await db.query(`DELETE FROM student WHERE StudentID = ${id}`);
      return data;  
    }catch(err){
        return err;
    }   
}

module.exports = {getAllStu, getStuByID, insertStu, updateStu, deleteStu, getStuByEmailAddress}