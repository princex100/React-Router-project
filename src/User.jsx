import React from 'react'
import { useParams } from 'react-router-dom'
 
function User() {
    let {id}=useParams();
  return (
    <div className=' text-center p-4 bg-blue-500 h-50 flex items-center justify-center text-4xl'>
       product : {id}
    </div>
  )
}

export default User
