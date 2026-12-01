
import { NavLink, Outlet } from "react-router-dom";
import "./PortalLayout.css";

const portalNavigation = [
  { label: "Dashboard", path: "/dashboard", icon: "⌂" },
  { label: "My Training", path: "/training", icon: "拳" },
  { label: "Lessons", path: "/lessons", icon: "▤" },
  { label: "Techniques", path: "/techniques", icon: "⚔" },
  { label: "My Progress", path: "/progress", icon: "↗" },
];

export default function PortalLayout() {
  return (
    <div className="portal-layout">
      <aside className="portal-sidebar">
        <div className="portal-brand">
          <div className="portal-brand-symbol">武</div>

          <div>
            <h2>DOJO</h2>
            <span>MARTIAL ARTS TRAINER</span>
          </div>
        </div>

        <div className="portal-nav-heading">TRAINING SPACE</div>

        <nav className="portal-navigation">
          {portalNavigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `portal-nav-link ${isActive ? "active" : ""}`
              }
            >
              <span className="portal-nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="portal-sidebar-bottom">
          <span>YOUR JOURNEY</span>
          <p>Discipline builds mastery.</p>
        </div>
      </aside>

      <div className="portal-main">
        <header className="portal-header">
          <div>
            <span className="portal-header-label">STUDENT PORTAL</span>
            <h3>Training Space</h3>
          </div>

          <NavLink to="/profile" className="portal-user">
            <div className="portal-avatar">S</div>

            <div className="portal-user-info">
              <strong>Student</strong>
              <span>View profile</span>
            </div>
          </NavLink>
        </header>

        <main className="portal-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
