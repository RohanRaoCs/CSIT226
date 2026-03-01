import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { OverviewDashboard } from "./components/OverviewDashboard";
import { CheckInGuidance } from "./components/CheckInGuidance";
import { SecurityFacilities } from "./components/SecurityFacilities";
import { AirsideNavigation } from "./components/AirsideNavigation";
import { BoardingStatus } from "./components/BoardingStatus";
import { KidsActivityHub } from "./components/KidsActivityHub";
import { ProfileSettings } from "./components/ProfileSettings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: OverviewDashboard },
      { path: "check-in", Component: CheckInGuidance },
      { path: "security", Component: SecurityFacilities },
      { path: "airside", Component: AirsideNavigation },
      { path: "boarding", Component: BoardingStatus },
      { path: "kids-activities", Component: KidsActivityHub },
      { path: "profile", Component: ProfileSettings },
    ],
  },
]);
