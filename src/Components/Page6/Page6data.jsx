import React from 'react'
import { useNavigate } from 'react-router-dom'
import ScrollAnimation from '../Read/ScrollAnimation';

const InfoCard = ({ image, title, title1,button1, description,button2 }) => {
  return (
    <div className=" shadow-lg w-75 bg-white  rounded-lg inline-block overflow-hidden">
      <ScrollAnimation>
      <img
        className="object-cover flex   h-56 w-full rounded-t-lg transition-transform duration-500 hover:scale-110"
        src={image}
        alt={title}
      />
      <p className="m-4 text-red-600">{title}</p>
      <h1 className='m-4 font-bold text-xl'>{title1}</h1>
      <p className="m-4 text-esm">{description}</p>
       <button className='py-2 m-4 rounded-full px-3 bg-orange-800 text-white'  >{button1} </button>
      <button className='py-2 m-4 rounded-full px-3 bg-orange-800 text-white'>{button2}</button>
    </ScrollAnimation>
    </div>
  );
};
const Page6data = () => {
  const navigate = useNavigate();
    const Readnow = () => { 
              window.scrollTo({
                top:0,
                behavior:"smooth",
              });
              setTimeout(()=>{
                  navigate('/readnow');
              }, 800);
          };
   
       
        
  return (
   
          <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/21771042/pexels-photo-21771042.jpeg')] bg-cover bg-center ">
                <div className='flex items-center justify-center gap-4 py-6'>
                 <span className='w-20 h-[3px]  bg-green-500 rounded-lg '>

                 </span>
                 <h2 className='text-5xl font-bold text-white'> CHECK THIS OUT</h2>
                 <span className='w-20 h-[3px] bg-green-500 rounded-lg'></span>
                
          </div>
           
       <div className="m-10 flex flex-wrap py-4  gap-5">
          
        {/* CARD 1 */}
        <InfoCard
          image="https://images.pexels.com/photos/6348018/pexels-photo-6348018.jpeg"
          title="December 22nd, 2024"
          title1="Best adventures to try in..."
          description="Uttarakhand offers several activities to keep the adventure enthusiats busy.If ther's one state in..."
           button1="Adventure"
          button2="Waterfall"
         
       />

        <InfoCard
          image="https://images.pexels.com/photos/31770953/pexels-photo-31770953.jpeg"
          title="December 21st, 2024"
          title1="Kumbh Mela Leap of Faith"
          description="What makes attending a kumbh Mela a once-in-a-lifetime opportunityOne of the largest human."
          button1="Spritual"
          button2="Kumbh Mela"
       />

        <InfoCard
          image="https://images.pexels.com/photos/20000867/pexels-photo-20000867.jpeg"
          title="December 22nd, 2024"
          title1="Beatles magical tour of India"
          description="Some facts that made headlines during and after the visit Beatles to Indian February 1968,Engli..."
          button1="Green"
          button2="Beatles"
       />

        <InfoCard
          image="https://images.pexels.com/photos/16907693/pexels-photo-16907693.jpeg"
          title="December 23rd, 2024"
          title1="A day with the tiger"
          description="Travel blogger Laxmi Sarath enjoys a wildlife safari in CorbettIt is 4 am the morning and th.."
        
          button1="Wildlife"
          button2="Tiger"
       />

        <InfoCard
          image="https://images.pexels.com/photos/4014729/pexels-photo-4014729.jpeg"
          title="December 23rd, 2024"
          title1="Offbeat experiences near.."
          description="This is a hike of approximately 8 kilometres through stunningly beautiful reserve forest of .."
           button1="Adventure"
          button2="Beautifull"
        />

        <InfoCard
          image="https://images.pexels.com/photos/2443872/pexels-photo-2443872.jpeg"
          title="December 23rd, 2024"
          title1="Legends of Nainital"
          description="The British may have 'accidentally stumbled upon the stunning lake in Nainital and buil a.."
           button1="Adventure"
          button2="Nainital"
        />
        
        <InfoCard
          image="https://images.pexels.com/photos/913807/pexels-photo-913807.jpeg"
          title="December 23rd, 2024"
          title1="Monsoon in Mussorie"
          description="Outside the car window,the clouds,seem to th efloating along with us.Dodging the mountains..."
           button1="Adventure"
          button2="Mussorie"
       />

        <InfoCard
          image="https://images.pexels.com/photos/7111535/pexels-photo-7111535.jpeg"
          title="December 23rd, 2024"
          title1="Where Bob Dylan fell in love"
          description="In Almora,is hidden the mystial Crank's Ridge, where DH Lawrence holidays and Uma Thurm"
           button1="Adventure"
          button2="Almore"
       />

    </div>
       <div className='flex items-center justify-center py-6 overflow-hidden'>
        <button 
        onClick={Readnow}
        className='text-white bg-green-500 py-3  text-2xl px-4 rounded-full transition-transform duration-500 hover:scale-110'>Read Now</button>
       </div>
    </div>
  )
}

export default Page6data
