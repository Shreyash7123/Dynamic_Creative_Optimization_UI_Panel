import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full  shrink-0 w-80 overflow-hidden relative rounded-3xl'>
        <img className="w-full h-full object-cover object-center"  src={props.img} alt="" />
    
<RightCardContent id={props.id}  color={props.color} tag={props.tag}/>



    </div>
  )
}

export default RightCard