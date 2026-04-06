import React from 'react';

function CreateTickets() {
    return ( 
        <>
        <div className='container'> 
            <div className='row p-5 mt-5 text-center'>
                <h1 className='fs-2 '>Create Support Ticket select a category</h1>
            
            <div className='col-4  d-flex flex-column gap-3 p-5 mt-2'>
                <h4 className='fs-5 text-muted text-start'><i class="fa-solid fa-circle-user"></i>Account</h4>
                <a className='text-start' href='#' style={{textDecoration:"none"}}>My Account</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Sign In</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Open Account</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Fund transfer</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>50 days challenge</a>
            </div>
             <div className='col-4  d-flex flex-column gap-3 p-5 mt-2'>
                <h4 className='fs-5 text-muted text-start'><i class="fa-solid fa-circle-plus"></i>Products</h4>
                <a className='text-start' href='#' style={{textDecoration:"none"}}>Product Information</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Signal</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Orders</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Feedback</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Transfer and Withdrawal</a>
            </div>
             <div className='col-4 d-flex flex-column gap-3 p-5 mt-2 text-center'>
                <h4 className='fs-5  text-muted text-start'><i class="fa-solid fa-circle-question"></i>General</h4>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>General Inquiry</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Technical Support</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Feature Request</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Report a Bug</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Track your ticket</a>
            </div>

            <div className='col-4  d-flex flex-column gap-3 p-5 mt-2'>
                <h4 className='fs-5 text-muted text-start'><i class="fa-solid fa-circle-dollar-to-slot"></i>Funds</h4>
                <a className='text-start' href='#' style={{textDecoration:"none"}}>Adding Funds</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Withdrawing Funds</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Fund Transfer</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Fund Collateral</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>50 days challenge</a>
            </div>
             <div className='col-4  d-flex flex-column gap-3 p-5 mt-2'>
                <h4 className='fs-5 text-muted text-start'><i class="fa-regular fa-circle-user"></i> Your Zentra Account</h4>
                <a className='text-start' href='#' style={{textDecoration:"none"}}>Web and Mobile</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Trading FAQs</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Orders</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Feedback</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Transfer and Withdrawal</a>
            </div>
             <div className='col-4 d-flex flex-column gap-3 p-5 mt-2 text-center'>
                <h4 className='fs-5  text-muted text-start'><i class="fa-solid fa-caret-down"></i>Support</h4>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Contact Us</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Help Center</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Customer Support</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Report a Bug</a>
                    <a className='text-start' href='#' style={{textDecoration:"none"}}>Career Opportunities</a>
            </div>
            </div>
        </div>

        </>
     );
}

export default CreateTickets;