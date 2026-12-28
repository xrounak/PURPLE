import thumbnail from "../../assets/thumbnail.png"
export default function ProjectCard() {

    function handleClick(){
        alert("hii")
    }
  return (
    <div>
        <div style={{ backgroundImage: `url(${thumbnail})` }} className="bg-center bg-cover w-100 h-60 border-2 rounded-xl border-agent flex justify-center items-center">
            <button className=" w-full h-full " onClick={handleClick}>
            </button>
        </div>
    </div>
  )
}
