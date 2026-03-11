import {
  DumbbellIcon,
  LayoutDashboard,
  LogOutIcon,
  NotebookPenIcon,
  PiggyBankIcon,
  TargetIcon,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import type { JSX } from "react/jsx-dev-runtime";

export default function Sidebar() {
  const navActive : string = " bg-primary text-white rounded-3";
  const page : string = useLocation().pathname.replace("/", "");

  const navList: { name: string; icon: JSX.Element }[] = [
    { name: "Dashboard",
      icon: <LayoutDashboard size={20} className=" me-2 ms-4" />,
    },
    { name: "Goals",
      icon: <TargetIcon size={20} className=" me-2 ms-4" />,
    },
    { name: "Workout",
      icon: <DumbbellIcon size={20} className=" me-2 ms-4" />,
    },
    { name: "Budget",
      icon: <PiggyBankIcon size={20} className=" me-2 ms-4" />,
    },
    { name: "Journal",
      icon: <NotebookPenIcon size={20} className=" me-2 ms-4" />,
    },
    
  ];

  return (
    <div
      className="col shadow-sm col-lg-2 bg-body-tertiary offcanvas-lg offcanvas-start "
      data-bs-backdrop="true"
      data-bs-scroll="true"
      tabIndex={-1}
      id="sidebar"
    >
      <div className="  offcanvas-body h-100">
        <nav className="d-flex flex-column w-100 ">
          <div className=" py-3 d-flex justify-content-center">
            <a href="#" className=" fs-4 fw-bold navbar-brand ">
              Empire
            </a>
          </div>
          <div className=" d-flex  flex-column h-100">
            {navList.map((item, index) => (
              <Link
                to={`/${item.name.toLowerCase()}`}
                className={
                  " text-decoration-none d-flex align-items-center text-secondary py-2 " + (page === item.name.toLocaleLowerCase() ? navActive : "")
                }
                key={index}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
            <Link to="/signin" className=" mt-auto mb-2 text-decoration-none text-danger bg-danger-subtle rounded-3 d-flex align-items-center text-secondary py-2">
              <LogOutIcon size={20} className="  me-2 ms-4" />
              Logout
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
