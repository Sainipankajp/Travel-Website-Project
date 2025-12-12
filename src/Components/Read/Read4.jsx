import React from 'react'
import ScrollAnimation from './ScrollAnimation'

const Read4 = () => {
  return (
    <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/16907693/pexels-photo-16907693.jpeg')] bg-cover bg-center ">
        <div className='py-22 '>
         <div className='h-110 w-327 flex m-4 bg-white'>
            <div className=' p-3 w-1/2 '>
            <ScrollAnimation>
                <h1 className='font-bold text-2xl py-6'>A Day with the Tiger – Corbett Safari </h1> 
                <p className='text-sm'>A Day with the Tiger – Corbett Safari (200 Words)**
            Travel blogger Laxmi Sarath shares a mesmerizing encounter from her early-morning wildlife safari in Jim Corbett National Park, one of India’s oldest and most famous tiger reserves. At 4 AM, the forest is still wrapped in darkness, and the cold air carries the earthy scent of the jungle. As the jeep enters the reserve, the forest slowly awakens—birds begin calling, leaves rustle, and the first rays of sunlight touch the tall sal trees.</p> <br />
                <p className='text-sm'>Every turn in Corbett feels alive with mystery. Deer graze quietly, wild elephants move in herds, and monkeys watch from branches above. But the true excitement is in the search for the elusive Bengal tiger. Guides listen carefully to alarm calls and track fresh pugmarks in the soft mud.</p> <br />
                <p className='text-sm'>Then comes the moment of magic—an orange shape emerging from the bushes. A majestic tiger steps onto the trail, glancing calmly at the jeep before walking deeper into the forest. For a few breathtaking seconds, time seems to stand still. <br />
                  Laxmi describes the encounter as powerful, humbling, and unforgettable.</p>
            </ScrollAnimation>
             <div>
                
           </div>
           </div>
           <div className='flex w-1/2 bg-white'>
             <ScrollAnimation>
             <img
             className='object-cover p-3 '
              src="https://images.pexels.com/photos/16907693/pexels-photo-16907693.jpeg" alt="" />
          </ScrollAnimation>
           </div>
           
         </div>
    </div>
    </div>
  )
}

export default Read4
