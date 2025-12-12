import React from 'react'
import ScrollAnimation from './ScrollAnimation'

const Read2 = () => {
  return (
   <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/31770953/pexels-photo-31770953.jpeg')] bg-cover bg-center ">
        <div className='py-22 '>
         <div className='h-110 w-327 flex m-4 bg-white'>
            <div className=' p-3 w-1/2 '>
            <ScrollAnimation>
                <h1 className='font-bold text-2xl py-4'>Kumbh Mela: Leap of Faith </h1> 
                <p className='text-sm '>The Kumbh Mela is not just a festival—it is a spiritual phenomenon and one of the largest human gatherings on the planet. Held once every 12 years at sacred riverbanks, the Kumbh Mela attracts millions who come to take a holy dip, seeking liberation, blessings, and divine energy. What makes attending this grand event a once-in-a-lifetime opportunity is the sheer scale and devotion that surrounds it.</p><br />
                <p className='text-sm'>Pilgrims, saints, sadhus, and travelers from around the world walk side-by-side, creating an atmosphere filled with faith, chants, colours, and timeless traditions. The most iconic moment is the Shahi Snan, when revered akharas lead ceremonial baths in the river. It is believed that taking a dip during this auspicious time washes away sins and frees the soul from the cycle of rebirth.</p><br />
                <p className='text-sm'>Beyond religious significance, the Kumbh Mela is a cultural treasure. Visitors witness vibrant processions, spiritual discourses, ancient rituals, and a way of life rarely seen elsewhere. It is an event where the past and present blend seamlessly, offering deep insight into India’s spiritual heart. Experiencing the Kumbh Mela even once becomes a memory of devotion and wonder that lasts a lifetime.</p>
            </ScrollAnimation>
             <div>
                
           </div>
           </div>
           <div className='flex w-1/2 bg-white'>
           <ScrollAnimation>
             <img
             className='object-cover p-3 '
              src="https://images.pexels.com/photos/31770953/pexels-photo-31770953.jpeg" alt="" />
              </ScrollAnimation>
           </div>
           
         </div>
    </div>
    </div>
  )
}

export default Read2
