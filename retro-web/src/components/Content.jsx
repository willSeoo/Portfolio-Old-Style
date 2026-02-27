import Profile from "../pages/Profile";
import Work from "../pages/Work";
import Archive from "../pages/Archive";
import Links from "../pages/Links";
import Guestbook from "../pages/Guestbook";

export default function Content({ active }) {

  switch(active){
    case "profile":
      return <div className="content"><Profile/></div>;
    case "work":
      return <div className="content"><Work/></div>;
    case "archive":
      return <div className="content"><Archive/></div>;
    case "links":
      return <div className="content"><Links/></div>;
    case "guestbook":
      return <div className="content"><Guestbook/></div>;
    default:
      return null;
  }
}