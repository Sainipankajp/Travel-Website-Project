import React from 'react'
import ScrollAnimation from './ScrollAnimation'

const Read7 = () => {
  return (
    <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/913807/pexels-photo-913807.jpeg')] bg-cover bg-center ">
        <div className='py-22 '>
         <div className='h-110 w-327 m-4 flex bg-white '>
           <div className='flex w-1/2 bg-white'>
           <ScrollAnimation>
             <img
             className='object-cover p-3 '
              src="https://images.pexels.com/photos/913807/pexels-photo-913807.jpeg" alt="" />
              </ScrollAnimation>
           </div>
           <div className=' p-3 w-1/2 '>
       <ScrollAnimation>
                <h1 className='font-bold text-2xl py-4'>Monsoon in Mussoorie </h1> 
                </ScrollAnimation>
                <div className='text-sm'>
                    <ScrollAnimation>
                <p>Monsoon in Mussoorie transforms the Queen of the Hills into a misty wonderland. As you drive up the winding roads, clouds glide alongside your car windows, almost as if they are travelling with you. The mountains rise and disappear behind thick veils of fog, giving the landscape a magical, dreamlike feel.</p>
               <p>During this season, every hillside bursts into shades of deep green. Waterfalls that remain silent in summer suddenly come alive, cascading down mossy cliffs. The air is cool, scented with pine, and filled with the sound of raindrops tapping leaves and tin roofs. Strolling along Camel’s Back Road becomes a serene experience as mist curls around lamp posts and distant peaks fade into whiteness.</p><br />
             <p>The town itself slows down in monsoon—cafés become cosy hideaways, perfect for sipping hot chocolate while watching clouds drift past the windows. Though the rain can be unpredictable, its charm is undeniable. Mussoorie, during monsoon, feels intimate and poetic, offering a different side of the hill station that many travellers miss. It is the season when nature takes centre stage—raw, refreshing, and breathtakingly beautiful.</p><br />
           </ScrollAnimation>
           </div>
           </div>
         </div>
    </div>
    </div>
  )
}

export default Read7
