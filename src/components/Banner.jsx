
import React, { useEffect, useRef } from 'react';
import './Banner.css';

const Banner = () => {
    const imageRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        // Add animation class after mount
        if (imageRef.current) {
            imageRef.current.classList.add('animate-in');
        }
        if (textRef.current) {
            textRef.current.classList.add('animate-in');
        }
    }, []);

    return (
        <section className='banner-section'>
            <div className='banner-container'>
                <div className='banner-image' ref={imageRef}>
                    <img src='banner1.png' alt='Banner' />
                </div>
                <div className='banner-text' ref={textRef}>
                    <p className='discount'>60% Discounts</p>
                    <h2>Winter<span><br />Collection</span></h2>
                    <p className='best-collection'>Best Cloth Collection !</p>
                    <button>Shop Now</button>
                </div>
            </div>
        </section>
    );
};

export default Banner;
