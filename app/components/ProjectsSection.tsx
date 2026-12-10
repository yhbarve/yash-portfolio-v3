export default function ProjectsSection() {
    return (
        <div className="header sm:grid sm:grid-cols-5 sm:pt-12 pt-8">
            <div className="myname sm:col-span-1 text-gray-400">Projects</div>
            <div className="work-list sm:col-span-4 flex flex-col gap-2 pt-2 sm:pt-0">
                <div className="flex justify-between">
                    <div className="work-item-left flex flex-col sm:flex-row cursor-pointer">
                        <div className="work-item-title">Work Item 1</div>
                        <div className="work-item-description text-gray-400 hover:text-black transition-colors duration-300"><span className="hidden sm:inline">,</span> Work Item 1 Description</div>
                    </div>
                    <div className="work-item-right text-gray-400">2026 — 2025</div>
                </div>
                <div className="flex justify-between">
                    <div className="work-item-left flex flex-col sm:flex-row cursor-pointer">
                        <div className="work-item-title">Work Item 1</div>
                        <div className="work-item-description text-gray-400 hover:text-black transition-colors duration-300"><span className="hidden sm:inline">,</span> Work 1 adf</div>
                    </div>  
                    <div className="work-item-right text-gray-400">2026 — Present</div>
                </div>
                <div className="flex justify-between">
                    <div className="work-item-left flex flex-col sm:flex-row cursor-pointer">
                        <div className="work-item-title">Work Item 1</div>
                        <div className="work-item-description text-gray-400 hover:text-black transition-colors duration-300"><span className="hidden sm:inline">,</span> Work Item 1 Description</div>
                    </div>
                    <div className="work-item-right text-gray-400">2026 — Present</div>
                </div>
                <div className="flex justify-between">
                    <div className="work-item-left flex flex-col sm:flex-row cursor-pointer">
                        <div className="work-item-title">Work Item 1</div>
                        <div className="work-item-description text-gray-400 hover:text-black transition-colors duration-300"><span className="hidden sm:inline">,</span> Work Item 1 Description</div>
                    </div>
                    <div className="work-item-right text-gray-400">2026 — Present</div>
                </div>
            </div>
        </div>
    );
}