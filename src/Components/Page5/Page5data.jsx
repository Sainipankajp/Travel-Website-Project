import React from 'react'
import ScrollAnimation from '../Read/ScrollAnimation';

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
const Page5data = () => {

  return (
     <div className="w-full   h-screen bg-[url('https://images.pexels.com/photos/300857/pexels-photo-300857.jpeg')] bg-cover bg-center ">
       <div className='flex items-center justify-center gap-4 py-6'>
                 <span className='w-20 h-[3px]  bg-green-500 rounded-lg '>

                 </span>
                 <h2 className='text-4xl font-bold text-white'> Find Us On Social Media</h2>
                 <span className='w-20 h-[3px] bg-green-500 rounded-lg'></span>
          </div>
      <div className="m-2   ">

        {/* CARD 1 */}
        <InfoCard
          image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bW91bnRhaW58ZW58MHx8MHx8fDA%3D"
        />
        <InfoCard
          image="https://images.unsplash.com/photo-1544952019-734321a2a151?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHZhbGxleSUyMG9mJTIwZmxvd2Vyc3xlbnwwfHwwfHx8MA%3D%3D"
        />
        <InfoCard
          image="https://plus.unsplash.com/premium_photo-1664302954356-a79b02fe66b8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dGlnZXJ8ZW58MHx8MHx8fDA%3D"
        />
        <InfoCard
          image="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHRlbXBsZXxlbnwwfHwwfHx8MA%3D%3D"
        />
        <InfoCard
          image="https://media.istockphoto.com/id/2210922717/photo/lakshman-jhula-bridge-temple-and-ganges-river-at-sunset-rishikesh-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=9ukhwQzdKXuOtMUaWgY9XHYEVk9S3Ts_5UsSp3au0h0="
        />
        <InfoCard
          image="https://images.pexels.com/photos/697244/pexels-photo-697244.jpeg"
        />
        <InfoCard
          image="https://images.pexels.com/photos/21771042/pexels-photo-21771042.jpeg"
        />
        <InfoCard
          image="https://media.istockphoto.com/id/1209865783/photo/view-of-the-kedarnath-temple-lights-at-night-with-mountains-in-the-background-in-uttarakhand.webp?a=1&b=1&s=612x612&w=0&k=20&c=QVhFzS1LoOjrJYiMVLYBtHAXLEEaU9UIQ_ZVL8isYrI="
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
          image="https://media.istockphoto.com/id/1160153523/photo/beautiful-bhimtal-lake-with-scenic-landscape-at-nainital-uttarakhand-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=Ko9kaFfIz6nTTfMOdVUPDFVeydNZ4MkvAuZ7dp4_CeU="
        />
     
    </div>
    </div>
  )
}

export default Page5data
