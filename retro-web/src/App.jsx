import "./App.css";
import Window from "./components/Window";
import bgImage from "./assets/bg.jpg";

function App() {
  return (
    <div
      className="app-container"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Decorative elements */}
      <div className="decor decor-top">★</div>
      <div className="decor decor-bottom">✦</div>

      <Window />
    </div>
  );
}

export default App;