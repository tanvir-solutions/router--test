import { NavLink } from "react-router";


const Header = () => {
    return (
        <div>
            <h1 className="mt-10 text-3xl font-bold text-center">This is header</h1>
        <nav className="flex justify-center gap-2.5">
            <NavLink to={'/'}>Home</NavLink>
            <NavLink to={'/Users'}>Users</NavLink>
            <NavLink to={'/'}>deatiles</NavLink>
            <NavLink to={'/'}>suport</NavLink>
        </nav>
        </div>
    );
};

export default Header;