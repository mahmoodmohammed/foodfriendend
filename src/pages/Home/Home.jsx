import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Categories from '../../Category'

const Home = () => {
  return (
    <div className='bg-slate-200 w-full min-h-screen'>
   <Navbar/>

        <div className='flex flex-wrap justify-center items-center gap-5 w-[100%]  py-5 '>
               {
               Categories.map((category,index)=>{

                              return(
                                 <div className='w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 justify-start text-[20px] font-semibold text-gray-600 rounded-lg shadow-md hover:bg-green-200 cursor-pointer transition-all duration-200' key={index}>
                                    {category.image}
                                    {category.name}
                                  
                                    </div>
                              )
               })
                 

            }
        </div>
    </div>

  )
}

export default Home