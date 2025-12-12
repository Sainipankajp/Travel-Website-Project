import React from 'react'
import ScrollAnimation from './ScrollAnimation'

const Read6 = () => {
  return (
     <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/2443872/pexels-photo-2443872.jpeg')] bg-cover bg-center ">
        <div className='py-22 '>
         <div className='h-110 w-327 flex m-4 bg-white'>
            <div className=' p-3 w-1/2 '>
            <ScrollAnimation>
                <h1 className='font-bold text-2xl py-4'>Legends of Nainital </h1> 
                <p className='text-sm'>Nainital, surrounded by emerald hills and crowned by its shimmering lake, is a town steeped in charming legends and colonial tales. The British are said to have “accidentally stumbled upon” this stunning lake in the mid-19th century, immediately recognising its beauty and potential as a summer retreat. What they founded soon became one of India’s most beloved hill stations.</p><br />
                <p className='text-sm'>But Nainital’s story goes far deeper. Local lore says the lake is one of the Shakti Peeths, where the eye of Goddess Sati is believed to have fallen, giving the lake its name—Naini. This blend of mythology and history gives the town a mystical aura. Visitors often speak of a sense of calm that washes over them as they sit by the water’s edge, watching boats glide across the still surface.</p><br />
                <p className='text-sm'>The British-era buildings, old churches, and heritage hotels add a nostalgic charm, while the bustling Mall Road captures the lively spirit of the town. Surrounded by peaks like Naina, Ayarpatta, and Deopatha, Nainital is not only scenic but also wrapped in stories that span centuries. Every corner whispers a piece of its past—half legend, half history—making it one of India’s most fascinating Himalayan destinations.</p>
                </ScrollAnimation>
             <div>
                
           </div>
           </div>
          <div className='flex w-1/2 justify-center ml-10 bg-white'>
                      <ScrollAnimation>
                       <img
                       className='object-cover p-3 h-110 '
                        src="https://images.pexels.com/photos/2443872/pexels-photo-2443872.jpeg" alt="" />
                    </ScrollAnimation>
                     </div>
           
         </div>
    </div>
    </div>
  )
}

export default Read6
