import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="container text-center mt-5">
      <h1>Employee Task Dashboard</h1>

      <Link to="/tasks">
        Go to Tasks
      </Link>
    </div>
  );
}

export default Dashboard;