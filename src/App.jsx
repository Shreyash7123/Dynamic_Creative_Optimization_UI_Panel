import React from 'react'
import Section1 from './components/section1/section1'




const App = () => {
const users =[
  {
    img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
    intro:'',
    color:'blue ',
    tag:'Satisfied'
  },
    {
    img:'https://images.unsplash.com/photo-1554325109-87755d48a3fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGJ1c2luZXNzd29tYW58ZW58MHx8MHx8fDA%3D',
    intro:'',
    color:' pink',
    tag:'Underserved'
  },
    {
    img:'https://images.unsplash.com/flagged/photo-1575227057258-50cb9bffb1af?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
    intro:'',
    color:'red ',
    tag:'Served'
  },
    {
    img:'https://images.unsplash.com/photo-1601342630314-8427c38bf5e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
    intro:'',
    color:'green',
    tag:'Underbanked'
  },
]




  return (
    <div>
<Section1 users={users}/>




    </div>
  )
}

export default App