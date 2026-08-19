import { Link } from "react-router";

import type { User } from "./types/user";
import { ROUTES } from "../../constants/route";

interface UserCardProps {
    user: User;
}

const UserCard = ({ user }: UserCardProps) => {
    return (
        <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center gap-4">
                <img
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="h-16 w-16 rounded-full object-cover"
                />

                <div>
                    <h2 className="font-semibold text-slate-900">
                        {user.firstName} {user.lastName}
                    </h2>

                    <p className="text-sm text-slate-500">
                        @{user.username}
                    </p>
                </div>
            </div>

            <div className="mt-5 space-y-3">
                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Email
                    </p>

                    <p className="mt-1 truncate text-sm text-slate-700">
                        {user.email}
                    </p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Company
                    </p>

                    <p className="mt-1 text-sm text-slate-700">
                        {user.company.name}
                    </p>
                </div>
            </div>

            <Link
                to={`${ROUTES.USERS}/${user.id}`}
                className="mt-5 block text-sm font-semibold text-blue-600 transition group-hover:text-blue-700"
            >
                View profile →
            </Link>
        </article>
    );
};

export default UserCard;