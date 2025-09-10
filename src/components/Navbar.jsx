export default function Navbar() {
    return(
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                {/* Left side website title */}
                <a className="navbar-brand" href="#">EMS Website</a>
                {/* Right side website title */}
                <div>
                    <ul className="navbar-nav me-auto md-2 mb-lg-0">
                        <li className="nav-item">
                            <a className="nav-link active" href="#">Home</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}