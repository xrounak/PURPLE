import {useParams} from "react-router-dom";

export default function Editor() {
    const {projectId} = useParams<{projectId:string}>();
  return (
    <div>editing project iwth id {projectId} </div>
  )
}
