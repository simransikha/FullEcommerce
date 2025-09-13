import React from "react";
import "./Latest.css";

const Latest = () => {
  return (
    <section className="latest">
      <div className="latest-container">
        <div className="latest-header">
          <h1 className="latest-title">Latest Products</h1>
          <div className="latest-filters">
            <ul>
              <li>ALL</li>
              <li>New</li>
              <li>Featured</li>
              <li>Offer</li>
            </ul>
          </div>
        </div>

        <hr />

        <div className="latest-products">



           <div className="latest-product">
            <div className="latest-product-image">
                <img src='prod1.png' alt='' />
                <h2 className="latest-product-label">New Sale</h2>
            </div>
            <div className="latest-product-info">
                <div className="latest-product-rating">
                    <i class="fa-regular fa-star"></i>
                    <i class="fa-regular fa-star"></i>
                    <i class="fa-regular fa-star"></i>
                    <i class="fa-regular fa-star"></i>
                    <i class="fa-regular fa-star"></i>
                </div>
                <h2>Green Dress</h2>
                <p>$49.99 <span>   $69.99</span></p>
            </div>
           </div>
         <div className="latest-product">
            <div className="latest-product-image">
                <img src='prod1.png' alt='' />
                <h2 className="latest-product-label">New Sale</h2>
            </div>
            <div className="latest-product-info">
                <div className="latest-product-rating">
                    <i class="fa-regular fa-star"></i>
                    <i class="fa-regular fa-star"></i>
                    <i class="fa-regular fa-star"></i>
                    <i class="fa-regular fa-star"></i>
                    <i class="fa-regular fa-star"></i>
                </div>
                <h2>Green Dress</h2>
                <p>$49.99 <span>   $69.99</span></p>
            </div>
           </div>
        <div className="latest-product">
            <div className="latest-product-image">
                <img src='prod1.png' alt='' />
                <h2 className="latest-product-label">New Sale</h2>
            </div>
            <div className="latest-product-info">
                <div className="latest-product-rating">
                    <i class="fa-regular fa-star"></i>
                    <i class="fa-regular fa-star"></i>
                    <i class="fa-regular fa-star"></i>
                    <i class="fa-regular fa-star"></i>
                    <i class="fa-regular fa-star"></i>
                </div>
                <h2>Green Dress</h2>
                <p>$49.99 <span>   $69.99</span></p>
            </div>
           </div>

        </div>
      </div>
    </section>
  );
};

export default Latest;
