import React from "react";
import { useState } from "react";
const  Contact = () => {
  const [name,setName] =  useState("");
 
  const [email,setEmail] = useState("");
  const [message,setMessage] = useState("")
  const handleSubmit =()=>{
    alert(" form sent sucessfully")    
  }
  return (
    <section className="text-center mt-10">
      <h2 className="text-3xl font-semibold text-gray-800">Contact Us</h2>
      <p className="mt-4 text-gray-600">Have questions? Reach out to us anytime!</p>
      <form className="mt-6 max-w-md mx-auto shadow-lg p-5 flex text-start flex-col gap-4">
        <label htmlFor="">Full Name:</label>
        <input type="text" value={name}  placeholder="Full Name" onChange={(e)=>setName(e.target.value)}  className="border p-2 rounded-md"required/>
        <label htmlFor="">Email:</label>
        <input type="email" value={email} placeholder="Email"  onChange={(e)=>setEmail(e.target.value)}className="border p-2 rounded-md"required />
        <label htmlFor="">Message</label>
        <textarea placeholder="Message" value={message} onChange={(e)=>setMessage(e.target.value)} rows="4" className="border p-2 rounded-md" required></textarea>
        <button className="bg-green-700 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition" onClick={handleSubmit}>
          Submit
        </button>
        <p></p>
      </form>
    </section>
  );
}


export default Contact;