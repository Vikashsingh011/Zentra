import React from 'react';
function Awards() {
    return ( 
        <div className="container mt-5">
            <div className="row">
                <div className="col-6 p-5">
                    <img src='media/images/largestBroker.svg' alt='largest broker' />
                </div>
                <div className="col-6 p-5 mt-5">
                    <h1 className='mb-4'>Largest Broker in India</h1>
                    <p className='mb-4'>Zentra is the largest stock broker in India by active clients. We have over 5 million clients and are adding over 100,000 new clients every month.</p>
                    <div className='row'>  
                        <div className='col-6'>
                        <ul>
                            <li>Over 5 million clients</li>
                            <li>Adding over 100,000 new clients every month</li>
                            <li>Largest stock broker in India by active clients</li>
                        </ul>
                        </div>
                        <div className='col-6'>
                        <ul>
                            <li>Robust & secure platform</li>
                            <li>High-quality research and analytics</li>
                            <li>Excellent customer support</li>
                            
                        </ul>
                        </div>
                        <img style={{width: "90%", margin: "0 auto"}} src='media/images/pressLogos.png' alt='press logos' />
                    </div>
                </div>
            </div>
        </div> 
     );
}

export default Awards; 