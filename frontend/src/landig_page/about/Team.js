import React from 'react';

function Team() {
    return ( 
        <>
        <div className="row mt-3 border-top" style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center',paddingTop: '50px'}}>
                <h1>People</h1>
            </div>
            <div className='row p-5 text-muted'>
                <div className='col p-5 text-center'>
                    <img src="media/images/customer.png" alt="Customer" style={{borderRadius: '100%',width: '50%', height: 'auto'}} />
                    <h4 className='mt-3'>Jane Doe</h4>
                    <h6 className='text-muted fs-6'><i>Founder, CEO</i></h6>
                </div>
                <div className='col'>
                    <p>Jane Doe is the visionary behind Zentra, bringing over a decade of experience in financial technology and product design. With a background in software engineering and a passion for simplifying complex systems, Jane has dedicated her career to creating tools that empower users to take control of their finances.</p>
                    <p>Before founding Zentra, Jane held leadership roles at several fintech startups, where she gained valuable insights into user behavior and the challenges of financial management. Her expertise in user experience design and data-driven decision-making has been instrumental in shaping Zentra’s intuitive interface and powerful features.</p>
                    <p>Jane is committed to fostering a culture of innovation and user-centric design at Zentra. She believes that financial tools should be accessible to everyone, regardless of their background or financial literacy level. Under her leadership, Zentra continues to evolve and adapt to meet the changing needs of its users.</p>
                    <p>Connect on: <a style={{textDecoration: 'none'}} href="">LinkedIn</a>/<a style={{textDecoration: 'none'}} href=''>Twitter</a>/<a style={{textDecoration: 'none'}} href=''>Instagram</a></p>
                </div>
            </div>
        </>
     );
}

export default Team;