import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { useLoaderData } from 'react-router-dom';
function Github() {
// const [a,seta]=useState("avatar_url");

//      useEffect(()=>{
//             fetch("https://api.github.com/users/princex100")
//             .then((res)=>res.json())
//             .then((res)=>setData(res)
//             )
//         },[])
let a=useLoaderData();
  return (
    <div className=' text-center p-4 bg-blue-500 h-50  items-center justify-center text-4xl flex gap-4'>
        <img src={a.avatar_url} alt="" height={100} width={100}/>
      
        Github followers : {a.following}
    </div>
  )
}

export default Github;

 export async function  getgithub(){
   
   let a=await  fetch("https://api.github.com/users/princex100");
   let data=await a.json();
   return data;
      
     
   
   
}
