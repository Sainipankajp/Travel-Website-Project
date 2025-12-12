import React from 'react'
import ScrollAnimation from './ScrollAnimation'

const Read1 = () => {
  return (
     <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/6348018/pexels-photo-6348018.jpeg')] bg-cover bg-center ">
        <div className='py-22 m-4'>
         <div className='h-110 w-327 flex bg-white '>
           <div className='flex w-1/2 bg-white'>
           <ScrollAnimation>
             <img
             className='object-cover p-3 '
              src="https://images.pexels.com/photos/6348018/pexels-photo-6348018.jpeg" alt="" />
              </ScrollAnimation>
           </div>
           <div className=' p-3 w-1/2 '>
           <ScrollAnimation>
                <h1 className='font-bold text-2xl'>Best Adventures to Try in Uttarakhand </h1> <br />
                </ScrollAnimation>
                <div>
        <ScrollAnimation>
                <p>Uttarakhand is a paradise for adventure enthusiasts, offering thrilling outdoor experiences wrapped in the breathtaking beauty of the Himalayas. If there’s one state in India that combines excitement with raw natural charm, it is Uttarakhand. From rushing rivers to soaring peaks, this region truly has it all.</p> <br /> 
                <p>One of the most popular activities is river rafting in Rishikesh, where adrenaline seekers battle the rapids of the mighty Ganga. For those who prefer heights, paragliding in Mussoorie and Pithoragarh provides spectacular aerial views of the mountains and valleys. Trekking trails such as Valley of Flowers, Kedarkantha, and Har Ki Dun attract thousands of hikers each year, offering snow-filled paths and scenic meadows.</p><br />
                <p>If you crave speed, mountain biking in Auli and Chopta is an exhilarating experience, while winter lovers can enjoy skiing on the slopes of Auli, one of India’s best ski destinations. Wildlife lovers can head to Jim Corbett National Park, where jeep safaris offer a chance to spot tigers, elephants, and exotic birds.</p>
          </ScrollAnimation>  
           </div>
           </div>
         </div>
    </div>
    </div>
  )
}

export default Read1
