import React, { useState } from 'react'
import Home from './Home'

function Addnewdoctor() {
  const [name,setName] = useState('')
  const [age,setAge] = useState(1)
  const [gender,setGender] = useState('')
  const [specialization,setSpecialization] = useState('')
  const [salary,setSalary] = useState(0)

  const [newdoctor,setNewdoctor]=useState(null)
  function handleform(e){
    e.preventDefault()
    let form_details={id:Date.now(),name,age,gender,specialization,salary}
    setNewdoctor(form_details)
    console.log(form_details)
    // console.log('Form is Submitted')
  }

  return (
    <div className='addnewdoctor'>
        <h1>Add New Doctor</h1>
        <form className='form-container' onSubmit={handleform}>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter Doctor Name'/><br />
            <input type="number" value={age} onChange={(e)=>setAge(e.target.value)} placeholder='Enter Age'/><br />
            <select name="gender" value={gender} onChange={(e)=>setGender(e.target.value)}>
            <option name="gender" value="Select Gender">Select Gender</option>
            <option name="gender" value="Male">Male</option>
            <option name="gender" value="Female">Female</option>
            <option name="gender" value="Others">Others</option></select><br />
            <input type="text" value={specialization} onChange={(e)=>setSpecialization(e.target.value)} placeholder='Enter Specialization'/><br />
            <input type="number" value={salary} onChange={(e)=>setSalary(e.target.value)} placeholder='Enter Salary'/><br />
            <button type="submit">Add Doctor</button>
        </form>
        <Home newdoctor={newdoctor}/>
    </div>
  )
}

export default Addnewdoctor