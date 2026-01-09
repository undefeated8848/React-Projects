import React, { useEffect, useRef } from 'react'
import './App.css'

const App = () => {




  const scrollRef = useRef(null);

  useEffect(()=>{
   const container = scrollRef.current;

   const handleWheel = (e)=>{
   e.preventDefault();
   container.scrollLeft += e.deltaY
   }

   container.addEventListener('wheel', handleWheel)

  },[])

  return (
    <div className='app'>
    <div className="image-container" ref={scrollRef}>
      <img onClick={()=> window.open('/card1.jpg')} src="/card1.jpg" alt="" />
      <img onClick={()=> window.open('/card2.jpg')} src="/card2.jpg" alt="" />
      <img onClick={()=> window.open('/card3.jpg')} src="/card3.jpg" alt="" />
      <img onClick={()=> window.open('/card4.jpg')} src="/card4.jpg" alt="" />
      <img onClick={()=> window.open('/card5.jpg')} src="/card5.jpg" alt="" />
      <img onClick={()=> window.open('/card6.jpg')} src="/card6.jpg" alt="" />
      <img onClick={()=> window.open('/card7.jpg')} src="/card7.jpg" alt="" />
      
    </div>

    </div>
  )
}

export default App

