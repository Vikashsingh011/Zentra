import React from 'react';

function Hero() {
    return ( 
        <div className='container'>
            <div className='row text-center'>   
                <img src='media/images/homeHero.png' alt='hero' className='mb-5' />
                <h1>Investing made simple</h1>
                <p>Investing is easier than you think. Get started with as little as $1.</p>
                <button className='btn btn-primary w-auto mx-auto'>Sign Up Now</button>
            </div>
        </div>
     );
}

export default Hero;