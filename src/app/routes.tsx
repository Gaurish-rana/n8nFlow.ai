import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./views/Home";
import { Chat } from "./views/Chat";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "chat/:id", Component: Chat },
    ],
  },
]);
