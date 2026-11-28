const getStaff = () => {
  return fetch("http://localhost:5000/staffs", {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${localStorage.getItem("token")}`
    }
  })
  .then(res => res.json())
  .then(result => result.data); 
};

export default getStaff;