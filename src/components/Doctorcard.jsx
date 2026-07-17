import React from 'react'

function Doctorcard({name,specialization,gender,image}) {
  return (
    <div className='card'>
        <div><img width='100' src={image} alt="" />
        <h2>{name}</h2>
        <p>{specialization}</p>
        <p>{gender}</p>
        <button>View Details</button>
    </div>
    </div>
  )
}

export default Doctorcard