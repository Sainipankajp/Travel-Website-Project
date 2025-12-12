import React, { useEffect } from 'react'

import Pageonedata from './Page1/Pageonedata'

import Page66 from './Page6/Page66'
import Page55 from './Page5/Page55'
import Page44 from './Page4/Page44'

import Page3three from './Page3/Page3three'
import Page200 from './Page20/Page200'


const Chardham = () => {
  useEffect(() => {
      const hash = window.location.hash;
      if(hash){
        const element = document.querySelector(hash);
        if(element){
          element.scrollIntoView({ behavior : "smooth"});
        }
      }
  },[])


  return (
    <div id='main'>
      
      
      <Pageonedata />
       <Page200 />
      <Page3three />
      <Page44 />
      
      
     <Page55 />
      <Page66 />
      

    </div>
  )
}

export default Chardham
