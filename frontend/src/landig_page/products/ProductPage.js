import React from 'react';
import Hero from './Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Universe from './Universe';

function ProductPage() {
    return ( 
        <> 
        <Hero/>
        <LeftSection 
        imageURL="media/images/pulse.png" 
        ProductName="Pulse" 
        ProductDescription="Pulse provides a live overview of your financial activity, helping you track income, expenses, and balance updates in real time. With clean visuals and instant data updates, it keeps you connected to your money at every moment." 
        tryDemo="" 
        learnmore="" 
        googlePlay="" 
        appStore=""/>
        <RightSection
        imageURL="media/images/console.png" 
        ProductName="Console" 
        ProductDescription="LearnX is Zentra’s educational space designed to help users understand finance better. From basic concepts to advanced insights, it empowers users with knowledge to make informed financial decisions. With a focus on clarity and usability, LearnX empowers users to not just track their finances, but truly understand them—enabling smarter, more confident financial decisions over time." 
        learnmore="" />
        <LeftSection 
        imageURL="media/images/coin.png" 
        ProductName="Flow" 
        ProductDescription="Flow helps you analyze your spending patterns with intuitive charts and category breakdowns. It transforms raw transaction data into meaningful insights, making it easier to manage and optimize your expenses." 
        tryDemo="" 
        learnmore="" 
        googlePlay="" 
        appStore=""/>
        <LeftSection 
        imageURL="media/images/varsity.png" 
        ProductName="Zentra Mobile" 
        ProductDescription="Zentra Mobile brings the full power of your dashboard to your fingertips. Designed for speed and responsiveness, it allows you to manage your finances anytime, anywhere. With a sleek interface and seamless navigation, Zentra Mobile ensures you stay connected to your financial world on the go." 
        tryDemo="" 
        learnmore=""  
        googlePlay="" 
        appStore=""/>

        <p className='text-center mt-5 mb-5'>Want to learn more about our Technology? Check out our Zentra.tech</p>
        
        <Universe/>
        </>
     );
}

export default ProductPage;