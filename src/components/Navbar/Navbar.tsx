// import  { useState } from "react";
// import { FaAsterisk } from "react-icons/fa";

// const navLinks = [
//     { name: "Manufacture", href: "#" },
//     { name: "Tool Library", href: "" },
//     { name: "Get in touch", href: "#" },
// ];

// export default function Navbar() {
//     const [menuOpen, setMenuOpen] = useState(false);

//     return (
//         <nav className="w-full  border-gray-100 font-sans z-50 fixed top-0 left-0 bg-transparent" 
//             // style={{ fontFamily: "'Inter',sans-serif" }}
//         >
//             <div className="max-w-7xl mx-auto sm:px-6 px-4"> 
//                 <div className="flex items-center justify-between py-3"> 

//                     <div className="w-full  flex items-center space-x-2 text-black  select-none px-4">
//                         <FaAsterisk className="w-3 h-3" />
//                         <span>Forge</span>
//                     </div>
//                     <div className="">


//                     <div className="ml-8 text-xsl text-gray-700 select-none text-center"> <i className="fa-regular fa-flag"></i> Canada, Montreal</div> 
//                     </div>

//                     <div className="flex-1 ">
//                         <div className="px-4 flex items-center "> 
//                             <div className="hidden md:flex items-center space-x-8 "> 

//                                 {navLinks.map((link) => (
//                                     <a
//                                         key={link.name}
//                                         href={link.href}
//                                         className="text-black  underline underline-offset-2 decoration-1 hover:text-blue-600 transition" // CHANGED: added hover:text-blue-600
//                                     >
//                                         {link.name}
//                                     </a>
//                                 ))}


//                             </div>

//                         </div>

//                         {/* Mobile menu button */}
//                         <button
//                             onClick={() => setMenuOpen(!menuOpen)}
//                             aria-label="Toggle menu"
//                             className="ml-4 md:hidden text-gray-700 focus:outline-none"
//                         >
//                             <svg
//                                 viewBox="0 0 24 24"
//                                 width={28}
//                                 height={28}
//                                 fill="none"
//                                 stroke="currentColor"
//                                 strokeWidth="2"
//                                 strokeLinecap="round"
//                             >
//                                 {menuOpen ? ( // CHANGED: added toggle X icon
//                                     <path d="M6 18L18 6M6 6l12 12" />
//                                 ) : (
//                                     <>
//                                         <line x1="3" y1="6" x2="21" y2="6" />
//                                         <line x1="3" y1="12" x2="21" y2="12" />
//                                         <line x1="3" y1="18" x2="21" y2="18" />
//                                     </>
//                                 )}
//                             </svg>
//                         </button>
//                     </div>
//                      <div className=" text-end ">
//                                  Eng / <span className="underline">Fra</span>
//                              </div>   
//                 </div>
//             </div>

//             {/* Mobile Menu */}
//             {menuOpen && (
//                 <div className="md:hidden bg-white border-t border-gray-100">
//                     <div className="flex flex-col space-y-2 py-2 px-4 font-medium text-[15px]">
//                         {navLinks.map((link) => (
//                             <a
//                                 key={link.name}
//                                 href={link.href}
//                                 className="hover:underline text-black"
//                                 onClick={() => setMenuOpen(false)}
//                             >
//                                 {link.name}
//                             </a>
//                         ))}
//                     </div>
//                     <div className="px-4 pb-4 text-xs text-gray-700 select-none">
//                         Canada, Montreal
//                     </div>
//                 </div>
//             )}
//         </nav>
//     );
// }
import { useState } from "react";
import { FaAsterisk } from "react-icons/fa";

const navLinks = [
    { name: "Manufacture", href: "#manufacture" },
    { name: "Tool Library", href: "/" },
    { name: "Get in touch", href: "/" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const handleScroll = (id: string) => {
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <nav className="w-full border-gray-100 font-sans z-50 fixed top-0 left-0 bg-transparent">
            <div className="w-full px-4 sm:px-6">
                <div className="grid grid-cols-4 items-center py-3">

                    {/* Forge Logo (bilkul left) */}
                    <div className="flex items-center space-x-2 text-black select-none">
                        <FaAsterisk className="w-3 h-3" />
                        <span>Forge</span>
                    </div>

                    {/* Canada, Montreal (600px baad) */}
                    <div className="text-xs text-gray-700 select-none flex-[0.3] text-center">
                        <p className="ml-8  text-sm text-gray-900 select-none text-center"><i className="fa-regular fa-flag"></i> Canada, Montreal</p>
                    </div>

                    {/* Links (Canada se 400px baad) */}
                    <div className="hidden md:flex items-center justify-center space-x-8 flex-[0.3]">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    const section = document.querySelector(link.href);
                                    section?.scrollIntoView({ behavior: "smooth" });
                                }}
                                className="text-black underline underline-offset-2 decoration-1 hover:text-blue-600 transition"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* Language (bilkul right end) */}
                    <div className="absolute right-4 text-end">
                        Eng / <span className="underline">Fra</span>
                    </div>

                    {/* Mobile Menu Button (sirf chhote screens pe) */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                        className="ml-4 md:hidden text-gray-700 focus:outline-none absolute right-4"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width={28}
                            height={28}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        >
                            {menuOpen ? (
                                <path d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <>
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <line x1="3" y1="12" x2="21" y2="12" />
                                    <line x1="3" y1="18" x2="21" y2="18" />
                                </>
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="flex flex-col space-y-2 py-2 px-4 font-medium text-[15px]">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="hover:underline text-black"
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                    <div className="px-4 pb-4 text-xs text-gray-700 select-none">
                        Canada, Montreal
                    </div>
                </div>
            )}
        </nav>
    );
}

