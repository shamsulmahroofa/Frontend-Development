
import {
  Search,
  Bell,
  CalendarDays,
  ChevronDown,
  Menu
} from "lucide-react";

function Header({
  activePage,
  searchTerm,
  setSearchTerm,
  setMenuOpen
}) {
  return (
    <header className="topbar">

      <div className="topbar-left">

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={23} />
        </button>

        <div>
          <h2>{activePage}</h2>

          <p>
            Welcome back, Sarah! Here's your business overview.
          </p>
        </div>

      </div>

      <div className="topbar-actions">

        <div className="search-box">

          <Search size={18} />

          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />

        </div>

        <button
          className="notification-button"
          aria-label="Notifications"
          onClick={() => alert("You are all caught up!")}
        >
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="header-date">
          <CalendarDays size={17} />
          <span>December 2026</span>
          <ChevronDown size={15} />
        </div>

      </div>

    </header>
  );
}

export default Header;
