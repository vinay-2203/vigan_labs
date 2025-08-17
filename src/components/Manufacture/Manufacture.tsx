import  { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Product = {
    id: string;
    title: string;
    specs: { label: string; value: string }[];
    img: string;
};

const products: Product[] = [
    {
        id: "1",
        title: "Spherical Joint",
        specs: [
            { label: "Material", value: "Steel, Stainless Steel" },
            { label: "Load Capacity", value: "Up to 10,000N" },
            { label: "Thread", value: "M8 to M3D" },
            { label: "Bearing Type", value: "Ball or Plain" },
        ],
        img: "https://images.unsplash.com/photo-1536124736607-11c2d3e2a988?w=500&auto=format&fit=crop&q=60",
    },
    {
        id: "2",
        title: "Mounting Plate",
        specs: [
            { label: "Material", value: "Steel, Aluminium" },
            { label: "Hole Diameter", value: "6 mm to 12 mm" },
            { label: "Vibration Damping", value: "Rubber Inserts" },
            { label: "Mounting Style", value: "Horizontal, Vertical" },
        ],
        img: "https://images.unsplash.com/photo-1611288870280-4a322b8ec7ec?w=500&auto=format&fit=crop&q=60",
    },
    {
        id: "3",
        title: "Multi-Pin Enclosure",
        specs: [
            { label: "Material", value: "Plastic, Metal" },
            { label: "Pin Count", value: "2 to 50+ Pins" },
            { label: "Waterproof Rating", value: "IP65/IP67" },
            { label: "Locking", value: "Screw or Clip" },
        ],
        img: "https://images.unsplash.com/photo-1663638964085-13ee056c0a2f?w=500&auto=format&fit=crop&q=60",
    },

    {
        id: "4",
        title: "Spherical Joint",
        specs: [
            { label: "Material", value: "Steel, Stainless Steel" },
            { label: "Load Capacity", value: "Up to 10,000N" },
            { label: "Thread", value: "M8 to M3D" },
            { label: "Bearing Type", value: "Ball or Plain" },
        ],
        img: "https://images.unsplash.com/photo-1536124736607-11c2d3e2a988?w=500&auto=format&fit=crop&q=60",
    },
    {
        id: "5",
        title: "Mounting Plate",
        specs: [
            { label: "Material", value: "Steel, Aluminium" },
            { label: "Hole Diameter", value: "6 mm to 12 mm" },
            { label: "Vibration Damping", value: "Rubber Inserts" },
            { label: "Mounting Style", value: "Horizontal, Vertical" },
        ],
        img: "https://images.unsplash.com/photo-1611288870280-4a322b8ec7ec?w=500&auto=format&fit=crop&q=60",
    },
    {
        id: "6",
        title: "Multi-Pin Enclosure",
        specs: [
            { label: "Material", value: "Plastic, Metal" },
            { label: "Pin Count", value: "2 to 50+ Pins" },
            { label: "Waterproof Rating", value: "IP65/IP67" },
            { label: "Locking", value: "Screw or Clip" },
        ],
        img: "https://images.unsplash.com/photo-1663638964085-13ee056c0a2f?w=500&auto=format&fit=crop&q=60",
    },
];

export default function PopularProductsBackground() {
    const [showFirst, setShowFirst] = useState(true);
    const [ref, inView] = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setShowFirst(false);
      }, 1500); // scroll hone ke 1.5 sec baad trigger
      return () => clearTimeout(timer);
    }
  }, [inView]);
    const firstSet = products.slice(0, 3);
    const secondSet = products.slice(3, 6);


    return (
        <section ref={ref} className="w-full bg-gray-50 py-16 px-6" id="manufacture">
            {/* Header */}
            <div className="max-w-screen-xl mx-auto text-center">
                <span className="inline-block mb-6 bg-blue-600 text-white px-3 py-1 rounded-md text-sm shadow-sm">
                    Manufacture
                </span>
                <div className="max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-6xl font-semilight text-black drop-shadow-1xl">
                        The Most Popular
                    </h2>
                    <h2 className="text-3xl md:text-6xl font-semilight text-black drop-shadow-1xl">
                       <span className="italic font-serif text-5xl font-extrabold 
  bg-gradient-to-r from-gray-200 via-gray-400 to-gray-400 
  bg-clip-text text-transparent inline-block">
  Details
</span> We Produce
                    </h2>
                </div>
            </div>

            {/* Cards */}
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4 mx-10">
                {[0, 1, 2].map((colIdx) => (
                    <div key={colIdx} className="relative h-[500px]">
                        <AnimatePresence mode="sync">
                            {(showFirst ? firstSet : secondSet)
                                .filter((_, idx) => idx === colIdx)
                                .map((product) => (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, y: 80, scale: 0.95, zIndex: 5 }}
                                        animate={{ opacity: 1, y: 0, scale: 1, zIndex: 10 }}
                                        exit={{ opacity: 0, y: -80, scale: 0.95, zIndex: 0 }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        className={`absolute inset-0 rounded-lg shadow flex flex-col overflow-hidden transition duration-300 hover:shadow-lg 
    ${product.id === "6" ? "bg-blue-100" : "bg-gray-100"}`}
                                    >
                                        {/* Four corner dots */}
                                        <span className="absolute w-2 h-2 bg-gray-600 rounded-full top-2 left-2"></span>
                                        <span className="absolute w-2 h-2 bg-gray-600 rounded-full top-2 right-2"></span>
                                        <span className="absolute w-2 h-2 bg-gray-600 rounded-full bottom-2 left-2"></span>
                                        <span className="absolute w-2 h-2 bg-gray-600 rounded-full bottom-2 right-2"></span>

                                        {/* Content */}
                                        <div className="p-4 mt-5 mx-4 flex-1">
                                            <p className="text-lg font-semibold ">{product.title}</p>
                                            <ArrowRight className="w-6 h-6 text-gray-600 absolute top-8 right-8" />
                                            <div className="border-b border-gray-300 my-3"></div>
                                            <div className="mt-6">
                                                {product.specs.map((spec, i) => (
                                                    <div className="flex mb-2 text-sm" key={i}>
                                                        <span className="text-gray-400">{spec.label}:</span>
                                                        <p className="mx-2 text-gray-700">{spec.value}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Image */}
                                        <div className="relative h-64 w-full">
                                            <img
                                                src={product.img}
                                                alt={product.title}
                                                className="absolute inset-0 w-full h-full object-contain rounded-lg transition duration-300"
                                            />
                                        </div>
                                    </motion.div>
                                ))}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </section>
    );
}

