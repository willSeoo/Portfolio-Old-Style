import Sidebar from "./Sidebar";
import Content from "./Content";
import { useState } from "react";

export default function Window() {
  const [active, setActive] = useState("profile");

  return (
    <div className="window">
      <div className="window-header">
        <span className="floating-title text-lg">
          Portofolio.exe
        </span>
      </div>

      {/* <div className="decor-top">★</div>
      <div className="decor-bottom">✦</div> */}

      <div className="window-body">
        <Sidebar active={active} setActive={setActive}/>
        <Content active={active} setActive={setActive} />
      </div>
    </div>
  );
}