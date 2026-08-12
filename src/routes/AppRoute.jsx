import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";

// import App from '../App'
import About from "../pages/About";
import Contact from "../pages/Contact";
import Notes from "../pages/Notes";
import Work from "../pages/Work";
import ProjectDetail from "../pages/work.$slug";
import NoteDetail from "../pages/notes.$slug";
import Index from "../pages";
import MainLayout from "../layout/MainLayout";
import { CustomCursor, ScrollProgress } from "../components/motion/cursor";

const AppRoute = () => {
  const route = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Index />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "contact",
          element: <Contact />,
        },
        {
          path: "notes",
          element: <Notes />,
        },
        {
          path: "notes/:slug",
          element: <NoteDetail />,
        },
        {
          path: "work",
          element: <Work />,
        },
        {
          path: "work/:slug",
          element: <ProjectDetail />,
        },
      ],
    },
  ]);
  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <RouterProvider router={route} />
    </>
  );
};

export default AppRoute;
