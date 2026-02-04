import { createBrowserRouter } from "react-router";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Workflows from "../pages/Workflows";
import WorkflowDetails from "../pages/WorkflowDetails";
import ApiKeys from "../pages/ApiKeys";
import Billing from "../pages/Billing";
import History from "../pages/History";
import Settings from "../pages/Settings";
import Layout from "../components/Layout";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "workflows", Component: Workflows },
      { path: "workflows/:id", Component: WorkflowDetails },
      { path: "api-keys", Component: ApiKeys },
      { path: "billing", Component: Billing },
      { path: "history", Component: History },
      { path: "settings", Component: Settings },
    ],
  },
]);
