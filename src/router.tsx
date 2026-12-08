import { createBrowserRouter } from "react-router-dom";
import RootLayout from "@/components/layout/RootLayout";
import { pages } from "@/page-imports";

const { home, work, about, contact, notFound } = pages;

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <home.Page /> },
      { path: "/work", element: <work.Page /> },
      { path: "/about", element: <about.Page /> },
      { path: "/contact", element: <contact.Page /> },
      { path: "*", element: <notFound.Page /> },
    ],
  },
]);
