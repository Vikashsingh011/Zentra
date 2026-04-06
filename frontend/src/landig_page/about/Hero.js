import React from 'react';

function Hero() {
    return ( 
        <div className="container">
            <div className="row mt-3 mb-5" style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '50px 0'}}>
                <h1 className='fs-2'>We are building a smarter way to manage personal finance.<br></br>
                    With Zentra, simplicity meets powerful insights to help you take control of your money.</h1>
            </div>
            <div className='row border-top p-5 text-muted'>
                <div className='col'>
                    <p>Zentra was created with the vision of simplifying financial management for everyday users. Managing money often involves multiple tools, complex data, and unclear insights. We set out to solve this problem by building a platform that brings everything together into one clean and intuitive dashboard.</p>
                    <p>Our platform helps users track income, monitor expenses, and understand their financial behavior through meaningful visualizations. Instead of overwhelming users with raw numbers, Zentra focuses on presenting information in a way that is easy to understand and act upon.</p>
                    <p>From daily spending to long-term planning, Zentra empowers users to stay informed and make confident financial decisions. Whether you are managing personal finances or simply trying to build better habits, Zentra adapts to your needs with simplicity at its core.</p>
                    <p>We continuously improve our platform by focusing on usability, performance, and real-world financial needs. Every feature is designed with the goal of reducing complexity and increasing clarity.</p>
                </div>
                <div className='col'>
                    <p>Beyond just tracking finances, Zentra is built to help users develop smarter financial habits. By providing insights into spending patterns and trends, users can identify areas of improvement and take actionable steps toward better money management.</p>
                    <p>Zentra also focuses on delivering a seamless and responsive experience across devices. Whether you are accessing your dashboard on desktop or mobile, the experience remains consistent, fast, and reliable.</p>
                    <p>We believe that financial tools should empower users rather than confuse them. That’s why Zentra avoids unnecessary complexity and focuses on delivering clear, actionable insights that truly make a difference.</p>
                    <p>Looking ahead, we aim to introduce more intelligent features such as predictive insights, personalized recommendations, and deeper analytics to further enhance the user experience.</p>
                    <p>At Zentra, our mission is simple—to make financial management accessible, understandable, and effective for everyone.</p>
                </div>
            </div>

        </div>
     ); 
}

export default Hero;
