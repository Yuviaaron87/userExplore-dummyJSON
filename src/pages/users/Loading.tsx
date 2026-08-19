const Loading = () => {
    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
                <div
                    key={index}
                    className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
                >
                    <div className="flex items-center gap-4">
                        <div className="h-16 w-16 rounded-full bg-slate-200" />

                        <div className="flex-1">
                            <div className="h-4 w-32 rounded bg-slate-200" />
                            <div className="mt-2 h-3 w-24 rounded bg-slate-200" />
                        </div>
                    </div>

                    <div className="mt-6 h-3 w-full rounded bg-slate-200" />
                    <div className="mt-3 h-3 w-3/4 rounded bg-slate-200" />
                </div>
            ))}
        </div>
    );
};

export default Loading;