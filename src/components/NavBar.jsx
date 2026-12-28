import { Link, NavLink } from "react-router-dom";

export default function NavBar(){
    return(
          <nav className="navbar navbar-expand-md">
            <div className="container">
            <div className="hotline">
                <Link className="navbar-brand" to="/" >Fur Essentials</Link>
                <span><a>📞Hotline </a><Link className="phone" to="tel:+254 713 666845">+254 713 666845</Link></span>
            </div>
            <button className="navbar-toggler" type="button"
                    data-bs-toggle="collapse" data-bs-target="#mainNav"
                    aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="mainNav">
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/">Home</NavLink>
                        <NavLink className="nav-link" to="/services">Services</NavLink>
                        <NavLink className="nav-link" to="/store">Store</NavLink>
                        <NavLink className="nav-link" to="/about">About</NavLink>
                    </li>
                </ul>
            </div>
            </div>
        </nav>
    )
}