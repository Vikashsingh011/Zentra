import React from 'react';

function Pricing() {
    return ( 
        <div className='container mt-5 p-5'>  
            <div className='row'>
                <div className='col-4'>
                    <h1 className='mb-3'>Pricing</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
                    <a href=''>See Plans</a><i class="fa-solid fa-arrow-right "></i>
                </div>
                <div className='col-2'></div>
                <div className='col-6'>
                    <div className='row text-center'>
                        <div className='col-6 p-3 border'>
                            <h1 className='mb-3'><i class="fa-solid fa-indian-rupee-sign"></i>0</h1>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
                            <a href=''>Get Started</a><i class="fa-solid fa-arrow-right "></i>
                        </div>
                        <div className='col-6 p-3 border'>
                            <h1 className='mb-3'><i class="fa-solid fa-indian-rupee-sign"></i>99</h1>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
                            <a href=''>Get Started</a><i class="fa-solid fa-arrow-right "></i>
                        </div>
                    </div>
                </div>
            </div>
         </div>
     );
}

export default Pricing;