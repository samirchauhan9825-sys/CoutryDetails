import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <>
            {/* header section strats */}
            <header className="header_section long_section px-0">
                <nav className="navbar navbar-expand-lg custom_nav-container ">
                    <a className="navbar-brand" href="index.html">
                        <span>
                            Edgecut
                        </span>
                    </a>
                    <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className> </span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <div className="d-flex mx-auto flex-column flex-lg-row align-items-center">
                            <ul className="navbar-nav  ">
                                <li className="nav-item active">
                                    <Link className="nav-link" to="/">Home <span className="sr-only">(current)</span></Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/about"> About</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/contact">Contact Us</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/countries">Countries</Link>
                                </li>
                                <li className='nav-item'>
                                    <Link className='nav-link' to="/universities">Universites</Link>
                                </li>
                            </ul>
                        </div>
                        <div className="quote_btn-container">
                            <a>
                                <span>
                                    Login
                                </span>
                                <i className="fa fa-user" aria-hidden="true" />
                            </a>
                            <form className="form-inline">
                                <button className="btn  my-2 my-sm-0 nav_search-btn" type="submit">
                                    
                                </button>
                            </form>
                        </div>
                    </div>
                </nav>
            </header>
            {/* end header section */}
        </>
    )
}

export default Header