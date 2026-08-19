import { Link } from "react-router";

import { ROUTES } from "../../constants/route";

const Home = () => {
    return (
        <section className="min-h-[calc(100vh-72px)]">
            <div className="mx-auto max-w-7xl px-6 py-20">
                <div className="max-w-3xl">
                    <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
                        React + TypeScript + Axios
                    </span>

                    <h1 className="mt-6 text-5xl font-bold tracking-tight text-slate-900 md:text-6xl">
                        Explore users with a
                        <span className="text-blue-600">
                            {" "}modern interface.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                        A clean frontend application built with React,
                        TypeScript, Tailwind CSS and Axios using the
                        DummyJSON Users API.
                    </p>

                    <div className="mt-8 flex gap-4">
                        <Link
                            to={ROUTES.USERS}
                            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                            Explore Users
                        </Link>

                        <button
                            className="rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;