import React from 'react'
import ScrollAnimation from './ScrollAnimation'

const Read5 = () => {
  return (
    <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/4014729/pexels-photo-4014729.jpeg')] bg-cover bg-center ">
        <div className='py-22 '>
         <div className='h-110 w-327 m-4 flex bg-white '>
           <div className='flex w-1/2 bg-white'>
           <ScrollAnimation>
             <img
             className='object-cover p-3 '
              src="https://images.pexels.com/photos/4014729/pexels-photo-4014729.jpeg" alt="" />
              </ScrollAnimation>
           </div>
           <div className=' p-3 w-1/2 '>
           <ScrollAnimation>
                <h1 className='font-bold text-2xl py-2'>Offbeat Experiences Near… </h1> 
            </ScrollAnimation>
                <div className='text-sm'>
                   <ScrollAnimation>
                <p>For travellers seeking something beyond the usual tourist circuit, Uttarakhand offers a wealth of offbeat experiences that combine serenity, nature, and soft adventure. One such experience is an 8-kilometre hike through a stunning reserve forest, where the trail winds through ancient trees, moss-covered rocks, and the calls of Himalayan birds. The hike is moderately easy, making it perfect for anyone who wishes to feel close to the mountains without taking on a challenging trek.</p><br />
                <p>As you walk deeper into the forest, the sunlight filters through the thick canopy, creating a magical play of light and shadow. Small streams cross your path, and the crisp mountain air fills your lungs with freshness. The reserve is home to diverse flora—oak, deodar, and rhododendron trees stand tall around you, forming a natural cathedral of green. Occasionally, you may spot barking deer, langurs, or fluttering butterflies dancing over wildflowers.</p><br />
                <p>Reaching the viewpoint is the highlight of the trail. From here, the majestic Himalayan peaks open up before you, offering panoramic views that remain etched in memory. This offbeat hike is not just a walk—it is a quiet escape into nature’s untouched world, perfect for anyone seeking peace, adventure, and beauty.</p>
         </ScrollAnimation>
           </div>
           </div>
         </div>
    </div>
    </div>
  )
}

export default Read5
