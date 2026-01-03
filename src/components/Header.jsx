import { Link } from "react-router-dom";
import '../components/HeaderCSS.css'
const Header = () => {
    return (<>
        <header className="header">
            <h2 className="logo">MeuApp</h2>

            <nav>
                <ul className="nav-list">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>
            </nav>
        </header>

    </>);
}

export default Header;