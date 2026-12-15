// src/components/Navbar/Navbar.jsx
/* eslint-disable react/prop-types */
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import NavItem from './NavItem';

const Navbar = (props) => {
    const [showSidebar, setShowSidebar] = useState(false);

    const navLinks = props.navLinks || {};

    const linkContainer = {
        initial: {},
        animate: {
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const linkVariants = {
        initial: {
            opacity: 0,
            scale: 0,
            y: -50
        },
        animate: {
           opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.3
            }
        }
    };

    return (
        <div className="bg-neutral-3 border-b w-full ">
        <nav className="md:container mx-auto md:static md:text-sm md:border-b-blue-400">
            <div className="items-center px-4 max-w-screen-xl mx-auto md:flex md:px-8">
                <div className="flex items-center justify-between py-3 md:py-5 md:block z-50">
                    <motion.div
                        initial={{
                            scale: 0,
                            opacity: 0,
                            y: -50
                        }}
                        animate={{
                            scale: 1,
                            opacity: 1,
                            y: 0,
                            transition: {
                                duration: 0.3
                            }
                        }}
                        whileHover={{ scale: 1.2 }} 
                        whileTap={{ scale: 0.90 }}
                    >
                        <Link to="/">
                            <img
                                src="/images/logo1a.svg"
                                width={120}
                                height={50}
                                alt="DNM logo"
                                className="z-50"
                            />
                        </Link>
                    </motion.div>
                    <div className="md:hidden">
                        <motion.button
                            type="button"
                            aria-label={showSidebar ? "Close navigation" : "Open navigation"}
                            aria-expanded={showSidebar}
                            aria-controls="primary-navigation"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }} 
                            className="text-gray-500 hover:text-blue-2" 
                            onClick={() => setShowSidebar(!showSidebar)}
                        >
                            {
                                showSidebar ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                    </svg>
                                )
                            }
                        </motion.button>
                    </div>
                </div>
                <div className={`flex-1 pb-3 mt-8 text-blue-1 md:block md:pb-4 md:mt-4 ${showSidebar ? 'block' : 'hidden'}`}>
                    <motion.ul
                        id="primary-navigation"
                        variants={linkContainer}
                        initial="initial"
                        animate="animate"
                        className="flex flex-col items-center gap-6 md:flex-row md:justify-end"
                    >
                        {
                            navLinks.map((link, i) => (
                                <motion.li
                                    key={i}
                                    custom={i}
                                    variants={linkVariants}                                   
                                >
                                    <NavItem link={link} />
                                </motion.li>
                            ))
                        }
                    </motion.ul>
                </div>
            </div>
        </nav>
        </div>
    );
}

export default Navbar;
