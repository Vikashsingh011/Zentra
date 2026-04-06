import React from 'react';

function Education() {
    return ( 
        <div className='container mt-5 p-5'>
            <div className='row'>
                <div className='col'>
                    <img src='media/images/education.svg' alt='Education' style={{width:"80%"}} />
                </div>
                <div className='col'>
                    <h1 className='mb-5 fs-2'>Free marketing education</h1>
                    <p className='mb-3'>Learn the basics of personal finance, understand your spending habits, and make smarter decisions with clear, easy-to-follow insights.<a href=''>Learn More</a><i class="fa-solid fa-arrow-right "></i></p>               
                    <p className='mb-3'>Build financial knowledge with simple explanations of income, expenses, and trends to help you manage money more effectively.<a href=''>Learn More</a><i class="fa-solid fa-arrow-right "></i></p>
                    <p className='mb-3'>Get personalized insights based on your spending patterns to help you make informed financial decisions and achieve your goals.<a href=''>Learn More</a><i class="fa-solid fa-arrow-right "></i></p>
                </div>
            </div>
        </div>
     );
}

export default Education;