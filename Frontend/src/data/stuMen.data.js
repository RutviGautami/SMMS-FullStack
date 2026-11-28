const getAssigned = () => {
  return fetch("http://localhost:5000/studentMentors", {
    method: "GET"
})
  .then(res => res.json())
  .then(result => result.data); 
};

export default getAssigned;