import { Link } from "react-router";

import { ROUTES } from "../../constants/route";

const NotFound = () => {
    return (
        <section className="flex min-h-screen items-center justify-center px-6">
            <div className="text-center">
                <p className="text-6xl font-bold text-blue-600">
                    404
                </p>

                <h1 className="mt-4 text-2xl font-bold text-slate-900">
                    Page not found
                </h1>

                <p className="mt-2 text-slate-500">
                    The page you're looking for doesn't exist.
                </p>

                <Link
                    to={ROUTES.HOME}
                    className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    Back Home
                </Link>
            </div>
        </section>
    );
};

export default NotFound;