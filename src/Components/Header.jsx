import React from 'react'
import '../css/Header.css'
import handicon from '../assets/hand_icon.png'
import arrow  from '../assets/arrow.png'
import hero from '../assets/hero_image.png'
const Header = () => {
  return (
    <>
      <div className="header">
        <div className="header-left">
            <h2>NEW ARRIVALS ONLY</h2>
            <div>
                <div className="header-icon">
                    <p>new</p>
                    <img src={handicon} alt="" />
                </div>
                <p>collections</p>
                <p>for everyone</p>
            </div>
            <div className="latest-button">
              <div>Latest Collection</div>
              <img src={arrow} alt="" />
            </div>
        </div>
        <div className="header-right">
          <img src={hero} alt="" />
        </div>
      </div>
    </>
  )
}

export default Header
