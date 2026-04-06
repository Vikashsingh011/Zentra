import React from 'react';

function Hero() {
    return ( 
        <>
        <div className='container'>
            <div className=' p-5 text-center border-bottom'>
                <h1>Pricing</h1>
                <h3 className='text-muted text-center fs-5'>Simple, transparent pricing with no hidden fees.</h3>
            </div>      
            <div className='row p-5 mt-5 text-center '>
                <div className='col-4 p-3'>
                    <img src="media/images/pricingEquity.svg" />
                    <h1 className='fs-3'>Free equality delivery</h1>
                    <p className='text-muted'>All features included, are available at no additional cost.</p>
               </div>
               <div className='col-4 p-3'>
                    <img src="media/images/intradayTrades.svg" />
                    <h1 className='fs-3'>Pro-Intraday & Advanced</h1>
                    <p className='text-muted'>Flawless execution for intraday and advanced trading strategies.</p>
               </div>
               <div className='col-4 p-3'>
                    <img src="media/images/pricingEquity.svg" />
                    <h1 className='fs-3'>Free direct MF</h1>
                    <p className='text-muted'>Custom solutions for large-scale trading needs.</p>
               </div>
                
            </div>
        </div>
        </>
     );
}

export default Hero;
<>
<h1>Hero</h1>
</>