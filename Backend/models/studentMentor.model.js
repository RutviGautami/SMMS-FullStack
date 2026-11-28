const db = require("../db/mysql");

async function getAllStuMen() {
    try {
      const [data,fields] = await db.query("SELECT * FROM studentmentor");
      return data;  
    }catch(err){
        return false;
    }   
}

async function getStuMenByID(id) {
    try {
      const [data,fields] = await db.query("SELECT * FROM studentmentor where studentMentorID = "+id);
      return data[0];  
    }catch(err){
        return false;
    }   
}

async function insertStuMen(formData) {
    try {
      const [data,fields] = await db.query(`INSERT INTO studentmentor (StudentMentorID, StudentID, StaffID, FromDate, ToDate, Description, created, modified) VALUES ('${formData.StudentMentorID}', '${formData.StudentID}', '${formData.StaffID}', '${formData.FromDate}', '${formData.ToDate}', '${formData.Description}', current_timestamp(), current_timestamp())`);
      return data;  
    }catch(err){
        return err;
    }   
}

async function updateStuMen(id,formData) {
    try {
      const [data,fields] = await db.query(`UPDATE studentmentor SET StudentMentorID = '${formData.StudentMentorID}', StudentID = '${formData.StudentID}', StaffID = '${formData.StaffID}', FromDate = '${formData.FromDate}', ToDate = '${formData.ToDate}', Description = '${formData.Description}', modified = current_timestamp() WHERE studentMentorID = ${id}`);
      return data;  
    }catch(err){
        return err;
    }   
}

async function deleteStuMen(id) {
    try {
      const [data,fields] = await db.query(`DELETE FROM studentmentor WHERE StudentMentorID = ${id}`);
      return data;  
    }catch(err){
        return err;
    }   
}

module.exports = {getAllStuMen, getStuMenByID, insertStuMen, updateStuMen, deleteStuMen}