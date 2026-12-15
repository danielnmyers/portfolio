import { lazy } from "react";

export const AboutPage = lazy(() => import("@components/About"));
export const ContactPage = lazy(() => import("@components/Contact"));
export const HomePage = lazy(() => import("@components/Hero"));
export const ProjectsPage = lazy(() => import("@components/Projects/ProjectsContainer"));
