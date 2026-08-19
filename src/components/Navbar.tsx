import { NavLink } from "react-router";

import { ROUTES } from "../constants/route";

const Navbar = () => {
    return (
        <header className="border-b border-slate-200 bg-white">
            <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">
                <NavLink
                    to={ROUTES.HOME}
                    className="text-xl font-bold tracking-tight text-slate-900"
                >
                    User<span className="text-blue-600">Explorer</span>
                </NavLink>

                <div className="flex items-center gap-8">
                    <NavLink
                        to={ROUTES.HOME}
                        className={({ isActive }) =>
                            `text-sm font-medium transition ${
                                isActive
                                    ? "text-blue-600"
                                    : "text-slate-600 hover:text-blue-600"
                            }`
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to={ROUTES.USERS}
                        className={({ isActive }) =>
                            `text-sm font-medium transition ${
                                isActive
                                    ? "text-blue-600"
                                    : "text-slate-600 hover:text-blue-600"
                            }`
                        }
                    >
                        Users
                    </NavLink>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;