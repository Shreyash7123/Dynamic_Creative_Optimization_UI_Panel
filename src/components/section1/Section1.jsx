import React from 'react'
import Navbar from './navbar'
import Page1Content from './Page1Content'

const Section1 = (props) => {
    console.log(props);
    
  return (
    <div className='h-screen w-full  bg-slate-100'>
    <Navbar/>  
    <Page1Content  users={props.users}/>
    </div>
  )
}

export default Section1