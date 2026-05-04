import React from 'react'
import {Bookmark} from 'lucide-react';
const Card = (props) => {
  return (
    <div className=' card w-75 h-97 bg-amber-50 rounded-2xl pt-5 pl-4 px-6'>
        <div className='top flex  justify-between items-center'>
            <img className='w-15 h-15 rounded-full ' src={props.logo} alt="image not found" />
            <button className=' flex  justify-center items-center   gap-2 mb-10 mt-5 text-2xl border-2 rounded-2xl px-2  bg-amber-100'>save <Bookmark /></button>
        </div>
        <div className='center p-4'>
            <h3 className='text-2xl'>{props.company} <span className='text-sm'>5 day ago</span></h3>
            <h2 className='text-2xl  pt-4  overflow-hidden'>{props.job}</h2>
            <div className='flex gap-2 pt-2 '>
                <h1 className='border-2 px-2 bg-amber-50 rounded-xl'>{props.part1}</h1>
                <h1  className='border-2 px-2  bg-amber-50 rounded-xl'>{props.part2}</h1>
            </div>
        </div>
        <div className='bottom'>
            <div className=' flex  py-3 px-2  justify-around gap-1'> 
            <h1 className=' text-lg'>{props.pay}</h1>
            <button className='bg-black text-white px-2 rounded-2xl'> Apply now</button>
        
        
        </div>
        <div className='px-8 pb-4'>{props.loc}</div>
        </div>
    </div>
  )
}

export default Card