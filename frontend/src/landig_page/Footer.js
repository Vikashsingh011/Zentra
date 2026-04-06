import React from 'react';

function Footer() {
    return ( 

<div className='border-top mt-5' style={{backgroundColor:"rgb(250,250,250)", width:"100%"}}>
        <div className='container'> 
            <div className='row mt-5'>
                <div className='col'>
                    <img src='media/images/zentra-logo.svg' alt="Logo" style={{width:"45%"}} />
                    <p> &copy; 2026 Zentra. All rights reserved.</p>
                    <div className='d-flex gap-3'>
                        <a href='#'><i class="fa-brands fa-instagram"></i></a>
                        <a href='#'><i class="fa-brands fa-twitter"></i></a>
                        <a href='#'><i class="fa-brands fa-linkedin"></i></a>
                        <a href='#'><i class="fa-brands fa-facebook"></i></a>
                    </div>
                </div>
                <div className='col d-flex flex-column gap-3'>
                    <p> Company</p>
                    <a className='footer-link' href='#'>About Us</a>
                    <a className='footer-link' href='#'>Careers</a>
                    <a className='footer-link' href='#'>Pricing</a>
                    <a className='footer-link' href='#'>Blog</a>
                    <a className='footer-link' href='#'>Press & Media</a>
                    <a className='footer-link' href='#'>Zentra.tech</a>
                    <a className='footer-link' href='#'>Zentra cares</a>
                     
                </div>
                <div className='col d-flex flex-column gap-3'>
                    <p >Account</p>
                    <a className='footer-link' href='#'>My Account</a>
                    <a className='footer-link' href='#'>Sign In</a>
                    <a className='footer-link' href='#'>Open Account</a>
                    <a className='footer-link' href='#'>Fund transfer</a>
                    <a className='footer-link' href='#'>50 days challenge</a>
                </div>
                <div className='col d-flex flex-column gap-3'>
                    <p>Support</p>
                    <a className='footer-link' href='#'>Contact Us</a>
                    <a className='footer-link' href='#'>FAQs</a>
                    <a className='footer-link' href='#'>Downloads</a>
                    <a className='footer-link' href='#'>Zentra API</a>
                    <a className='footer-link' href='#'>Zentra API Documentation</a>
                </div>
            </div>
            <div className='mt-5 text-muted' style={{fontSize:"14px"}}>
            <p> Zentra is a modern financial dashboard designed to simplify how you track income, manage expenses, and gain meaningful insights. With a clean interface and powerful tools, it helps you stay in control of your finances with ease and clarity.</p>
            <p>Disclaimer: Zentra is a financial dashboard designed to provide users with insights and tools to manage their finances effectively. It is not a financial advisor and does not offer personalized financial advice. Users should consult with a qualified financial professional before making any financial decisions based on the information provided by Zentra. The platform is intended for informational purposes only and should not be considered a substitute for professional financial guidance.</p>
            <p>Privacy Policy: At Zentra, we are committed to protecting your privacy. We collect and use your personal information solely for the purpose of providing and improving our financial dashboard services. We do not sell or share your information with third parties without your consent, except as required by law. For more details on how we handle your data, please refer to our Privacy Policy.</p>
            </div>
        </div>
        </div>

     );
}

export default Footer;