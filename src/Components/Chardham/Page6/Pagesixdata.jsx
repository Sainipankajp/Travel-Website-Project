import React from 'react'
import ScrollAnimation from '../../Read/ScrollAnimation'

const Pagesixdata = () => {
  return (
    <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/5110939/pexels-photo-5110939.jpeg')] bg-cover bg-center ">
        <h1 className='font-bold flex justify-center text-6xl py-6'>Dehradun To Yamunotri </h1>
        <div className='flex  h-120 w-327 '>
            <div className='w-1/2   m-4'>
            <ScrollAnimation>
                         <h1 className='m-4 text-2xl font-bold'>Location </h1>
            </ScrollAnimation>
                         <div className='m-4 text-white'>
            <ScrollAnimation>
                         <p className='font-bold'>🚗 Route Distance Breakdown (Dehradun → Yamunotri)</p>
                         <p><span className='font-bold'>1. Dehradun → Vikasnagar</span> – 40 km (1 hr)</p>
                         <p><span className='font-bold'>2. Vikasnagar → Kalsi</span> – 15 km (25 mins)</p>
                         <p><span className='font-bold'>3. Kalsi → Dakpathar</span> – 5 km (10 mins)</p>
                         <p><span className='font-bold'>4. Dakpathar → Simalso / Koti</span> – 18 km (30 mins)</p>
                         <p><span className='font-bold'>5. Simalso → Nainbagh</span> – 20 km (40 mins)</p>
                         <p><span className='font-bold'>6. Nainbagh → Damta</span> – 22 km (45 mins)</p>
                         <p><span className='font-bold'>7. Damta → Yamuna Bridge (Naugaon)</span> – 15 km (30 mins)</p>
                         <p><span className='font-bold'>8. Yamuna Bridge → Barkot</span> – 10 km (20 mins)</p>
                         <p><span className='font-bold'>9. Barkot → Sayanchatti</span> – 18 km (45 mins)</p>
                         <p><span className='font-bold'>10. Sayanchatti → Hanumanchatti</span> – 6 km (15 mins)</p>
                         <p><span className='font-bold'>11. Hanumanchatti → Janki Chatti</span> – 4 km (10 mins)</p>
                         <p><span className='font-bold'>12. ➡️ From Janki Chatti → Yamunotri Temple (Trek)</span> – 5 km (2–3 hours trek)</p>
            </ScrollAnimation>
            </div>
            </div>
        </div>
    </div>
  )
}

export default Pagesixdata
