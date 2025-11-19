"use client"
import axios from "axios";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
const[frm,setfrm]=useState([])
function datainsert(e){
  const{name,value}=e.target
  setfrm({...frm,[name]:value})
}
function datasubmit(e){
  e.preventDefault();
  axios.post("https://cms.maitretech.com/rosemarykr/items/contactform1",frm)
  .then(alert("data insert succ!!"))
}

  return (
    <>
     <form onSubmit={datasubmit} className="bg-white shadow-lg p-8 rounded-lg w-full max-w-md space-y-5">

        <h2 className="text-2xl font-bold text-center text-gray-700 mb-4">
            Contact Form
        </h2>

      
        <div>
            <label className="block text-gray-600 font-medium mb-1">Full Name</label>
            <input 
                type="text" 
                name="fullname" 
                required
                onChange={datainsert}
                placeholder="Enter your full name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            />
        </div>

     
        <div>
            <label className="block text-gray-600 font-medium mb-1">Email</label>
            <input 
                type="email" 
                name="email" 
                onChange={datainsert}
                required
                placeholder="Enter your email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            />
        </div>

 
        <div>
            <label className="block text-gray-600 font-medium mb-1">Phone</label>
            <input 
                type="tel" 
                name="phone" 
                onChange={datainsert}
                required
                pattern="[0-9]{10}"
                placeholder="Enter 10-digit phone number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            />
        </div>

    
        <div>
            <label className="block text-gray-600 font-medium mb-1">Message</label>
            <textarea 
                name="message" 
                required
                onChange={datainsert}
                placeholder="Write your message..."
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            ></textarea>
        </div>

     
        <button 
            type="submit" 
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Send Message
        </button>

    </form>
    
    </>  );
}
