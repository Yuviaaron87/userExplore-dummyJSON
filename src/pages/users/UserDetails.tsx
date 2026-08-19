import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

import { getUserById } from "../services/UserService";

import type { User } from "./types/user";

import { ROUTES } from "../../constants/route";

const UserDetails = () => {
    const { id } = useParams();

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchUser = async () => {
        if (!id) {
            setError("User ID is missing.");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const data = await getUserById(Number(id));

            setUser(data);
        } catch {
            setError(
                "We couldn't load this user's details. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, [id]);

    if (loading) {
        return (
            <section className="min-h-screen px-6 py-12">
                <div className="mx-auto max-w-5xl">
                    <Loading />
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="min-h-screen px-6 py-12">
                <div className="mx-auto max-w-5xl">
                    <ErrorMessage
                        message={error}
                        onRetry={fetchUser}
                    />
                </div>
            </section>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <section className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-5xl px-6 py-12">
                <Link
                    to={ROUTES.USERS}
                    className="inline-flex items-center text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                >
                    ← Back to users
                </Link>

                <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                    {/* Profile Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-10 md:px-12">
                        <div className="flex flex-col items-center gap-6 md:flex-row">
                            <img
                                src={user.image}
                                alt={`${user.firstName} ${user.lastName}`}
                                className="h-28 w-28 rounded-full bg-white object-cover ring-4 ring-white/30"
                            />

                            <div className="text-center md:text-left">
                                <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-medium capitalize text-white">
                                    {user.role}
                                </span>

                                <h1 className="mt-3 text-3xl font-bold text-white">
                                    {user.firstName}{" "}
                                    {user.lastName}
                                </h1>

                                <p className="mt-2 text-blue-100">
                                    @{user.username}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Personal Information */}
                    <div className="p-8 md:p-12">
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">
                                Personal Information
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Basic information about this user.
                            </p>
                        </div>

                        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <InfoItem
                                label="Full Name"
                                value={`${user.firstName} ${user.lastName}`}
                            />

                            <InfoItem
                                label="Username"
                                value={`@${user.username}`}
                            />

                            <InfoItem
                                label="Email"
                                value={user.email}
                            />

                            <InfoItem
                                label="Phone"
                                value={user.phone}
                            />

                            <InfoItem
                                label="Age"
                                value={`${user.age} years`}
                            />

                            <InfoItem
                                label="Gender"
                                value={user.gender}
                            />

                            <InfoItem
                                label="Birth Date"
                                value={user.birthDate}
                            />

                            <InfoItem
                                label="University"
                                value={user.university}
                            />
                        </div>

                        {/* Company */}
                        <div className="mt-12 border-t border-slate-200 pt-10">
                            <h2 className="text-xl font-bold text-slate-900">
                                Professional Information
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Current company and professional details.
                            </p>

                            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <InfoItem
                                    label="Company"
                                    value={user.company.name}
                                />

                                <InfoItem
                                    label="Job Title"
                                    value={user.company.title}
                                />

                                <InfoItem
                                    label="Department"
                                    value={user.company.department}
                                />

                                <InfoItem
                                    label="Role"
                                    value={user.role}
                                />
                            </div>
                        </div>

                        {/* Address */}
                        <div className="mt-12 border-t border-slate-200 pt-10">
                            <h2 className="text-xl font-bold text-slate-900">
                                Address
                            </h2>

                            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <InfoItem
                                    label="Address"
                                    value={user.address.address}
                                />

                                <InfoItem
                                    label="City"
                                    value={user.address.city}
                                />

                                <InfoItem
                                    label="State"
                                    value={user.address.state}
                                />

                                <InfoItem
                                    label="Country"
                                    value={user.address.country}
                                />

                                <InfoItem
                                    label="Postal Code"
                                    value={user.address.postalCode}
                                />
                            </div>
                        </div>

                        {/* Additional Details */}
                        <div className="mt-12 border-t border-slate-200 pt-10">
                            <h2 className="text-xl font-bold text-slate-900">
                                Additional Details
                            </h2>

                            <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4">
                                <InfoItem
                                    label="Height"
                                    value={`${user.height} cm`}
                                />

                                <InfoItem
                                    label="Weight"
                                    value={`${user.weight} kg`}
                                />

                                <InfoItem
                                    label="Eye Color"
                                    value={user.eyeColor}
                                />

                                <InfoItem
                                    label="Blood Group"
                                    value={user.bloodGroup}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

interface InfoItemProps {
    label: string;
    value: string;
}

const InfoItem = ({
    label,
    value,
}: InfoItemProps) => {
    return (
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {label}
            </p>

            <p className="mt-1.5 break-words text-sm font-medium capitalize text-slate-800">
                {value}
            </p>
        </div>
    );
};

export default UserDetails;