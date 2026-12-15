import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

import projectsList from "@components/Projects/projectsList";

const featuredProjects = projectsList.filter((project) => project.featuredSummary);

const Hero = () => {
    const reduceMotion = useReducedMotion();

    return (
        <main className="bg-gray-900 text-gray-100">
            <section className="relative isolate overflow-hidden border-b border-white/10">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-40 -top-52 h-[34rem] w-[34rem] rounded-full bg-blue-2/20 blur-[120px]"
                />
                <div className="relative mx-auto grid max-w-screen-xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-12 lg:py-32">
                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.45 }}
                        className="max-w-2xl"
                    >
                        <p className="mb-5 font-mono text-sm font-medium uppercase tracking-[0.18em] text-cyan-300">
                            Applications Developer
                        </p>
                        <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                            I build useful software across the stack.
                        </h1>
                        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
                            I&apos;m Daniel Myers. My work spans React interfaces and
                            .NET applications, with a focus on clear user flows and
                            dependable data.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-3">
                            <Link
                                to="/projects"
                                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-cyan-300 px-5 font-semibold text-gray-950 transition hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
                            >
                                Explore selected work
                            </Link>
                            <Link
                                to="/about"
                                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/20 px-5 font-semibold text-white transition hover:border-white/50 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
                            >
                                About me
                            </Link>
                        </div>

                        <ul className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-400" aria-label="Core technologies">
                            <li>React</li>
                            <li aria-hidden="true" className="text-cyan-400">/</li>
                            <li>.NET</li>
                            <li aria-hidden="true" className="text-cyan-400">/</li>
                            <li>SQL</li>
                        </ul>
                    </motion.div>

                    <aside aria-label="Developer snapshot" className="mx-auto w-full max-w-xl lg:ml-auto">
                        <div className="overflow-hidden rounded-2xl border border-white/15 bg-gray-950/90 shadow-2xl shadow-black/30 ring-1 ring-white/5">
                            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
                                <div aria-hidden="true" className="flex gap-1.5">
                                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/80" />
                                </div>
                                <p className="font-mono text-xs text-gray-400">
                                    <span aria-hidden="true"></span> ~/portfolio
                                </p>
                                <span className="ml-auto rounded-full border border-cyan-300/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-200">
                                    FiraCode Nerd Font
                                </span>
                            </div>
                            <div className="flex flex-col gap-5 p-5 font-mono text-sm leading-6 sm:p-7">
                                <div>
                                    <p className="text-cyan-300"><span aria-hidden="true">$</span> cat profile</p>
                                    <p className="mt-1 pl-4 text-gray-200">name: Daniel Myers</p>
                                </div>
                                <div>
                                    <p className="pl-4 text-gray-200">role: Applications Developer</p>
                                    <p className="pl-4 text-gray-200">stack: React · .NET · SQL</p>
                                </div>
                                <p className="text-gray-500" aria-hidden="true">▌</p>
                            </div>
                        </div>
                        <p className="mt-3 text-right text-xs text-gray-500">
                            A quick snapshot of my current toolkit
                        </p>
                    </aside>
                </div>
            </section>

            <section className="mx-auto max-w-screen-xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">Selected work</p>
                        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                            Projects across React and .NET
                        </h2>
                    </div>
                    <Link
                        to="/projects"
                        className="inline-flex items-center gap-2 self-start font-medium text-cyan-200 underline decoration-cyan-200/40 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200 sm:self-auto"
                    >
                        Browse all projects <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                    {featuredProjects.map((project, index) => (
                        <article
                            key={project.id}
                            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-200 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.05] motion-reduce:transform-none motion-reduce:transition-none sm:p-8"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-gray-500">
                                        0{index + 1} / Course capstone
                                    </p>
                                    <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
                                        {project.title}
                                    </h3>
                                </div>
                                <span aria-hidden="true" className="font-mono text-2xl text-cyan-300/70">↗</span>
                            </div>
                            <p className="mt-4 max-w-prose leading-7 text-gray-300">
                                {project.featuredSummary}
                            </p>
                            <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                                {project.featuredStack.map((technology) => (
                                    <li
                                        key={technology}
                                        className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1.5 text-xs font-medium text-cyan-100"
                                    >
                                        {technology}
                                    </li>
                                ))}
                            </ul>
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-7 inline-flex min-h-10 items-center gap-2 font-medium text-cyan-200 underline decoration-cyan-200/40 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
                            >
                                View source <span aria-hidden="true">↗</span>
                            </a>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default Hero;
