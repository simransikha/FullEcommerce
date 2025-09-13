import React from 'react'
import './Category.css'

const Category = () => {
  return (
    <section className='category-section'>
       <div className='category-container'>
          
          <h1>Shop By Category</h1>

         <div className='category-sub'>
            <div className='category-item1'>
                <div className='category-image'>
                    <img src='cat1.png'  alt='cat1' />
              </div>
                <div className='category-text'>
                    <h2 className='category-title'>Owmen'S</h2>
                    <button>Best New Deals</button>
                    <h2 className='category-subtitle'>New Collection</h2>
                </div>
            </div>
              <div className='category-item2'>
                <img src='cat2.png'  alt='cat2' />
                <div className='category-text'>
                    <h2 className='category-title'>Discount</h2>
                     <h2 className='category-title'>Winter Cloth</h2>

                    <h2 className='category-subtitle'>New Collection</h2>
                </div>
            </div>
             <div className='category-item3'>
                <img src='cat3.png'  alt='cat3' />
                <div className='category-text'>
                    <h2 className='category-title'>Man'S Cloth</h2>
                    <button>Best New Deals</button>
                    <h2 className='category-subtitle'>New Collection</h2>
                </div>
            </div>
         </div>
       </div>

    </section>
  )
}

export default Category
