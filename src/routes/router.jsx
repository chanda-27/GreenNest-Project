import { createBrowserRouter } from "react-router";
import Root from "../MainLayout/Root";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
  },
]);

export default router;
