import React from 'react';

function Stats() {
    return ( 
        <div className='container mt-5 p-5'>
            <div className='row align-items-center'>
                <div className='col-6'>
                    <h1 className='mb-5 fs-1'>The Ecosystem Is Growing</h1>
                    <h3 className='mb-1 fs-4'>Smart money management</h3>
                    <p className='mb-4'>
                        <ul>
                            <li>Helping users make better financial decisions every day.</li>
                            <li>Track over ₹12+ lakh crore in combined transactions</li>
                            <li>Used by 2.5+ million active users monthly.</li>
                        </ul>
                    </p>
                    <h3 className='mb-1 fs-4'>Transparent Insights</h3>
                    <p className='mb-4'>
                        <ul>
                            <li>Clear, data-driven insights without confusion.</li>
                            <li>Understand your financial health at a glance.</li>
                            <li>Analyze 10,000+ transactions daily.</li>
                            <li>Accurate reports with real-time updates.</li>
                        </ul>
                    </p>
                    <h3 className='mb-1 fs-4'>Community and Support</h3>
                    <p className='mb-4'>
                        <ul>
                            <li>Join a vibrant community of developers and users.</li>
                            <li>Get help and support when you need it.</li>
                            <li>Participate in events and discussions.</li>
                        </ul>
                    </p>

                </div>
                <div className='col-6'>
                    <img src='media/images/ecosystem.png' alt='ecosystem' style={{width: "90%", margin: "0 auto"}} /> 
                    <div className='d-flex justify-content-between mt-4' style={{width: "80%", margin: "0 auto" }}>  
                        <a style={{textDecoration: "none"}} href=''>Explore the Ecosystem</a>
                        <i class="fa-solid fa-arrow-right "></i>
                        <a style={{textDecoration: "none"}} href=''>Join the Community</a>
                    </div>
                    
                </div>
            </div>
        </div>
                   
     );
}

export default Stats;