import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, useGLTF } from "@react-three/drei";
import modelPath from "../../assets/Models/landing_page_motor.glb";
import envPath from "../../assets/textures/forest.exr";

import { JSX } from "react";
import { GLTF } from "three/examples/jsm/loaders/GLTFLoader";
import * as THREE from "three";

type GLTFResult = GLTF & {
    scene: THREE.Group; // scene ka type specify kar do
    nodes: Record<string, THREE.Object3D>;
    materials: Record<string, THREE.Material>;
};



function Model() {
    const { scene } = useGLTF(modelPath) as unknown as GLTFResult;
    return (
        <primitive
            object={scene}
            scale={0.9} // motor thodi chhoti
            position={[0, -0.5, 0]} // neeche adjust kiya taaki upar space mile
        />
    );
}

export default function Hero(): JSX.Element {
    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* 3D Background */}
            <Canvas camera={{ position: [0, 1, 7], fov: 45 }}>
                <ambientLight intensity={1.5} />
                <directionalLight position={[10, 10, 10]} intensity={2} castShadow />
                <Model />
                <Environment files={envPath} background />
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.2} />
            </Canvas>
            <div className="absolute top-25 inset-x-0 flex flex-col items-center text-center px-6">
                {/* Heading */}                <h1 className="text-4xl md:text-6xl font-semilight text-white drop-shadow-2xl leading-snug">
                    Precision  <span className="italic font-serif text-6xl font-extrabold 
  bg-gradient-to-r from-gray-200 via-white to-gray-400 
  bg-clip-text text-transparent inline-block">
                        CNC
                    </span> Parts

                </h1>

                <h1 className="text-3xl md:text-6xl font-semilight text-white drop-shadow-1xl ">Shipped as Fast as</h1>
                <h1 className="text-3xl md:text-6xl font-semilight text-white drop-shadow-2xl leading-snug">Tomorrow</h1>


            </div>


            {/* Overlay Content */}
            {/* Bottom Left */}
            <div className="absolute bottom-[3%] left-4 text-white text-start text-sm">
                <p>12+ YEARS OF DELIVERING</p>
                <p>PERFECT DETAILS</p>
            </div>

            {/* Bottom Center */}
            <div className="absolute bottom-[3%] left-1/2 transform -translate-x-1/2 text-center mx-5">
                <p className="text-white text-sm sm:text-base md:text-lg font-exo">
                    Upload your CAD file, and we'll take care
                </p>
                <p className="text-white text-sm sm:text-base md:text-lg font-exo">
                    of machining, finishing, and shipping--accurate
                </p>
                <p className="text-white sm:text-base md:text-lg font-exo">
                    parts delivered fast, no stress
                </p>
                <button className="flex items-center text-xs mt-2 mx-10 gap-2 px-6 py-3 w-86 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-[4px] shadow-lg transition">
                    <span className="h-4 w-5">➞</span>
                    <p className="text-xs font-semilight">UPLOAD YOUR DESIGN</p>
                    <div className=" ml-25"><span>🔩</span></div>
                    
                </button>
            </div>

            {/* Bottom Right */}
            <div className="absolute bottom-[3%] right-6 text-white text-sm text-end font-exo">
                <p>OVER 100,000 PARTS</p>
                <p>MANUFACTURED ANNUALLY</p>
            </div>



            {/* Gradient Overlay */}
            < div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-transparent pointer-events-none" />
        </section >
    );
}