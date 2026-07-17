import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Section from './components/Section'
import Doctorcard from './components/Doctorcard'
import Addnewdoctor from './components/Addnewdoctor'
import './components/styles.css'
import Section2 from './components/Section2'
import Footer from './components/Footer'

function App() {
  // const [count,setCount] = useState(0);
  return (
    <>
    {/* <br />
    {count}
    <button onClick={()=>setCount(count+1)}>Increment</button>
    <button onClick={()=>setCount(count-1)}>Decrement</button> */}
    <Navbar/>
    <Section/>
    <div className='doctorcontainer'>
      <Doctorcard name='Rhys' specialization='Orthologist' gender='Male' image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOT9muN6lpGt5Wziz5YdxgHQqYHctnmScxokzzwTeX-g&s=10"/>
      <Doctorcard name='Bridget' specialization='Cardiologist' gender='Female' image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz_ok94lfKrBNM-xbuRGRKVjN2dBsu0lqT9M8nKgCBgg&s=10"/>
      <Doctorcard name='Alex' specialization='Neurologist' gender='Male' image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcv_HGQlaSL5BFc95iRJ08UePzHw0qWCTGjeYwwBS8EA&s=10"/>
      <Doctorcard name='Ava' specialization='Psychologist' gender='Female' image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCna_wtDwgB8t7_5g6MAJCLxufcRGg9GOlale_kLRLPw&s=10"/>
      <Doctorcard name='Christian' specialization='Oncologist' gender='Male' image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQRI74ADZxdRsYDb-j0OQUjw6M5jw9uk-wvYaRlEBLXw&s=10"/>
      <Doctorcard name='Stella' specialization='Endocrinologist' gender='Female' image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3cIZZmVbT_2ogZ0lb3-jNzQzE18cLA-0Fxn4tq9SThg&s=10"/>
    </div>
    <Addnewdoctor/>
    <Section2/>
    <Footer></Footer>
    </>
  )
}

export default App