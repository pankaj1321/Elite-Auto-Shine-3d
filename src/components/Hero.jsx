import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Model as SportsLite } from './Sports_lite';
import { Model as BmwE38Cyberbody } from './Bmw_e38_cyberbody';
import { Model as Jaguar_xj220_1991 } from './Jaguar_xj220_1991';

const cars = [
  { 
    name: 'Sports Car', 
    Component: SportsLite, 
    // Adjusted scale and lowered position to match the ground
   
  },
  { 
    name: 'BMW E38 Cyberbody', 
    Component: BmwE38Cyberbody, 
    scale: 2, 
    // Lowered position to match the ground
    position: [0, -1.5, 0] 
  },
  { 
    name: 'Jaguar XJ220 1991', 
    Component: Jaguar_xj220_1991, 
    scale: 2, 
    // Lowered position to match the ground
    position: [0, -1.5, 0] 
  },
];

const Hero = () => {
    const [selectedCar, setSelectedCar] = useState('Sports Car');

    return (
        <section id='hero' className="h-screen w-full flex flex-col justify-between bg-gray-900 relative">
            <div
                className="absolute inset-0 bg-cover bg-center opacity-20"
                style={{ backgroundImage: "url('https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')" }}
            ></div>
            <motion.div
                className="absolute top-0 left-0 right-0 p-8 text-center z-20"
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-wider" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
                    Elite Auto Shine
                </h1>
            </motion.div>

            <div className="flex-grow flex items-center justify-center relative z-10 pt-20">
                <Canvas dpr={[1, 2]} shadows camera={{ position: [4, 1, 8], fov: 50 }}>
                    <Suspense fallback={null}>
                        {/* --- NEW SCENE SETUP --- */}

                        {/* Basic lighting for the whole scene */}
                        <ambientLight intensity={0.5} />
                        {/* A directional light to create shadows, like the sun */}
                        <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />

                        {/* Environment for realistic reflections on the car */}
                        <Environment preset="city" />

                        {/* The logic for showing and hiding cars is the same */}
                        {cars.map(({ name, Component, scale, position }) => (
                            <group
                                key={name}
                                visible={selectedCar === name}
                                scale={scale}
                                position={position}
                            >
                                <Component />
                            </group>
                        ))}

                        {/* A soft shadow on the ground below the car */}
                        <ContactShadows
                            position={[0, -1.5, 0]}
                            opacity={0.75}
                            scale={20}
                            blur={1}
                            far={2}
                        />

                    </Suspense>
                    <OrbitControls autoRotate enableZoom={false} autoRotateSpeed={1.0} />
                </Canvas>
            </div>

            <motion.div
                className="flex justify-center items-center flex-wrap gap-4 relative z-10 p-4 mb-4"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                {cars.map((car) => (
                    <motion.button
                        key={car.name}
                        className={`py-2 px-5 rounded-md font-semibold transition-colors duration-300 ${selectedCar === car.name ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                        onClick={() => setSelectedCar(car.name)}
                    >
                        {car.name}
                    </motion.button>
                ))}
            </motion.div>
        </section>
    );
};

export default Hero;