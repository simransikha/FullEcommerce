import React from 'react'
import './Subhome.css'

const Subhome = () => {
  return (
    <section className='subhome-section'>
       
        <div className='subhome-container1'>
            <div className='subhome-image'>
               <img src='banner2.png' alt='Banner 2' />
            </div>
            <div className='subhome-content'>
                <h2 className='subhome-title'>Find the Best Product <br/> From Our Shop.</h2>
              <p className='subhome-description'>Designers who are interested in creating state-of-the-art products.</p>
              <button className='subhome-button'>Shop Now</button>
            </div>
         <div className='subhome2-image'>
            <img src='subhome1.png' alt='Banner 3' />
         </div>
        </div>
        <div className='subhome-container2'>
              
              <div>
                <h2>Best Collection <br/> Of This Month</h2>
                <p>Designers who are interested in creating state-of-the-art products.</p>
                <button>Shop Now</button>
              </div>
              <div></div>
              <div></div>
        </div>

        <div className='subhome-container3'>
            
        </div>
    </section>
  )
}

export default Subhome
