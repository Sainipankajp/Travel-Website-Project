import React from 'react'
import ScrollAnimation from '../Read/ScrollAnimation'
import { Instagram,Youtube,Linkedin ,Facebook} from 'lucide-react';

const Page7data = () => {
  return (
    <div className=" bg-black h-screen">
        <div className=' flex py-10 flex-wrap '>
            
         <div className='w-1/3  '>
         <ScrollAnimation>
              <h1 className='m-6 font-bold  text-green-700'>Quick Links</h1>
              <p className='m-4 text-white hover:text-green-400'>Press Release</p>
              <p className='m-4 text-white hover:text-green-400'>Citizen Charter</p>
              <p className='m-4 text-white hover:text-green-400'>Policy and Guidelines</p>
              <p className='m-4 text-white hover:text-green-400'>SIHM New Tehri</p>
              <p className='m-4 text-white hover:text-green-400'>Important Link</p>
              <p className='m-4 text-white hover:text-green-400'>Contact Us</p>
              <h1 className='m-4 font-bold text-green-700'>Homestay</h1>
              <p className='m-4 text-white hover:text-green-400'>Homestay Booking</p>
              <p className='m-4 text-white hover:text-green-400'>Homestay Policies</p>
              <p className='m-4 text-white hover:text-green-400'>Homestay Registration</p>
          </ScrollAnimation>
         </div>
         <div className='w-1/3   '>
         <ScrollAnimation>
               <h1 className='m-6 font-bold text-green-700'>RTI</h1>
               <p className='m-4 text-white hover:text-green-400'>RTI Manual</p>
               <p className='m-4 text-white hover:text-green-400'>Right to Service</p>
              <p className='m-4 text-white hover:text-green-400'> Right to Information</p>
              <p className='m-4 text-white hover:text-green-400'>Market Research and Statistics</p>
              <h1 className='m-4 font-bold text-green-700'>Department of Tourism</h1>
              <p className='m-4 text-white hover:text-green-400'>ADB SICRTD Report</p>
              <p className='m-4 text-white hover:text-green-400'>Tenders/EOI</p>
              <p className='m-4 text-white hover:text-green-400'>Anual Transfer</p>
              <p className='m-4 text-white hover:text-green-400'>Vacancy</p>
              <p className='m-4 text-white hover:text-green-400'>Tourist Map</p>
          </ScrollAnimation>
         </div>
         <div className='w-1/3  '>
         <ScrollAnimation> 
               <h1 className='m-6 font-bold text-green-700'>Invest Trade</h1>
               <p className='m-4 text-white hover:text-green-400'>Invest In Uttarakhand Tourism</p>
               <p className='m-4 text-white hover:text-green-400'>Uttarakhand Tourism Entrepreneur Incentive Scheme</p>
               <p className='m-4 text-white hover:text-green-400'>Operational Guidelines-2024</p>
                <h1 className='m-4 font-bold text-green-700'>Skill Development & Training Program</h1>
                <p className='m-4 text-white hover:text-green-400'>Training Programs</p>
                <h1 className='m-4 font-bold text-green-700'>Adeventures</h1>
                <p className='m-4 text-white hover:text-green-400'>Trek of the Year 2025(Pithoragarh Chamoli Uttarkashi)</p>
           </ScrollAnimation>
         </div>
             <div className=' w-1/1 h-25 items-center flex justify-center gap-10 py-8 text-white'>
              
                   
                  
                     <a className='text-center hover:text-green-400' href="#"><Linkedin /></a>
                     <a className='text-center hover:text-green-400' href="#"><Youtube /></a>
                     <a className='text-center hover:text-green-400' href="#"><Instagram /></a>
                     <a className='text-center hover:text-green-400' href="#"><Facebook /></a>
                    <img 
                    className='object-cover h-10 w-10 rounded-lg'
                    src="data:image/png;base64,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" alt="" />
             </div>
             
        </div>

    </div>
  )
}

export default Page7data
