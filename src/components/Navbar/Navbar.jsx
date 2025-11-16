import React from 'react'
import { MdFastfood } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { LuShoppingBag } from "react-icons/lu";
const Navbar = () => {
  return (
   
     <div className='w-full h-[50px]  shadow-md flex items-center justify-between px-[5px] '>

        {/* logo */}


        <div className='w-[60px] h-[50px] bg-white flex justify-center items-center rounded-md shadow-xl'>

        <MdFastfood className='w-[30px] h-[30px] text-green-500'/>

        </div>


        {/* search bar */}


        <form className='flex items-center gap-x-5 w-[70%] h-[50px] bg-white px-[8px] rounded-md shadow-md'>
         <FaSearch className='text-green-500 w-[20px] h-[20px]'/> 
         <input type="text" name="text" id="text"  placeholder="search items..." className='w-[100%] focus:outline-none text-[20px]'/>
        </form>


        {/* cart logo */}
        
        <div className='w-[60px] h-[50px] bg-white flex justify-center items-center rounded-md shadow-xl'>

            <span className='absolute top-0 right-3 text-green-500 font-bold text-[18px]'>0</span>

      <LuShoppingBag className='w-[30px] h-[30px] text-green-500 relative' />

        </div>

     </div>
  )
}

export default Navbar