import { useAuth } from "../store/auth.context";
import LoginButton from "./ui/LoginButton";

import { useNavigate } from "react-router-dom";

export default function Header() {
  const { user } = useAuth();
  const name = user ? user.username : "login";

  const navigate = useNavigate();

  function handleClick(){
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-50 w-full h-20 bg-line/80 backdrop-blur-md border-b border-line grid grid-cols-3 items-center px-3">
      {/* Left item */}
      <div className="justify-self-start flex text-ink font-sans">
        <div className="text-2xl">Hello {user ? user.name : "Buddy"}</div>
      </div>

      {/* Center item */}
      <div className="justify-self-center text-3xl font-black text-ink-2">
        <button onClick={handleClick}>
          PURPLE
        </button>
      </div>

      {/* Right item */}
      <div className="justify-self-end">
        <LoginButton state={name} />
      </div>
    </header>
  );
}
