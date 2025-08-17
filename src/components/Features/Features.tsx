import { useState,ReactNode } from "react";
import { Settings, Cog, User, ArrowRight } from "lucide-react";
import "./Feature.css";

type Feature = {
  id: string;
  label: string;
  icon: ReactNode;
  image: string;
};

export default function Features() {
  const features: Feature[] = [
    {
      id: "01.",
      label: "Custom Brackets",
      icon: <Settings className="w-5 h-5" />,
      image: "https://images.pexels.com/photos/357453/pexels-photo-357453.jpeg",
    },
    {
      id: "02.",
      label: "Steel Adapters",
      icon: <Cog className="w-5 h-5" />,
      image: "https://images.pexels.com/photos/259958/pexels-photo-259958.jpeg",
    },
    {
      id: "03.",
      label: "Motor Mounts",
      icon: <Settings className="w-5 h-5" />,
      image: "https://images.pexels.com/photos/5583089/pexels-photo-5583089.jpeg",
    },
    {
      id: "04.",
      label: "Enclosures",
      icon: <User className="w-5 h-5" />,
      image: "https://images.pexels.com/photos/4480533/pexels-photo-4480533.jpeg",
    },
  ];

  const [hoverIndex, setHoverIndex] = useState<number>(0);

  return (
    <section className="w-full bg-gray-50 py-16 px-6 relative">
      <div className="features-container grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* LEFT SIDE (9 columns) */}
        <div className="md:col-span-9 relative space-y-6">
          {/* About Button */}
          <div className="absolute -top-5 left-1">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-[4px] shadow hover:bg-gray-800 transition">
              ᛫ About ᛫
            </button>
          </div>

          {/* Heading */}
          <div className="mt-16">
            <h1 className="text-4xl md:text-6xl font-semilight text-black drop-shadow-2xl">
              Revolutionizing
            </h1>
            <h1 className="text-4xl md:text-6xl font-semilight text-black drop-shadow-2xl">
              Manufacturing with
            </h1>
            <h1 className="text-4xl md:text-6xl font-semilight text-black drop-shadow-2xl">
              Speed and{" "}
              <span
                className="italic font-serif text-6xl font-extrabold 
                  bg-gradient-to-r from-gray-200 via-gray-400 to-gray-400 
                  bg-clip-text text-transparent inline-block"
              >
                Precision
              </span>
            </h1>
          </div>

          {/* Features List */}
          <div className="mt-8 flex flex-col">
            {features.map((item, index) => {
              const isActive = hoverIndex === index;

              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setHoverIndex(index)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg border-b transition 
                    bg-white border-gray-300 hover:border-blue-600`}
                >
                  {/* Number ya Arrow */}
                  <span
                    className={`w-4 flex justify-center ${
                      isActive ? "text-blue-600" : "text-gray-500"
                    }`}
                  >
                    {isActive ? (
                      <ArrowRight className="w-4 h-5" />
                    ) : (
                      item.id
                    )}
                  </span>

                  {/* Label */}
                  <span
                    className={`flex-1 ml-4 text-lg font-medium text-start ${
                      isActive ? "text-blue-600" : "text-gray-800"
                    }`}
                  >
                    {item.label}
                  </span>

                  {/* Right Icon */}
                  <span
                    className={`${
                      isActive ? "text-blue-600" : "text-gray-600"
                    }`}
                  >
                    {item.icon}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Image Preview */}
          <div className="mt-6 border rounded-lg flex justify-center items-center bg-white h-48">
            <img
              src={features[hoverIndex].image}
              alt={features[hoverIndex].label}
              className="rounded-lg object-cover w-full h-full"
            />
          </div>
        </div>

        {/* RIGHT SIDE (3 columns) */}
        <div className="md:col-span-3 right-card-wrapper mt-16">
          <aside className=" absolute right-0 w-86 bg-white shadow-md p-6">
            {/* profile row */}
            <div className="flex items-center gap-4 mb-3">
              <img
                src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=100"
                alt="Ayrton Senna"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h4 className="text-sm font-semibold text-gray-900 leading-tight">
                  Ayrton Senna
                </h4>
                <div className="text-xsl text-gray-400">
                  CEO &amp; Senior Partner at Forge
                </div>
              </div>
            </div>

            {/* body paragraphs */}
            <div className="text-sm text-black leading-relaxed">
              <p className="">
                At Forge, we believe that getting custom CNC parts should be
                fast, reliable, and effortless. That’s why we built a fully
                streamlined platform that turns your CAD files into
                production-ready parts—delivered in as fast as one day. Whether
                you're prototyping or scaling, we remove the friction from
                manufacturing so you can focus on building what matters.
              </p>

              <p className="mt-3 text-sm text-black leading-relaxed">
                We operate high-performance CNC machines backed by in-house
                automation and a trusted supplier network. From one-off
                prototypes to small production runs, our system is built to
                deliver precise, high-quality parts with speed. You can also
                reserve your own dedicated CNC machine through our RM (Reserved
                Machines) offering—your own production line, without the
                overhead.
              </p>
            </div>
            <br></br>
             <br></br>
              <br></br>

            {/* footer note */}
            <div className="mt-6 text-[11px] leading-[14px] text-gray-900 uppercase tracking-normal pr-20">
              Every detail matters — we craft each part with care, accuracy, and
              a finish that feels just right.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
