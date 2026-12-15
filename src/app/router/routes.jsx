import { Suspense } from "react";
import {
    AboutPage,
    ContactPage,
    HomePage,
    ProjectsPage,
} from "./lazyPages.jsx";

const withRouteFallback = (Page) => (
    <Suspense
        fallback={
            <main
                className="container mx-auto min-h-[60vh] px-4 py-20 text-center text-gray-300"
                role="status"
                aria-live="polite"
            >
                Loading page…
            </main>
        }
    >
        <Page />
    </Suspense>
);

export const routes = [
    {
        index: true,
        element: withRouteFallback(HomePage),
    },
    {
        path: "/projects",
        element: withRouteFallback(ProjectsPage),
    },
    {
        path: "/about",
        element: withRouteFallback(AboutPage),
    },
    {
        path: "/contact",
        element: withRouteFallback(ContactPage),
    },
];
