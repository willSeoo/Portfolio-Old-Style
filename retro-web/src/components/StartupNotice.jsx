import { useState } from "react";

export default function StartupNotice() {
  const [show, setShow] = useState(true);

  if (!show) return null;

  return (
    <div className="notice-overlay">
      <div className="notice-window bounce">

        <div className="notice-header">
          ⚠ System Notice
        </div>

        <div className="notice-body">
          <p>
            For the best experience, this portfolio is recommended
            to be viewed on a <strong>desktop or laptop screen</strong>.
          </p>

          <p>
            On smaller screens, some layout issues may appear.
          </p>

          <p className="mt-3">
            You can zoom using:
          </p>

          <div className="notice-shortcuts">
            <div>Ctrl +</div>
            <div>Ctrl -</div>
          </div>
        </div>

        <div className="notice-footer">
          <button onClick={() => setShow(false)}>
            OK, Continue
          </button>
        </div>

      </div>
    </div>
  );
}