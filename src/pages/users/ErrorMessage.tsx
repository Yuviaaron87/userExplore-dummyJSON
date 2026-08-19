interface ErrorMessageProps {
    message: string;
    onRetry?: () => void;
}

const ErrorMessage = ({
    message,
    onRetry,
}: ErrorMessageProps) => {
    return (
        <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
            <h2 className="text-lg font-semibold text-red-700">
                Something went wrong
            </h2>

            <p className="mt-2 text-sm text-red-600">
                {message}
            </p>

            {onRetry && (
                <button
                    onClick={onRetry}
                    className="mt-5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                    Try Again
                </button>
            )}
        </div>
    );
};

export default ErrorMessage;