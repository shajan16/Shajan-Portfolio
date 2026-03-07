import { NavLink, useNavigate } from "react-router-dom";
import SocialPanel from "./SocialPanel";

const links = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "Education", path: "/education" },
  { name: "Contact", path: "/contact" },
];

export default function Sidebar({action}) {

  let navi=useNavigate();

  let handleclick=(path)=>{
    navi(path);
  }

  return (
    <div className="w-60 bg-[#111827] fixed h-full p-6">

      {links.map((link, i) => (
        <button
          key={i}
          onClick={()=>{handleclick(link.path), action(false)}}
          className={
            `block px-4 py-2 mb-3 rounded-lg transition hover:bg-gray-700 text-left w-full ${window.location.pathname === link.path ? 'bg-yellow-500 hover:not-[.hover]:bg-yellow-500' : 'bg-transparent'}`}

        >
          {link.name}
        </button>
      ))}

      <div className="block md:hidden relative top-20 left-3 w-fit">
        <SocialPanel/>
      </div>

    </div>
  );
}