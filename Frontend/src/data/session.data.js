const getSessions = () => {
  return fetch("http://localhost:5000/studentMentorings", {
    method: "GET"
})
  .then(res => res.json())
  .then(result => result.data); 
};

export default getSessions;