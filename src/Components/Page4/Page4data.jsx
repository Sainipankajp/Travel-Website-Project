import React from 'react'
import { useNavigate } from 'react-router-dom'
import ScrollAnimation from '../Read/ScrollAnimation';

const Page4data = () => {
    const navigate = useNavigate();
    const Read = () => { 
              window.scrollTo({
                top:0,
                behavior:"smooth",
              });
              setTimeout(()=>{
                  navigate('/readpage');
              }, 800);
          };
  return (
    
    <div className="w-full   h-screen bg-[url('https://images.pexels.com/photos/21771042/pexels-photo-21771042.jpeg')] bg-cover bg-center ">
       <div className='flex items-center justify-center gap-4 py-6'>
                 <span className='w-20 h-[3px]  bg-green-500 rounded-lg '>

                 </span>
                 <h2 className='text-5xl font-bold text-white'> What’s Trending</h2>
                 <span className='w-20 h-[3px] bg-green-500 rounded-lg'></span>
          </div>
       <div className='h-110 flex w-327 bg-white m-4'>
       <div className='flex w-1/2 bg-white'>
       <ScrollAnimation>
             <img
             className='object-cover p-4'
              src="https://images.pexels.com/photos/697244/pexels-photo-697244.jpeg" alt="" />
       </ScrollAnimation>
       </div>
       <div className='flex w-1/2  bg-white'>
       <div>
        <ScrollAnimation>
             <h1 className='font-semibold text-4xl flex items-start  text-start py-4'>Leisure </h1>
             
             <p className=''>Untouched nature in all its splendour is what Uttarakhand offers visitors. The state has been blessed with gorgeous natural beauty. The fact that almost 45.43 per cent of its geographical area has a dense forest cover, makes it all the more remarkable. The state is host to the mighty Himalayas, which guarantee a rich growth of flora and fauna, a pleasant climate and a peaceful and serene environment. The many glaciers here are sources of some of the major rivers of India, including the Ganga and the Yamuna. Snow-covered mountain peaks, like Nanda Devi, Badrinath, and Kamet, offer stunning views, while oak, rhododendron, deodar, and pine forests leave one in awe.</p>
       <button
       onClick={Read}
        className='font-bold text-xsm bg-blue-600 text-white mt-8     rounded-full px-14 py-4'>Read Now</button>
       </ScrollAnimation>
       </div>
          
          
       </div>

        </div> 
         </div>
    
  )
}

export default Page4data
