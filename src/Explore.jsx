import React from 'react'
import ScrollAnimation from './Components/Read/ScrollAnimation';

const InfoCard = ({ image }) => {
  return (
    <div className="h-50 w-50 inline-block bg-white m-2 rounded-lg">
      <ScrollAnimation>
      <img
        className="object-cover w-50 h-50 p-4 transition-transform duration-300 hover:scale-110"
        src={image}
        alt=''
      />
     </ScrollAnimation>
    </div>
  );
};
const Explore = () => {

  return (
     <div className="w-full   h-screen bg-[url('https://images.pexels.com/photos/70361/california-parachutists-skydivers-flares-70361.jpeg')] bg-cover bg-center ">
       <div className='flex items-center justify-center gap-4 py-8 pt-15'>
                 <span className='w-20 h-[3px]  bg-green-500 rounded-lg'>

                 </span>
                 <h2 className='text-4xl py-2 font-bold text-white'> Adventure & Activities</h2>
                 <span className='w-20 h-[3px] bg-green-500 rounded-lg'></span>
          </div>
      <div className="m-2   ">
    
        {/* CARD 1 */}
        <InfoCard
          image="https://images.pexels.com/photos/2517748/pexels-photo-2517748.jpeg"
        />
        <InfoCard
          image="https://images.pexels.com/photos/3193846/pexels-photo-3193846.jpeg"
        />
        <InfoCard
          image="https://images.pexels.com/photos/1732280/pexels-photo-1732280.jpeg"
        />
        <InfoCard
          image="https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg"
        />
        <InfoCard
          image="https://images.pexels.com/photos/2162689/pexels-photo-2162689.jpeg"
        />
        <InfoCard
          image="https://images.pexels.com/photos/26811613/pexels-photo-26811613.jpeg"
        />
        <InfoCard
          image="https://images.pexels.com/photos/33872464/pexels-photo-33872464.jpeg"
        />
        <InfoCard
          image="https://images.pexels.com/photos/1543756/pexels-photo-1543756.jpeg"
        />
        <InfoCard
          image="https://images.pexels.com/photos/868097/pexels-photo-868097.jpeg"
        />
        <InfoCard
          image="https://images.pexels.com/photos/3771836/pexels-photo-3771836.jpeg"
        />
        <InfoCard
          image="https://images.pexels.com/photos/1107717/pexels-photo-1107717.jpeg"
        />
        <InfoCard
          image="https://images.pexels.com/photos/2174656/pexels-photo-2174656.jpeg"
        />
     
    </div>
    </div>
  )
}

export default Explore;
