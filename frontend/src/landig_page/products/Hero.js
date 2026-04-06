import React from 'react';

function Hero() {
    return ( 
        <div className='container border-bottom mb-3'>
            <div className='row text-center mt-5 p-3'>
            <h1>Technology</h1>
            <h3 className='text-muted mt-1 fs-4'>Powering finance with modern technology.</h3>
            <p className='text-muted mt-1'>Zentra is built using scalable, efficient, and user-focused technologies to deliver a <a style={{textDecoration: "none"}} href=''>seamless experience.<i class="fa fa-long-arrow-right "></i></a></p>
            </div>
        </div>
     );
}

export default Hero;