const getstudents = () => {
  return fetch("http://localhost:5000/students", {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${localStorage.getItem("token")}`
    }
  })
  .then(res => res.json())
  .then(result => result.data); 
};

export default getstudents;