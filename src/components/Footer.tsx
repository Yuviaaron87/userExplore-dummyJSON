import { Link } from "react-router";

import { ROUTES } from "../constants/route";

const Footer = () => {
    return (
        <footer className="border-t border-slate-200 bg-white">
            <div className="mx-auto max-w-7xl px-6 py-12">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
                    {/* Brand */}
                    <div>
                        <Link
                            to={ROUTES.HOME}
                            className="inline-flex items-center gap-2"
                        >
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white">
                                U
                            </div>

                            <span className="text-lg font-bold tracking-tight text-slate-900">
                                User
                                <span className="text-blue-600">
                                    Explorer
                                </span>
                            </span>
                        </Link>

                        <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">
                            A modern user directory built with
                            React, TypeScript, Tailwind CSS and
                            Axios.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900">
                            Navigation
                        </h3>

                        <div className="mt-4 flex flex-col gap-3">
                            <Link
                                to={ROUTES.HOME}
                                className="w-fit text-sm text-slate-500 transition hover:text-blue-600"
                            >
                                Home
                            </Link>

                            <Link
                                to={ROUTES.USERS}
                                className="w-fit text-sm text-slate-500 transition hover:text-blue-600"
                            >
                                Users
                            </Link>
                        </div>
                    </div>

                    {/* Technology */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900">
                            Built With
                        </h3>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {[
                                "React",
                                "TypeScript",
                                "Tailwind CSS",
                                "Axios",
                            ].map((technology) => (
                                <span
                                    key={technology}
                                    className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                                >
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} UserExplorer.
                        All rights reserved.
                    </p>

                    <p className="text-sm text-slate-400">
                        Powered by DummyJSON
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;