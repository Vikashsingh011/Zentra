import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
    return ( 
        <div className='container mt-5'>
            <div className='row text-center'>   
                <h1>404 Not Found</h1>
                <p>The page you are looking for does not exist.</p>
                
                <Link to="/" className='btn btn-primary w-auto mx-auto mt-2'>Go Home</Link>
            </div>
        </div>
     );
}

export default NotFound;