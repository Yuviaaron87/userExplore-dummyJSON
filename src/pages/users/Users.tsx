import { useEffect, useMemo, useState } from "react";

import UserCard from "./UserCard";
import SearchBar from "../../components/SearchBar";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

import { getUsers } from "../services/UserService";
import type { User } from "./types/user";

const Users = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getUsers();

            setUsers(data.users);
        } catch {
            setError("Unable to load users. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = useMemo(() => {
        const searchValue = search.toLowerCase().trim();

        if (!searchValue) {
            return users;
        }

        return users.filter((user) => {
            const fullName =
                `${user.firstName} ${user.lastName}`.toLowerCase();

            return (
                fullName.includes(searchValue) ||
                user.email.toLowerCase().includes(searchValue) ||
                user.username.toLowerCase().includes(searchValue)
            );
        });
    }, [users, search]);

    return (
        <section className="mx-auto max-w-7xl px-6 py-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                    <p className="text-sm font-semibold text-blue-600">
                        DIRECTORY
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-slate-900">
                        Users
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Browse and explore user profiles.
                    </p>
                </div>

                <SearchBar
                    value={search}
                    onChange={setSearch}
                />
            </div>

            <div className="mt-10">
                {loading && <Loading />}

                {!loading && error && (
                    <ErrorMessage
                        message={error}
                        onRetry={fetchUsers}
                    />
                )}

                {!loading && !error && filteredUsers.length === 0 && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
                        <h2 className="text-lg font-semibold text-slate-900">
                            No users found
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Try searching with a different name or email.
                        </p>
                    </div>
                )}

                {!loading && !error && filteredUsers.length > 0 && (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {filteredUsers.map((user) => (
                            <UserCard
                                key={user.id}
                                user={user}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Users;