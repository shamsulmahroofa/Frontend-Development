
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  ChartNoAxesCombined,
  Package,
  Settings,
  HelpCircle,
  MoreHorizontal,
  Menu,
  X
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Analytics", icon: ChartNoAxesCombined },
  { name: "Products", icon: Package },
  { name: "Orders", icon: ShoppingBag },
  { name: "Customers", icon: Users }
];

function Sidebar({
  activePage,
  setActivePage,
  menuOpen,
  setMenuOpen
}) {
  return (
    <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>

      <div className="brand">
        <div className="brand-icon">I</div>

        <span>
          Insight<span className="brand-highlight">Board</span>
        </span>

        <button
          className="mobile-close"
          onClick={() => setMenuOpen(false)}
        >
          <X size={20} />
        </button>
      </div>

      <div className="sidebar-section">

        <p className="sidebar-label">MAIN MENU</p>

        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => {
                setActivePage(item.name);
                setMenuOpen(false);
              }}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}

      </div>

      <div className="sidebar-section">

        <p className="sidebar-label">PREFERENCES</p>

        <button
          className={`nav-item ${
            activePage === "Settings" ? "active" : ""
          }`}
          onClick={() => {
            setActivePage("Settings");
            setMenuOpen(false);
          }}
        >
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <button
          className={`nav-item ${
            activePage === "Help Center" ? "active" : ""
          }`}
          onClick={() => {
            setActivePage("Help Center");
            setMenuOpen(false);
          }}
        >
          <HelpCircle size={19} />
          <span>Help Center</span>
        </button>

      </div>

      <div className="sidebar-bottom">

        <div className="upgrade-card">
          <div className="upgrade-icon">✦</div>

          <h3>Upgrade your insights</h3>

          <p>
            Get more powerful analytics and reports.
          </p>

          <button onClick={() => alert("Upgrade demonstration")}>
            Explore Plans
          </button>
        </div>

        <div className="sidebar-profile">

          <div className="avatar">SJ</div>

          <div>
            <strong>Sarah Johnson</strong>
            <span>Administrator</span>
          </div>

          <MoreHorizontal size={20} />

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;
