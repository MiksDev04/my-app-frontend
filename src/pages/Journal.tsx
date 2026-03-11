import Sidebar from "../components/Sidebar.tsx";
import Header from "../components/Header.tsx";

export default function Journal() {
  return (
    <div className="row m-0 p-0 min-vh-100">
      <Sidebar />
      <div className="col col-lg-10 col-md-12 m-0 p-0">
        <Header />
        
      </div>
    </div>
  );
}
