import React from 'react';
import { Link } from 'react-router-dom';

function NavBar() {
    return (
            <nav class="navbar navbar-expand-lg border-bottom py-1">
                <div class="container-fluid" >
                    <Link class="navbar-brand" to="/">
                        <img src='media/images/zentra-logo.svg' alt="Logo" style={{width:"80%"}} />
                    </Link>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
                        
                            <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li class="nav-item">
                                <Link class="nav-link active" aria-current="page" to="/signup">
                                    Signup
                                </Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link active" to="/about">
                                    About
                                </Link>
                            </li>
                            <li class="nav-item dropdown">
                                <Link class="nav-link active dropdown-toggle" to="/products" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Products
                                </Link>
                                <ul class="dropdown-menu">
                                    <li><Link class="dropdown-item" to="/products">Technology</Link></li>
                                    <li><Link class="dropdown-item" to="/products">Financial Services</Link></li>
                                    <li><hr class="dropdown-divider" /></li>
                                    <li><Link class="dropdown-item" to="/products">Commodity Trading</Link></li>
                                </ul>
                        
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link active" to="/pricing">
                                    Pricing
                                </Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link active" to="/support">
                                    Support
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
    );
}

export default NavBar;