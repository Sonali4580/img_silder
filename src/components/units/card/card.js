import './card.css'
import { React, useState, useEffect } from 'react'
import { A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z, AA, BB, CC } from '../../../assets/images/flowers'






export default function Card() {


  const arr = [A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z, AA, BB, CC]

  const [img, setim] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setim(prev => (prev + 1) % arr.length);
    }, 1000); // change every 3 seconds

    // Cleanup on unmount
    return () => clearInterval(interval);
  }, [arr.length]);
  //   const handlePrev = () => {
  //   setim((img) => (img - 1 + arr.length) % arr.length);
  // };
  // const handleNext = () => {
  //  setim((img) => (img + 1 + arr.length) % arr.length);
  // };





  return (
    <div>
      <div className="box">

        {/* <div onClick={handlePrev}className='de4'>
            <img src={require("../../../assets/images/back.png")} alt='back'/></div> */}

        <img src={arr[img]} alt="" />

        {/* <div onClick={handleNext} className='edf'  >
            <img src={require("../../../assets/images/forward.png")} alt='back'/></div>          */}


      </div>
      <div className='kr'>
        Here is the link to my profile :
        <a href="https://sonalirannavar.netlify.app/" target="_blank" rel="noreferrer">
          Click to see live demo
        </a>
      </div>

    </div>  
  )
}
