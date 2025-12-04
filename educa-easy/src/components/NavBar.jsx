import {Link} from "react-router-dom"; 
import '../css/NavBar.css';

function NavBar () {
    return <nav className="navbar">
        <div className="navbar-logo">
            <Link to="/">EducaEasy</Link>
        </div>
        <div className="navbar-links">
            <Link to="/courses">Courses</Link>
            <Link to="/mundotech">Mundo Tech</Link>
        </div>
        <div className="navbar-login">
            <Link to="/login">Login</Link>
        </div>
    </nav>
}

export default NavBar