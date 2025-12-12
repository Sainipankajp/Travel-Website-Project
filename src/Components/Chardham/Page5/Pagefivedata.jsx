import React from 'react'
import ScrollAnimation from '../../Read/ScrollAnimation'

const Pagefivedata = () => {
  return (
  <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/696680/pexels-photo-696680.jpeg')] bg-cover bg-center ">
        <h1 className='font-bold text-5xl flex justify-center py-6'>Dehradun To Gangotri</h1>
        <div className='h-120 w-327  flex flex-wrap '>
         <div className='w-1/2    m-4 '>
         <ScrollAnimation>
         <h1 className='m-4 font-bold text-2xl text-white'>Location</h1>
         </ScrollAnimation>
         <div className='m-4 text-white'>
          <ScrollAnimation>
          <p className='font-bold'>🚗 Route Distance Breakdown (Dehradun → Gangotri)</p>
          <p><span className='font-bold'>1. Dehradun → Mussoorie</span> – 35 km (1 hr)</p>
          <p><span className='font-bold'>2. Mussoorie → Dhanaulti</span> – 25 km (1 hr)</p>
          <p><span className='font-bold'>3. Dhanaulti → Chamba</span> – 30 km (1 hr)</p>
          <p><span className='font-bold '>4. Chamba → New Tehri </span>– 15 km (30 mins)</p>
          <p><span className='font-bold'>5. New Tehri → Chiniyalisaur</span> – 35 km (1 hr)</p>
          <p><span className='font-bold'>6. Chiniyalisaur → Uttarkashi</span> – 40 km (1 hr 30 mins)</p>
          <p><span className='font-bold'>7. Uttarkashi → Maneri</span> – 8 km (15 mins)</p>
          <p><span className='font-bold'>8. Maneri → Bhatwadi</span> – 12 km (25 mins)</p>
          <p><span className='font-bold'>9. Bhatwadi → Gangnani</span> – 31 km (1 hr)</p>
          <p><span className='font-bold'>10. Gangnani → Sukki Top</span> – 10 km (20 mins)</p>
          <p><span className='font-bold'>11. Sukki Top → Jhala</span> – 8 km (15 mins)</p>
          <p><span className='font-bold'>12. Jhala → Dharali</span> – 3 km (10 mins)</p>
          <p><span className='font-bold'>13. Dharali → Harsil</span> – 4 km (10 mins)</p>
          <p><span className='font-bold'>14. Harsil → Bhaironghati</span> – 10 km (20 mins)</p>
          <p><span className='font-bold'>15. Bhaironghati → Gangotri Temple</span> – 9 km (20 mins)</p>
          </ScrollAnimation>
         </div>
        </div>
        </div>
    </div>
  )
}

export default Pagefivedata
