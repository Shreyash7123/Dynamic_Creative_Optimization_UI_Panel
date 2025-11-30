import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div className=' flex  flex-nowrap rounded-3xl overflow-x-auto gap-5 h-full w-2/3 p-6' > 
  {props.users.map (function(elem,idx){
    return         <RightCard key={idx} id={idx} color={elem.color} img={elem.img } tag={elem.tag}/>   
  })}
  
    </div>
  )
}

export default RightContent