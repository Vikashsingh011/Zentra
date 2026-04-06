import React from 'react';

function Hero() {
    return ( 
        <>
        <section className='container-fluid' id='supportHero'>
            <div className=' p-3' id="supportTitle">
                <h5 className='mt-3'>Support Portal</h5>
                <a className='mt-3' href="#">Track Your Ticket</a>
            </div>
            <div className='row p-3 m-3'>
                <div className='col-5 p-3'>
                    <h1 className='fs-3'>Search for an answer or submit a request to create a ticket</h1><br></br>
                    <input  placeholder='Eg: How to reset my password?'></input><br></br>
                    <a href='#' >Track account Opening</a> &nbsp;&nbsp;&nbsp;    
                    <a href='#'>Submit a Request</a>&nbsp;&nbsp;&nbsp;
                    <a href='#'>Chat with Us</a>&nbsp;&nbsp;&nbsp;
                    <a href='#'>View Knowledge</a>
                </div>
                <div className='col-2 p-3'></div>
                <div className='col-5'>
                    <h1>Featured</h1>
                    <ol>
                    <li><a href="">Latest Updates</a></li><br></br>
                    <li><a href="">Helpful Articles</a></li>
                    </ol>
                </div>
            </div>
        </section>
        </>
     );
}

export default Hero;