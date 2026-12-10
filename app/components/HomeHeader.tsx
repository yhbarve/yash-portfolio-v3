import { connection } from "next/server";
import { Suspense } from "react";

async function CurrentDate() {
    await connection();

    const date = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
    });

    return <div className="date">{date}</div>;
}

export default function HomeHeader() {
    return (
        <div className="header flex justify-between items-between border-b border-[#dc2626] pb-4">
            <div className="myname">Yash Barve</div>
            <Suspense fallback={<div className="date">&nbsp;</div>}>
                <CurrentDate />
            </Suspense>
        </div>
    );
}
