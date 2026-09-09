export default function Sidebar({ active, setActive }) {
  const navItems = [
    "profile",
    "work",
    "archive",
    "books",
    "guestbook"
  ];

  return (
    <div className="sidebar">
      
      {/* WRAPPER NAV */}
      <div className="nav-list">
        {navItems.map((item) => (
          <div
            key={item}
            className={`nav-button ${active === item ? "active" : ""}`}
            onClick={() => setActive(item)}
          >
            {item.toUpperCase()}
          </div>
        ))}
      </div>

      {/* IMAGE */}
      <img
        src="https://media.giphy.com/media/3oEjI6SIIHBdRxXI40/giphy.gif"
        alt="retro"
        className="retro-art hidden md:block"
      />

    </div>
  );
}