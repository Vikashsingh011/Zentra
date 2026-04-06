import React from 'react';

function RightSection({
    imageURL,
    ProductName,
    ProductDescription,
    learnmore 
}) {
    return ( 

            <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 p-5 mt-5' >
                    <h1 className=''>{ProductName}</h1>
                    <p>{ProductDescription}</p>
                    <div className='mt-2'>
                    <a href={learnmore}>Learn More<i class="fa fa-long-arrow-right "></i></a>
                    </div>
                    </div>
                <div className='col-6'>
                    <img src={imageURL} alt='product' />
                </div>
                </div>
            </div>
     );
}

export default RightSection;