import {  useNavigate } from "react-router-dom";
export default function LoginButton({
  state,
  className = "",
  ...props
}: { state: string } & React.ComponentProps<"button">) {
  const navigate = useNavigate();
  const handeClick = () => {
    navigate("/login", { replace: true });
  };
  return (
    <button className={` ${className}`} {...props} onClick={handeClick}>
      <div className="bg-agent-soft min-w-15  w-fit h-10 rounded-2xl border border-ink-2 px-2 flex items-center justify-center">
        <div className="font-mono text-lg">{state}</div>
      </div>
    </button>
  );
}
