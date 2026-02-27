import Profile from "../pages/Profile";
import Work from "../pages/Work";
import Archive from "../pages/Archive";
import Links from "../pages/Books";
import Guestbook from "../pages/Guestbook";

import BKProject from "../pages/work/BKProject";
import IngcoProject from "../pages/work/IngcoProject";
import WebDesignProject from "../pages/work/WebDesignProject";
import PVProject from "../pages/work/PVProject";
import UnpriProject from "../pages/work/UnpriProject";

export default function Content({ active, setActive }) {

  switch (active) {

    case "profile":
      return (
        <div className="content">
          <Profile />
        </div>
      );

    case "work":
      return (
        <div className="content">
          <Work setActive={setActive} />
        </div>
      );

    // ===== PROJECT DETAIL =====

    case "project-bk":
      return (
        <div className="content">
          <BKProject setActive={setActive} />
        </div>
      );

    case "project-ingco":
      return (
        <div className="content">
          <IngcoProject setActive={setActive} />
        </div>
      );

    case "project-webdesign":
      return (
        <div className="content">
          <WebDesignProject setActive={setActive} />
        </div>
      );

    case "project-pv":
      return (
        <div className="content">
          <PVProject setActive={setActive} />
        </div>
      );

    case "project-unpri":
      return (
        <div className="content">
          <UnpriProject setActive={setActive} />
        </div>
      );

    // ===== OTHER MENU =====

    case "archive":
      return (
        <div className="content">
          <Archive />
        </div>
      );

    case "books":
      return (
        <div className="content">
          <Links />
        </div>
      );

    case "guestbook":
      return (
        <div className="content">
          <Guestbook />
        </div>
      );

    default:
      return null;
  }
}