import { useTranslation } from "react-i18next";
import Lang from "./Lang";
import { Link } from "react-router";
import { FiPhone } from "react-icons/fi";
import { FaLocationDot } from "react-icons/fa6";


function Com() {
  const { t } = useTranslation();
  return (
    <div className="">

     



      <div className="flex justify-between px-[40px] py-[20px]">
              <img className="h-[50px] cursor-pointer" src="https://kork.uz/assets/png/header-logo.png" alt="" />
              
      <div className="flex gap-[20px]">  
        <a href="tel: +998942117474">
      <span className="cursor-pointer relative top-[10px]"><span className="flex items-center gap-[10px] text-[#EF7F1A]"><FiPhone /> <p className="text-[black]">+998942117474</p></span></span>
      </a>
      <div>


        <Lang />
      

  
      </div>
      <div className="w-[50px] h-[50px] rounded rounded-[10px] rounded ">
        <button className="cursor-pointer relative top-[5px] border border-[orange] p-[10px] rounded-[8px]"><span className="w-[20px] text-[#EF7F1A]"><FaLocationDot /></span></button>
      </div>
      <div>
        <a href="tel: +998942117474">
<button className=" w-[200px] h-[50px] bg-amber-500 cursor-pointer rounded rounded-[10px] relative top-[-5px] text-amber-50">{t("welcome")}</button>
        </a>
      </div>
      </div>
      </div>


  


<Link to="/"><h1 className="w-[106] h-[22px] pt-[10px] pl-[50px] cursor-pointer ">{t("login")}</h1></Link>
<Link to="/parda"><h1 className="pl-[250px] mt-[-10px]">{t("description")}</h1></Link>
<Link to="/aboute"><h1 className="pl-[450px] mt-[-23px]">{t("kurtka")}</h1></Link>
<Link to="/naski"><h1 className="pl-[900px] mt-[-23px]">{t("tesk")}</h1></Link>
<Link to="/tel"><h1 className="pl-[1100px] mt-[-23px]">{t("kom")}</h1></Link>
<Link to="/com"><h1 className="pl-[1267px] mt-[-23px]">{t("bop")}</h1></Link>

    </div>



 


 
  )
}

export default Com