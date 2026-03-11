import type { GoalsOverview } from "../types/Index.tsx";

export default function OverviewCard({ icon, title, subTitle, color }: GoalsOverview) {
  return (
    <div className="col" >
      <div className="card h-100">
        <div className="card-body">
          <div
            className={
              " d-flex align-items-center justify-content-center " +
              color
            }
          >
            {icon}
            <h2 className="card-text fs-2 fw-bold ms-2">
              {title}
            </h2>
          </div>
          <p className="card-text text-center">{subTitle}</p>
        </div>
      </div>
    </div>
  );
}