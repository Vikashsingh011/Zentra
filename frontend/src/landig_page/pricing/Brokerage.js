import React from 'react';

function Brokerage() {
    return ( 
        <>
           <div className='container'>      
            <div className='row p-5 mt-5 text-center border-top'> 
                <div className='col-8 p-3'>
                    <a href='' style={{textDecoration:"none"}}><h3 className='fs-5'>Brokerage Calculator</h3></a>
                    <ul className='text-muted text-start'>
                        <li>Equity Delivery: Free</li>
                        <li>Equity Intraday: ₹20 or 0.01% (whichever is lower) per executed order</li>
                        <li>Equity Futures: ₹20 or 0.01% (whichever is lower) per executed order</li>
                        <li>Equity Options: ₹20 or 0.01% (whichever is lower) per executed order</li>
                        <li>Currency Futures: ₹20 or 0.01% (whichever is lower) per executed order</li>
                        <li>Currency Options: ₹20 or 0.01% (whichever is lower) per executed order</li>
                        <li>Commodity Futures: ₹20 or 0.01% (whichever is lower) per executed order</li>
                        <li>Commodity Options: ₹20 or 0.01% (whichever is lower) per executed order</li>
                    </ul>
                </div>
               <div className='col-4 p-3'>
                    <a href='' style={{textDecoration:"none"}}><h3 className='fs-5'>List of charges</h3></a>
                </div>                
            </div>
        </div>
        </>
     );
}

export default Brokerage;