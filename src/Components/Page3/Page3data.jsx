import React from 'react'
import ScrollAnimation from '../Read/ScrollAnimation'

const Page3data = () => {
    
  return (
    
   <div 
      className="w-full h-screen bg-cover bg-center  px-6"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/300857/pexels-photo-300857.jpeg')",
      }}
    >
        <div className='flex items-center justify-center gap-4 py-15'>
                 <span className='w-20 h-[3px]  bg-green-500 rounded-lg '>

                 </span>
                 <h2 className='text-5xl font-bold text-white'> Explore Uttarakhand</h2>
                 <span className='w-20 h-[3px] bg-green-500 rounded-lg'></span>
          </div>
        <div className='m-1 flex gap-10 '>
        <div className='h-93 w-70 bg-white  rounded-lg overflow-hidden'>
            <img 
            className=' h-50 w-m-screen object-cover rounded-t-lg transition-transform duration-500  hover:scale-110'
            src="https://images.pexels.com/photos/45853/grey-crowned-crane-bird-crane-animal-45853.jpeg" alt="" />
           <ScrollAnimation>
            <h1 className='font-bold text-center py-4 text-xl'>Wildlife</h1>
            <p className='text-center text-sm'>Conservation reserves, world <br />heritage sites and national parks <br />teeming with varied flora an fauna <br />-Uttarakhand has it all.</p>
         </ScrollAnimation>
       </div>
       <div className='h-93 w-70 bg-white rounded-lg overflow-hidden'>
            <img 
            className=' h-50 w-m-screen object-cover rounded-t-lg transition-transform duration-500  hover:scale-110'
            src="https://images.pexels.com/photos/868097/pexels-photo-868097.jpeg" alt="" />
           <ScrollAnimation>
            <h1 className='font-bold text-center py-4 text-xl'>Adventure</h1>
            <p className='text-center text-sm'>From camping, skiing and river rafting to stragazing, trekking and bunjee jumping -Uttarakhand is a heaven for thrill seekers.</p>
         </ScrollAnimation>
       </div>
       <div className='h-93 w-70 bg-white rounded-lg overflow-hidden'>
            <img 
            className=' h-50  w-m-screen object-cover rounded-t-lg transition-transform duration-500  hover:scale-110'
            src="https://images.pexels.com/photos/3771836/pexels-photo-3771836.jpeg" alt="" />
           <ScrollAnimation>
            <h1 className='font-bold text-center py-4 text-xl'>Wellness</h1>
            <p className='text-center text-sm ps-1'>Touted as the yoga capital of the world, Uttarakhand boasts a number of centres run by professionals and is known for spiritual wellness as well.</p>
          </ScrollAnimation>
       </div>
       <div className='h-93 w-70 bg-white rounded-lg overflow-hidden'>
            <img 
            className=' h-50 w-m-screen object-cover rounded-t-lg transition-transform duration-500  hover:scale-110'
            src="https://media.istockphoto.com/id/1494995667/photo/young-man-meditating-on-rocks-at-lakeshore-during-vacation.jpg?b=1&s=612x612&w=0&k=20&c=3Yq6tMja7EIImSVYNRR-d0wqWam5yCBftA-tkrTKNl8=" alt="" />
          <ScrollAnimation>
            <h1 className='font-bold text-center py-4 text-xl'>Spirituality</h1>
            <p className='text-center text-sm px-1'>Known as Devbhoomi or land of the Gods, the state holds a prominrnt position in the country's religious map.</p>
          </ScrollAnimation>
       </div>
       <div className='h-93 w-70 bg-white rounded-lg overflow-hidden'>
            <img 
            className=' h-50 w-m-screen object-cover rounded-t-lg transition-transform duration-500  hover:scale-110'
            src="https://images.pexels.com/photos/697244/pexels-photo-697244.jpeg" alt="" />
          <ScrollAnimation>
            <h1 className='font-bold text-center py-4 text-xl'>Leisure</h1>
            <p className='text-center text-sm px-1'>Uttarakhand is home to warm and friendly people whose cultures and traditions are likely to be experienced anywhere.</p>
          </ScrollAnimation>
       </div>
        </div>
    </div>
  )
}

export default Page3data
