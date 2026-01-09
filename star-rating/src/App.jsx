import React, { useState } from 'react'
import { FaRegStar } from "react-icons/fa";
import './App.css'

const App = ({noOfStar}) => {

const [rating ,setRating] = useState(0);
const [hover, setHover] = useState(0);



   function handleHover(getindex){
 setHover(getindex)
   }

   function handleClick(getindex)
   {
      setRating(getindex)

   }

   function handleMouseLeave(){
   setHover(rating)
   }


  return (

    <div className='star'>

 
  {

    [...Array(noOfStar)].map((_,index)=>{
     index += 1
      return <FaRegStar
      className={index <= (hover || rating) ? 'active' : 'inactive' }
      key={index}
      onClick={()=> handleClick(index)}
      onMouseMove={()=> handleHover(index)}
       onMouseLeave={()=> handleMouseLeave(index)}


      />

})
    
  }
  



    </div>
  )
  

}

export default App