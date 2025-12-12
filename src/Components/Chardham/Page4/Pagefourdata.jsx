import React from 'react'
import ScrollAnimation from '../../Read/ScrollAnimation'

const Pagefourdata = () => {
  return (
   <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/2739013/pexels-photo-2739013.jpeg')] bg-cover bg-center ">
      <h1 className='text-black text-5xl font-bold flex justify-center py-4'>Dehradun To Badrinath</h1>
      <div className='flex h-120 w-327   m-4'>
            <div className='w-1/2 flex  '>
            

            </div>
            <div className='w-1/2  justify-center '>
            <ScrollAnimation>
                 <h1 className='m-4 font-bold text-2xl'>Location</h1>
                 <p className='m-4 text-white'>📍<span className='font-bold'> Route Map (Best & Safe Route): <br />

Dehradun → Rishikesh → Devprayag → Srinagar → Rudraprayag → Karnaprayag → Chamoli → Joshimath → Badrinath </span><br />

 <span className='font-bold'>Full Route Breakdown </span><br />

<span className='font-bold'>1. Dehradun → Rishikesh </span>(45–50 km) – 1.5 hrs <br />

<span className='font-bold '>2. Rishikesh → Devprayag </span>(70 km) – 2 hrs <br />

<span className='font-bold'>3. Devprayag → Srinagar</span> (35 km) – 1 hr <br />

<span className='font-bold'>4. Srinagar → Rudraprayag </span>(33 km) – 1 hr <br />

<span className='font-bold'>5. Rudraprayag → Karnaprayag</span> (35 km) – 1 hr <br />

<span className='font-bold'>6. Karnaprayag → Chamoli </span>(30 km) – 1 hr <br />

<span className='font-bold'>7. Chamoli → Joshimath</span> (50 km) – 1.5 hrs <br />

<span className='font-bold'>8. Joshimath → Badrinath</span> (45 km) – 1.5 hrs (mountain road; slow drive)</p>
            </ScrollAnimation>
            </div>
      </div>

    </div>
  )
}

export default Pagefourdata
