import React from 'react'
import ScrollAnimation from './ScrollAnimation'

const Read8 = () => {
  return (
    <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/7111535/pexels-photo-7111535.jpeg')] bg-cover bg-center ">
        <div className='py-22 '>
         <div className='h-110 w-327 flex m-4 bg-white'>
            <div className=' p-3 w-1/2 '>
            <ScrollAnimation>
                <h1 className='font-bold text-2xl py-6'>Where Bob Dylan Fell in Love </h1> 
               <p className='text-sm'>Hidden in the peaceful town of Almora lies the mystical Crank’s Ridge, a place that has attracted artists, poets, and seekers for decades. Nestled in the Kumaon Himalayas, the ridge became famous in the 1960s and ’70s when global icons like Bob Dylan, Allen Ginsberg, DH Lawrence, and even Uma Thurman’s family spent time there. Surrounded by pine forests and sweeping mountain views, the ridge offered a quiet refuge where creativity and spirituality blended naturally.</p><br />
               <p className='text-sm'>Bob Dylan is believed to have felt a deep connection with this serene landscape, spending days wandering the forest trails, writing, and soaking in the Himalayan silence. Crank's Ridge became known as a counterculture hub—a place where thinkers and dreamers gathered to meditate, discuss philosophies, and explore Eastern wisdom.</p><br />
               <p className='text-sm'>Today, the ridge still holds that same magnetic energy. Sunsets paint the sky gold, the air carries the scent of cedar, and the stillness inspires introspection. Visitors often say they feel a sense of timelessness here, as if the mountains are whispering old stories. It remains one of Uttarakhand’s most enchanting offbeat spots—where legends once walked and where the mountains continue to stir the soul.</p>
            </ScrollAnimation>
             <div>
                
           </div>
           </div>
           
           <div className='flex w-1/2 bg-white'>
            <ScrollAnimation>
             <img
             className='object-cover p-3 '
              src="https://images.pexels.com/photos/7111535/pexels-photo-7111535.jpeg" alt="" />
               </ScrollAnimation>
           </div>
          
         </div>
    </div>
    </div>
  )
}

export default Read8
