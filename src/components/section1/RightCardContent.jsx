import React from 'react'

const RightCardContent = (props) => {
  return (
   <div className='absolute top-0 left-0 h-full w-full p-6 justify-between flex flex-col'>
<h2  className='bg-white h-10 text-2xl font-bold w-10 rounded-full items-center flex justify-center'>{props.id+1}</h2>
<div>
<p className='text-lg mb-9 text-white'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Natus voluptate quod voluptas velit at ex.</p>

<div className='flex justify-between'>
<button style ={{backgroundColor:props.color}} className=' text-white font-semibold px-8 py-2 rounded-full'>{props.tag}</button>
<button className=' text-white font-semibold px-8 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
</div>

</div>
</div>
  )
}

export default RightCardContent