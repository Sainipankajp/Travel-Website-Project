import React, { useEffect } from 'react'
import { Navigate, useNavigate } from 'react-router-dom';



const Readpage = () => {
  const navigate=useNavigate();
  
  return (
   <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/21771042/pexels-photo-21771042.jpeg')] bg-cover bg-center ">
      <div className='py-20'>
         <div className='h-120 w-327 flex   m-4 '>
          <div className='w-80  h-120   flex  flex'>
                 <img 
                 className='object-cover py-20 rounded-lg'
                 src="https://images.pexels.com/photos/697244/pexels-photo-697244.jpeg" alt="" />
          </div>
          <div className='w-1/1 p-2 text-white'>
          <h1 className='font-bold'>Leisure in Uttarakhand: Where Nature Unfolds Its Purest Beauty:</h1><br />
          <div className='text-sm'>
             <span>Uttarakhand is a land where untouched nature breathes freely, offering travellers a rare opportunity to immerse themselves in serenity, purity, and the timeless beauty of the Himalayas. Known as Devbhumi or the Land of the Gods, this northern state of India is richly blessed with landscapes that seem painted by nature itself. Almost 45.43% of Uttarakhand is covered in dense forests, a fact that sets it apart as one of India’s greenest and most naturally preserved regions. This thick canopy, filled with towering trees, flowing streams, and thriving wildlife, creates an environment that is both refreshing and rejuvenating.</span> <br /><br />
             <span>The mighty Himalayan range stands as the state’s crowning glory, stretching across its northern borders and shaping its climate, biodiversity, and culture. These majestic mountains, eternally capped with snow, give rise to several of India’s most important rivers. The sacred Ganga originates from the Gangotri glacier, while the spiritually significant Yamuna flows from the Yamunotri glacier. These rivers are not just water sources—they are lifelines of culture, spirituality, and livelihood. The glaciers that feed them form shimmering landscapes surrounded by ice, rock, and sky, offering travellers a breathtaking view of nature’s grandeur.</span> <br /><br />
             <span>Among the many snow-clad Himalayan peaks, Nanda Devi, Badrinath, and Kamet stand tall as symbols of the region’s natural splendour. Their towering presence creates a dramatic backdrop for the towns, valleys, and forests that lie below. Whether viewed from a quiet meadow, a mountain pass, or a trekking trail, these peaks leave every visitor in awe. During sunrise and sunset, their snowy surfaces reflect shades of gold, pink, and red, creating unforgettable panoramic scenes.</span> <br /><br />
             <span>Uttarakhand’s forests are just as enchanting. Filled with oak, rhododendron, deodar, and pine, these woodlands showcase a rich diversity of flora and fauna. Walking through these forests, one can feel the cool mountain breeze, hear the quiet rustling of leaves, and breathe in the scent of nature untouched by pollution or urban noise. The forests support rare species of birds and animals, making the region a paradise for wildlife enthusiasts, photographers, and nature lovers.</span><br /><br />
            <span>Adventure and leisure blend seamlessly in Uttarakhand. While the natural surroundings create a soothing atmosphere, they also invite travellers to explore trekking trails, camp under starlit skies, or simply sit beside a waterfall and enjoy the silence. Every corner of the state feels like a retreat—calm, rejuvenating, and deeply connected to the earth.</span>
          </div>
</div></div>
         </div>
    </div>
  )
}

export default Readpage;
