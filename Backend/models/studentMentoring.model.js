const db = require("../db/mysql");

async function getAllsession() {
    try {
      const [data,fields] = await db.query("SELECT * FROM studentmentoring");
      return data;  
    }catch(err){
        return false;
    }   
}

async function getsessionByID(id) {
    try {
      const [data,fields] = await db.query("SELECT * FROM studentmentoring where studentMentoringID = "+id);
      return data[0];  
    }catch(err){
        return false;
    }   
}

async function insertsession(formData) {
    try {
      const [data,fields] = await db.query(`INSERT INTO studentmentoring (studentMentoringID, StudentMentorID, DateOfMentoring, ScheduledMeetingDate, NextMentoringDate, IssuesDiscussed, MentoringMeetingAgenda, AttendanceStatus, AbsentRemarks, IsParentPresent,StudentsOpinion, ParentsOpinion, StaffOpinion, StressLevel, LearnerType, MentoringDocument, Description, created, modified) VALUES ('${formData.studentMentoringID}', '${formData.StudentMentorID}', '${formData.DateOfMentoring}', '${formData.ScheduledMeetingDate}', '${formData.NextMentoringDate}', '${formData.IssuesDiscussed}', '${formData.MentoringMeetingAgenda}', '${formData.AttendanceStatus}', '${formData.AbsentRemarks}', '${formData.IsParentPresent}','${formData.StudentsOpinion}', '${formData.ParentsOpinion}', '${formData.StaffOpinion}', '${formData.StressLevel}', '${formData.LearnerType}', '${formData.MentoringDocument}', '${formData.Description}', current_timestamp(), current_timestamp())`);
      return data;  
    }catch(err){
        return err;
    }   
}

async function updatesession(id,formData) {
    try {
      const [data,fields] = await db.query(`UPDATE studentmentoring SET studentMentoringID = '${formData.studentMentoringID}', StudentMentorID = '${formData.StudentMentorID}', DateOfMentoring = '${formData.DateOfMentoring}', ScheduledMeetingDate = '${formData.ScheduledMeetingDate}', NextMentoringDate = '${formData.NextMentoringDate}', IssuesDiscussed = '${formData.IssuesDiscussed}', MentoringMeetingAgenda = '${formData.MentoringMeetingAgenda}', AttendanceStatus = '${formData.AttendanceStatus}', AbsentRemarks = '${formData.AbsentRemarks}', IsParentPresent = '${formData.IsParentPresent}', StaffOpinion = '${formData.StaffOpinion}', StressLevel = '${formData.StressLevel}', LearnerType = '${formData.LearnerType}', MentoringDocument = '${formData.MentoringDocument}', Description = '${formData.Description}', modified = current_timestamp() WHERE studentmentoringID = ${id}`);
      return data;  
    }catch(err){
        return err;
    }   
}

async function deletesession(id) {
    try {
      const [data,fields] = await db.query(`DELETE FROM studentmentoring WHERE studentMentoringID = ${id}`);
      return data;  
    }catch(err){
        return err;
    }   
}

module.exports = {getAllsession, getsessionByID, insertsession, updatesession, deletesession}