import Watering from "./Watering";

export default function Footer() {
    return (
        <div className="relative px-2 mt-auto max-w-screen-md w-full mx-auto sm:pb-8 pb-4">
            <div
                data-theme-lock
                className="footer flex items-baseline justify-between gap-4 border-t-[0.5px] border-[var(--text-primary)] pt-2"
            >
                <div className="flex min-w-0 items-center gap-2">
                    ©2027 Yash Barve
                </div>
                <div className="flex shrink-0 items-baseline gap-3 text-secondary">
                    <Watering />
                </div>
            </div>
        </div>
    );
}