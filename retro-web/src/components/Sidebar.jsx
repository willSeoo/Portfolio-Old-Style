export default function Sidebar({ active, setActive }) {

  const navItems = [
    "profile",
    "work",
    "archive",
    "links",
    "guestbook"
  ];

  return (
    <div className="sidebar">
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
  );
}