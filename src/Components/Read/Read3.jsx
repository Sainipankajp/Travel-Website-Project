import React from 'react'
import ScrollAnimation from './ScrollAnimation'

const Read3 = () => {
  return (
     <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/20000867/pexels-photo-20000867.jpeg')] bg-cover bg-center ">
        <div className='py-22 '>
         <div className='h-110 w-327 m-4 flex bg-white '>
           <div className='flex w-1/2 bg-white'>
           <ScrollAnimation>
             <img
             className='object-cover p-3 '
              src="https://images.pexels.com/photos/20000867/pexels-photo-20000867.jpeg" alt="" />
              </ScrollAnimation>
           </div>
           <div className=' p-3 w-1/2 '>
             <ScrollAnimation>
                <h1 className='font-bold text-2xl py-2'>Beatles' Magical Tour of India </h1> 
                </ScrollAnimation>
                <div className='text-sm'>
                   <ScrollAnimation>
                <p>In February 1968, The Beatles embarked on a journey to India that would leave a lasting mark on world music. Their stay at the ashram of Maharishi Mahesh Yogi in Rishikesh became one of the most talked-about cultural events of the decade. The visit was meant for deep meditation, but it soon transformed into a magical creative retreat that reshaped the band’s artistic vision.</p><br />
                <p>During their stay, The Beatles composed several songs that later featured on the iconic White Album. The peaceful surroundings of the Ganga, the quiet hills of Rishikesh, and the spiritual environment of the ashram gave them space to write, reflect, and reconnect. Their time in India also sparked global interest in meditation and Eastern philosophy.</p><br />
               <p>The Beatles' visit generated headlines worldwide—not just for their music, but for the bridge they created between Western pop culture and Indian spirituality. Photographs, interviews, and stories from their stay continue to fascinate fans even today.</p><br />
                <p>The trip remains an incredible moment in music history, showing how a band searching for inner peace found inspiration in India’s timeless wisdom. For many, the Beatles in Rishikesh represents the magical intersection of art, spirituality, and cultural exchange.</p>
          </ScrollAnimation>
           </div>
           </div>
         </div>
    </div>
    </div>
  )
}

export default Read3
