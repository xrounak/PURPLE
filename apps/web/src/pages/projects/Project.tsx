// import { useAuth } from "../../store/auth.context";
import ProjectCard from "./ProjectCard";

export default function Project() {

  // const {user} = useAuth();
  return (
    <>
        <div className="grid grid-cols-3 w-full h-screen p-20">
            <ProjectCard></ProjectCard>
            <ProjectCard></ProjectCard>
            <ProjectCard></ProjectCard>
            <ProjectCard></ProjectCard>
            <ProjectCard></ProjectCard>
            <ProjectCard></ProjectCard>
        </div>
    </>
  )
}
