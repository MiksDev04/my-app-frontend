import Menu from "../assets/menu.svg";
import { CircleUser, DumbbellIcon, LayoutDashboardIcon, NotebookPenIcon, PiggyBankIcon, TargetIcon } from "lucide-react";
import { useLocation } from "react-router-dom";
import type { JSX } from "react/jsx-dev-runtime";

export default function Header() {
  const page:string = useLocation().pathname.replace("/", "");

  let header: JSX.Element;
  switch (page) {
    case "dashboard":
      header = (
        <><LayoutDashboardIcon className=" me-2" />  Dashboard</>
      );
      break;
    case "goals":
      header = (
        <><TargetIcon className=" me-2" />  Goals</>
      );
      break;
    case "workout":
      header = (
        <><DumbbellIcon className=" me-2" />  Workout</>
      );
      break;
    case "budget":
      header = (
        <><PiggyBankIcon className=" me-2" />  Budget</>
      );
      break;
    case "journal":
      header = (
        <><NotebookPenIcon className=" me-2" />  Journal</>
      );
      break;
    default:
      header = (
        <><LayoutDashboardIcon className=" me-2" />  Dashboard</>
      );
      break;
  }
  return (
    <header className="d-flex align-items-center justify-content-between p-2 ">
      <div className="d-flex gap-2 align-items-center">
        <button
          className=" btn bg-body-tertiary d-lg-none d-block"
          type="button"
          aria-controls="offcanvasWithBothOptions"
          data-bs-toggle="offcanvas"
          data-bs-target="#sidebar"
        >
          <img src={Menu} alt="" />
        </button>
        <div className=" fs-3 fw-bold d-flex align-items-center ms-md-3">{header}</div>
      </div>
      <div>
        <button className="btn d-flex gap-1 align-items-center">
            <span className=" fw-medium">Miks123</span>
            <CircleUser size={30} className=" me-2" />
        </button>
      </div>
    </header>
  );
}
