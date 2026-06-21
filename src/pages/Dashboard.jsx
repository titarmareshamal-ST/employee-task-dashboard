import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Employee Task Dashboard</h1>

      <Link to="/tasks">
        Go to Tasks
      </Link>
    </div>
  );
}

export default Dashboard;