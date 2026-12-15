// src/components/Projects/Project/Project.jsx
/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import { MarkGithubIcon } from "@primer/octicons-react";
import { projectDemoUrl } from "../../../config/site.js";

const Project = ({ project, index }) => {
    const delay = index * 0.3;
    const projectHref = project.href ?? projectDemoUrl(project.demoSubdomain);

    const ProjectVariants = {
        show: {
            opacity: 1,
            translateY: 0,
            transition: {
                type: "spring",
                stiffness: 70,
                mass: 4,
                ease: "circOut",
                duration: 0.5,
                delay: delay,
            },
        },
        hidden: {
            opacity: 0,
            translateY: 300,
        },
    };

    return (
        <motion.div
            animate='show'
            initial='hidden'
            variants={ProjectVariants}
            whileHover={{
                scale: 1.05,
            }}
            whileTap={{
                scale: 0.95,
            }}
            className='project max-w-lg mx-auto mt-4 shadow-lg border rounded-3xl hover:shadow-xl'
            key={project.title}
        >
            {projectHref ? (
                <a
                    href={projectHref}
                    target={projectHref === "/" ? undefined : "_blank"}
                    rel={projectHref === "/" ? undefined : "noreferrer"}
                >
                    <img
                        src={project.img}
                        loading='lazy'
                        alt={project.title}
                        className='w-full h-52 rounded-t-3xl'
                    />
                    <div className="flex flex-col justify-between">
                        <div className='pt-2 ml-4 mr-4'>
                            <h3 className='text-xl text-gray-900'>{project.title}</h3>
                            <p className='text-gray-400 text-sm mt-1 h-56'>{project.desc}</p>
                        </div>
                    </div>
                </a>
            ) : (
                <div>
                    <img
                        src={project.img}
                        loading='lazy'
                        alt={project.title}
                        className='w-full h-52 rounded-t-3xl'
                    />
                    <div className='px-4 pt-2 text-sm text-gray-500'>Live demo coming soon</div>
                </div>
            )}
            <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} on GitHub`}
                className="flex min-h-14 w-full items-center justify-center gap-2 rounded-b-3xl border-t border-white/15 bg-blue-2 px-4 py-3 font-medium text-white transition-colors hover:bg-blue-1 hover:text-gray-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-cyan-100"
            >
                <MarkGithubIcon size={20} aria-hidden="true" />
                <span>View source</span>
            </a>
        </motion.div>
    );
};

export default Project;
