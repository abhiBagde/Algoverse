import React from 'react'
import { RoughRectangle } from './RoughBox'
const Navbar = () => {
    return (
        
    <div className=' rough-underline flex max-w-260 mx-auto items-center justify-between mt-8'>
         <p className='text-[1.8rem] pl-8 font-medium underline underline-offset-4 '>{'AlgoVerse</>'}</p>
          <div className='flex text-[1.12rem] items-center gap-9'> <p> Home</p>
            <p>Notes</p><p>Algorithms</p><p>data structures</p>    <p className='bg-black text-white px-3  py- rounded-lg'>sign in</p>
              
          </div>
            </div>
  )
}

export default Navbar
