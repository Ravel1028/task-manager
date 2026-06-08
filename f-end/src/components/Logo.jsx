import { Link } from "react-router-dom";
 import { SiGoogletasks } from "react-icons/si";


const Logo = () => {
  return (
    <>
      <Link to={'/'} className="flex items-center gap-x-1 text-2xl">
       < SiGoogletasks className="text-2xl text-green-600"/><span className="font-bold
       text-2xl">Taski</span> <span className="w-3 h-3 bg-orange-500 animate-spin"></span>
      </Link>
    </>
  )
}

export default Logo