import React from 'react';
import swiggy from "../images/swiggy.webp"
import zomato from "../images/zomato.webp"
import kfc from "../images/kfc_png.webp"

const Hero = () => {
  return (
    <div className="Hero">
        <div className="left">
            <span className="tittle">TASTE THE BEST KFC CHICKEN.</span>
            <p>KFC uses 100% real, whole-muscle chicken for its bone-in and boneless items. The chicken is hand-breaded at individual restaurants using a signature mix of wheat flour and Colonel Harland Sanders' famous secret recipe of 11 herbs and spices, then pressure-fried to lock in juices.</p>
            <div className="btns">
                <button className='btn1'>ORDER NOW</button>
                <button className='btn2'>KFC CHICKEN</button>
            </div>
            <div className="social">
                <span className="social-1">Also Available On</span>
                <div className="social-icons">
                    <img src={swiggy} alt="" />
                    <img src={zomato} alt="" />
                </div>
            </div>

        </div>
        <div className="right">
            <img src={kfc} alt="" />
        </div>
    </div>

    
  );
};

export default Hero