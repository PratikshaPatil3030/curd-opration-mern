import { use, useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import Swal from 'sweetalert2/dist/sweetalert2.js'

function App() {
   const[formData,setFormData]=useState({
    name:"",
    email:"",
    message:"",
    _id:""
   })
   const[enquiry,setEnquiry]=useState([]);

   const handleSubmit=(e)=>{
     e.preventDefault();

     if(formData._id){
            axios.put(`http://localhost:2000/api/update/${formData._id}`,formData).then((res)=>{
                toast.success("Enquiry Save successfully");
                 setFormData({
           name:"",
           email:"",
            message:"",
            _id:""
       })
       getAlldata();
            })
     }else{
           axios.post("http://localhost:2000/api/insert",formData).then((res)=>{
        toast.success("Enquiry Save successfully");
            console.log(res.data);
            setFormData({
           name:"",
           email:"",
            message:""
       })
       getAlldata();
       })

       
     }
       
      
   }

const getAlldata=()=>{
    axios.get('http://localhost:2000/api/view').then((res)=>{
        console.log(res.data);
         setEnquiry(res.data.data);
    })
}

   const handleChange = (e) => {
    let olddata={...formData};
    let name=e.target.name;
    let value=e.target.value;
    olddata[name]=value;
    setFormData(olddata);
};

useEffect(()=>{
  getAlldata()
},[])

  
const delfun=(id)=>{

    Swal.fire({
  title: "Do you want to delete this record?",
  showDenyButton: true,
  showCancelButton: true,
  confirmButtonText: "delete",
  denyButtonText: `Don't delete`
}).then((result) => {
  
  if (result.isConfirmed) {

    axios.delete(`http://localhost:2000/api/delete/${id}`)
    .then((res)=>{
       console.log(res);
       toast.success("Record Delete Successfully");
        getAlldata();
    })

    Swal.fire("Saved!", "", "success");
  } else if (result.isDenied) {
    Swal.fire("Changes are not saved", "", "info");
  }
});   
   
}


const editrow=(id)=>{
  axios.get(`http://localhost:2000/api/single/${id}`).then((res)=>{
      console.log(res.data);
      setFormData(res.data);
  })
}




  return (
    <>
    <ToastContainer/>
     <div className="container row mx-auto mt-5">
      {/* Left Side: Form */}
      <div className="col-lg-6 col-md-12 mb-4">
        <h3 className="mb-3">User Enquiry Form</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input type="text" id="name" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input type="email" id="email" name='email' className="form-control" value={formData.email} onChange={handleChange} required />
          </div>

         

          <div className="mb-3">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea id="message" name='message' className="form-control" value={formData.message} onChange={handleChange} required></textarea>
          </div>

          <button type="submit" className="btn btn-primary">{formData._id?"update":"save"}</button>
        </form>
      </div>

      {/* Right Side: Table */}
      <div className="col-lg-6 col-md-12">
        <h3 className="mb-3">Enquiry Data</h3>
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Delete</th>
              <th>update</th>
            </tr>
          </thead>
          
               <tbody>
  {Array.isArray(enquiry) && enquiry.length > 0 ? (
    enquiry.map((v, i) => (
      <tr key={i}>
        <td>{v.name}</td>
        <td>{v.email}</td>
        <td>{v.message}</td>
        <td>
          <button onClick={()=>delfun(v._id)}>delete</button>
        </td>
        <td>
          <button onClick={()=>editrow(v._id)}>update</button>
        </td>
      </tr>
    ))
  ) : (
    <tr><td colSpan="3">No data available</td></tr>
  )}
</tbody>
        </table>
      </div>
    </div>
    </>
  )
}

export default App
