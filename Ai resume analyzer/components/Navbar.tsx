import { Link } from "react-router"

const Navbar = () => {
    return (
        <nav className="navbar">
            <Link to="/">
                <p className="text-gradient text-2xl font-semibold">
                    RESUMIND
                </p>

            </Link>
            <Link to="/upload" className="primary-button w-fit">
                Upload your Resume
            </Link>


        </nav>
    )
}

export default Navbar