import Sidebar from "../components/Sidebar.tsx";
import Header from "../components/Header.tsx";
import { TargetIcon, ListTodo, PencilIcon, Trash2Icon } from "lucide-react";
import GoalsOverviewCard from "../components/OverviewCard.tsx";
import type { Goal, GoalsOverview, Task } from "../types/Index.tsx";
import { useState } from "react";




export default function Goals() {
  const [goal, setGoal] = useState<Goal | null>(null);
  const [task, setTask] = useState<Task | null>(null);

  const [goalRecords, setGoalRecords] = useState<Goal[]>([
    {
      id: 1,
      title: "Learn Handstand",
      status: "pending",
      tasks: [
        { id: 1, title: "Wall Handstand", status: "pending", completedDate: null }
      ],
      targetDate: new Date("2026-04-01"),
      completedDate: null,
    }
  ]);
  const [goalsOverviewData, setGoalsOverviewData] = useState<GoalsOverview[]>([
    {
      id: 1,
      icon: <TargetIcon />,
      title: "8/10 Goals",
      subTitle: "Weekly Goals",
      color: "text-warning",
    },
    {
      id: 2,
      icon: <ListTodo />,
      title: "15/20 Tasks",
      subTitle: "Weekly Tasks",
      color: "text-success",
    },
  ]);

  // const  handleAddGoal =  () => {


  //   const newGoal: Goal = {
  //     id: goalRecords.length + 1,
  //     title: goal?.title,
  //     status: "pending",
  //     tasks: task ? [task] : [],
  //     targetDate: new Date(),
  //   };
  //   setGoalRecords([...goalRecords, newGoal]);
  // };

  return (
    <div className="row m-0 p-0 min-vh-100">
      <Sidebar />
      <div className="col col-lg-10 col-md-12 m-0 p-0">
        <Header />

        <div className=" px-4 py-2">
          <p className="fw-medium mb-1">Overview</p>
          <div className="row  row-cols-sm-2 row-cols-1 g-2 mb-3">
            {goalsOverviewData.map((data: GoalsOverview) => {
              return (
                <GoalsOverviewCard key={data.id} {...data} />
              );
            })}
          </div>
          <div className=" d-flex align-items-center justify-content-between mb-3">
            <p className="fw-medium mb-1">This week</p>
            <button className="btn btn-primary" data-bs-toggle="modal"
              data-bs-target="#modalId">+ New Goal</button>
            <GoalForm />
          </div>
          <div className=" row row-cols-md-2 row-cols-1 g-2">
            {
              goalRecords.map((goal: Goal) => {
                return (
                  <GoalRecordCard key={goal.id} {...goal} />
                )
              })
            }

          </div>
        </div>
      </div>
    </div>
  );
}

// Record card for each goal record in the week report section
function GoalRecordCard({ title, tasks, targetDate }: Goal) {
  return (
    <div className="col">
      <div className="card">
        <div className="card-header">
          <div className="card-title fs-3 fw-bold">{title}</div>
          <div className=" card-subtitle text-sm text-secondary">{targetDate.toLocaleDateString('en-US', {
            month: 'long',
            day: '2-digit',
            year: 'numeric'
          })}</div>
        </div>
        <div className="card-body">
          <div className=" d-grid gap-1">
            {tasks.map((task: Task) => {
              return (
                <div key={task.id} className=" d-flex align-items-center gap-2">
                  <input type="checkbox" name="" id="" checked={task.status === "completed"} />
                  <span className=" ms-2">{task.title}</span>
                  {task.completedDate && (
                    <span className=" ms-2 text-secondary">
                      Completed: {task.completedDate.toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className=" card-footer d-flex justify-content-end gap-2">
          <button className="btn btn-outline-success btn-sm">
            <PencilIcon size={16} />
          </button>
          <button className="btn btn-outline-danger btn-sm">
            <Trash2Icon size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function GoalForm(): Goal {

  const addTaskInput = () => {
    const taskContainer: HTMLElement | null = document.getElementById("task-container");
    if (taskContainer) {
      const input = document.createElement("input");
      input.type = "text";
      input.className = "form-control mb-2";
      input.placeholder = "Enter task title";
      taskContainer.appendChild(input);
    }
  }

  return (

    <div id="modalId" className="modal fade">
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="modalTitleId">
              Add New Goal
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            <div className="container-fluid ">
              <div className="mb-3">
                <label htmlFor="goalTitle" className="form-label">
                  Title
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="goalTitle"
                  placeholder="Enter goal title"
                />
              </div>
              <div className="mb-3">
                <label htmlFor="targetDate" className="form-label">
                  Target Date
                </label>
                <input
                  type="date"
                  className="form-control"
                  id="targetDate"
                  placeholder="Enter target date"
                />
              </div>
              <div className="card">
                <div className="card-header">
                  <div className="card-title">Tasks</div>
                </div>
                <div className="card-body px-3 py-2">
                  <div id="task-container">
                    <input
                      type="text"
                      className="form-control mb-2"
                      id="goalTitle"
                      placeholder="Enter goal title"
                    />
                  </div>
                  <button type="button" className="btn btn-outline-secondary w-100 btn-sm mt-2" onClick={addTaskInput}>
                    Add Task
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-primary">Save</button>
          </div>
        </div>
      </div>
    </div>

  );
}

