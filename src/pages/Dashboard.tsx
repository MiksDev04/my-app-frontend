import Sidebar from "../components/Sidebar.tsx";
import Header from "../components/Header.tsx";
import { DumbbellIcon, PhilippinePesoIcon, TargetIcon } from "lucide-react";
import type { JSX } from "react/jsx-dev-runtime";
import OverviewCard from "../components/OverviewCard.tsx";

interface DashboardOverview {
  id: number;
  icon: JSX.Element;
  title: string;
  subTitle: string;
  color: string;
}

export default function Dashboard() {
  const dashboardOverviewData: DashboardOverview[] = [
    {
      id: 1,
      icon: <PhilippinePesoIcon />,
      title: "27,000",
      subTitle: "Total Savings",
      color: "text-primary",
    },
    {
      id: 2,
      icon: <TargetIcon />,
      title: "18/20 Goals",
      subTitle: "Weekly Goals",
      color: "text-warning",
    },
    {
      id: 3,
      icon: <DumbbellIcon />,
      title: "3/5 Days",
      subTitle: "Weekly Workout",
      color: "text-success",
    },
  ];
  return (
    <div className="row m-0 p-0 min-vh-100">
      <Sidebar />
      <div className="col col-lg-10 col-md-12 m-0 p-0">
        <Header />
        <div className=" px-4 py-2">
          <p className="fw-medium mb-1">Overview</p>
          <div className="row row-cols-md-3 row-cols-sm-2 row-cols-1 g-2 mb-3">
            {dashboardOverviewData.map((data: DashboardOverview) => {
              return (
              <OverviewCard key={data.id} {...data} />
              );
            })}
          </div>
          <p className="fw-medium mb-1">Week Report</p>
        </div>
      </div>
    </div>
  );
}
