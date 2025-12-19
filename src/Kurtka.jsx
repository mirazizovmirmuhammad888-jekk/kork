import { useTranslation } from "react-i18next";
import Lang from "./Lang";
import React from "react";
import { FaPhone } from "react-icons/fa6";
import { CiLocationOn } from "react-icons/ci";
import { Link } from "react-router";
import { RiArrowLeftSLine } from "react-icons/ri";


function Kurtka() {
  const { t } = useTranslation();


  return (
    <div className="">





      <div className="flex justify-between px-[40px] py-[20px]">
        <Link to="/"><img className="h-[50px] cursor-pointer" src="https://kork.uz/assets/png/header-logo.png" alt="" /></Link>

        <div className="flex gap-[20px]">
          <a href="tel: +998942117474">
            <span className="cursor-pointer relative top-[10px]"><span className="flex items-center gap-[10px]"><FaPhone /> +998942117474</span></span>
          </a>
          <div>


            <Lang />



          </div>
          <div className="w-[50px] h-[50px] rounded rounded-[10px] rounded ">
            <button className="cursor-pointer relative top-[5px] border border-[orange] p-[10px] rounded-[8px]  "><span className="w-[20px]"><CiLocationOn /></span></button>
          </div>
          <div>
            <a href="tel: +998942117474">
              <button className=" w-[200px] h-[50px] bg-amber-500 cursor-pointer rounded rounded-[10px] relative top-[-5px] text-amber-50">{t("welcome")}</button>
            </a>
          </div>
        </div>
      </div>



      <Link to="/"><h1 className="w-[106] h-[22px] pt-[10px] pl-[50px] cursor-pointer">{t("bot")}</h1></Link>
      <Link to="/parda"><h1 className="pl-[250px] mt-[-10px]">{t("description")}</h1></Link>
      <Link to="/aboute"><h1 className="pl-[450px] mt-[-23px]">{t("kurtka")}</h1></Link>
      <Link to="/naski"><h1 className="pl-[900px] mt-[-23px]">{t("tesk")}</h1></Link>
      <Link to="/tel"><h1 className="pl-[1100px] mt-[-23px]">{t("kom")}</h1></Link>
      <Link to="/com"><h1 className="pl-[1246px] mt-[-23px]">{t("bop")}</h1></Link>


      <div>
        <Link to="/naski">
          <div className="">
            <button className="btn relative text-[20px] ml-[17px] top-[50px] border-none bg-gray-100 hover:bg-gray-300"><span><span ><RiArrowLeftSLine /></span></span> <p className="relative top-[-2px] left-[-10px]">back</p></button>
          </div>
        </Link>

        <img className="w-[480px] h-[460px] ml-[17px] relative top-[90px]" src="https://kork.uz/assets/jpg/jilet2.jpg" alt="" />
      </div>

      <div>
        <ul>
          <b>
            <li className="ml-[550px] text-[40px] relative top-[-280px] text-[orange]">
              {t("ma")}
            </li>

            <li className="text-[30px] ml-[550px] relative top-[-250px]">
              {t("g")}
            </li>

            <li className="ml-[550px] text-[30px] relative top-[-210px]">
              {t("u")}
            </li>

            <li className="ml-[550px] text-[30px] relative top-[-180px]">
              {t("v")}
            </li>

          </b>
        </ul>
      </div>


      <b>
        <div>
          <span className="ml-[900px] relative top-[-286px] border-none px-[35px] py-[10px] rounded rounded-[5px] cursor-pointer text-[18px] bg-gray-100 text-black hover:bg-amber-500 transition hover:text-[white]">20</span>

        </div>
      </b>


      <div>

        <span className="ml-[727px] relative top-[-244px] border-none px-[42px] py-[9px] rounded rounded-[5px] cursor-pointer text-[20px] bg-gray-100 text-black hover:bg-amber-500 transition hover:text-[white] transition">s</span>

        <span className="ml-[10px] relative top-[-244px] border-none px-[40px] py-[9px] rounded rounded-[5px] cursor-pointer text-[20px] bg-gray-100 text-black hover:bg-amber-500 transition hover:text-[white] transition">m</span>

        <span className="ml-[10px] relative top-[-244px] border-none px-[45px] py-[9px] rounded rounded-[5px] cursor-pointer text-[20px] bg-gray-100 text-black hover:bg-amber-500 transition hover:text-[white] transition">l</span>

        <span className="ml-[10px] relative top-[-244px] border-none px-[42px] py-[9px] rounded rounded-[5px] cursor-pointer text-[20px] bg-gray-100 text-black hover:bg-amber-500 transition hover:text-[white] transition">xl</span>

        <span className="ml-[10px] relative top-[-244px] border-none px-[42px] py-[9px] rounded rounded-[5px] cursor-pointer text-[20px] bg-gray-100 text-black hover:bg-amber-500 transition hover:text-[white] transition">xxl</span>
      </div>








   



   
<button className="btn w-[443px] h-[50px] bg-amber-500 cursor-pointer rounded rounded-[10px] ml-[550px] relative top-[-211px] text-amber-50" onClick={()=>document.getElementById('my_modal_1').showModal()}>{t("welcome")}</button>
<dialog id="my_modal_1" className="modal">
  <div className="modal-box">
    <h3 className="font-bold text-lg">Ism</h3>
    <p className="py-4">Press ESC key or click the button below to close</p>
    <div className="modal-action">
      <form method="dialog">
       
        <button className="btn">Close</button>
      </form>
    </div>
  </div>
</dialog>


    </div>







  )
}

export default Kurtka