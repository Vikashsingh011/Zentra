import React from 'react';

function LeftSection({
    imageURL,
    ProductName,
    ProductDescription,
    tryDemo,
    learnmore,
    googlePlay,
    appStore
}) {
    return ( 
        <>
        <div className='container mt-5'>
            <div className='row p-5'>
                <div className='col-4 '>
                    <img src={imageURL} alt='product' style={{width:"600px", height:"auto"}} />
                </div>
                <div className='col-4'> </div>
                <div className='col-4'>
                    <h1 className='mt-5'>{ProductName}</h1>
                    <p>{ProductDescription}</p>
                    <div className='mt-5'>
                        <a href={tryDemo} >Try Demo<i class="fa fa-long-arrow-right "></i></a>
                    <a href={learnmore} style={{marginLeft:"80px"}}>Learn More<i class="fa fa-long-arrow-right "></i></a>
                    </div>
                    <div className='mt-5'>
                        <a href={googlePlay} ><img src='media/images/googlePlayBadge.svg' alt='Google Play'  /></a>
                    <a href={appStore} style={{marginLeft:"80px"}} ><img src='media/images/appstoreBadge.svg' alt='App Store' /></a>
                    </div>
                </div>
            </div>
        </div>
        </>
     );
}

export default LeftSection;