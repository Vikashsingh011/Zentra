import React from 'react';

function Universe() {
    return ( 
        <div className='container mt-5 mb-5'>
            <div className='row text-center'>
                <h1 className='text-center mb-2'>The Universe of Zentra</h1>
                <p className='text-center mb-5'>Zentra is more than just a product; it's a universe of financial tools designed to empower you.</p>
                <div className='col-4 p-3 mt-5' >
                    <img src='media/images/zentra-logo.svg' alt='Smallcase Logo' style={{width:"40%"}} />
                    <p className='text-small text-muted'>Zentra investment platform</p>
                </div>
                <div className='col-4 p-3 mt-5  ' >
                    <img className='mb-3' src='media/images/sensibullLogo.svg' alt='Smallcase Logo' style={{width:"42%"}} />
                    <p className='text-small text-muted'>Sensibull investment platform</p>
                </div>
                <div className='col-4 p-3 mt-5' >
                    <img src='media/images/streakLogo.png' alt='Smallcase Logo' style={{width:"38%"}} />
                    <p className='text-small text-muted'>Streak investment platform</p>
                </div>

                <div className='col-4 p-3 mt-5' >
                    <img src='media/images/dittoLogo.png' alt='Smallcase Logo' style={{width:"38%"}} />
                    <p className='text-small text-muted'>Ditto investment platform</p>
                </div>
                <div className='col-4 p-3 mt-5' >
                    <img className='mb-2' src='media/images/goldenpiLogo.png' alt='Smallcase Logo'style={{width:"40%"}} />
                    <p className='text-small text-muted'>GoldenPi investment platform</p>
                </div>
                <div className='col-4 p-3 mt-5' >
                    <img src='media/images/smallcaseLogo.png' alt='Smallcase Logo' />
                    <p className='text-small text-muted'>Smallcase investment platform</p>
                </div>
                <button className='btn btn-primary w-auto mx-auto'>SignUp Now</button>
                
            </div>
        </div>
     );
}

export default Universe;