import { useTranslation } from "react-i18next";
import Lang from "./Lang";
import { Link } from "react-router";
import { RiContactsLine } from "react-icons/ri";
import { FaTruckFast } from "react-icons/fa6";
import { MdSpeed } from "react-icons/md";
import { FaBitcoin } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { FiPhone } from "react-icons/fi";
import { FaLocationDot } from "react-icons/fa6";


function App() {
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



      <div className="rounded rounded-[10px]">
        <img className="w-[1920px]  relative top-[30px] px-[20px]" src="bratish.png" alt="" />
        <div>
          <b className="pl-[100px] relative top-[-300px] text-amber-50 text-[35px]">
            {t("nom")}
          </b>

          <a href="tel: +998942117474">
            <button className=" w-[200px] h-[50px] bg-amber-500 cursor-pointer rounded rounded-[10px] relative top-[-200px] ml-[-830px] text-amber-50">{t("welcome")}</button>
          </a>
        </div>

        <div className="w-[150px]">
          <img className="pl-[888px]  relative top-[-500px] " src="kt.png" alt="" />
          <img className="pl-[888px]  relative top-[-500px]" src="kk.png" alt="" />
        </div>
      </div>

      <div>
        <div className=" pl-[120px]">
          <button className="bg-[#EF7F1A33] px-[13px] py-[10px] rounded rounded-[5px] "><span><span className="relative text-[43px] text-[#EF7F1A]"><RiContactsLine /></span></span></button>
        </div>
        <br />

        <b className="pl-[90px]">
          {t("o")}
        </b>

        <h1 className="ml-[55px] w-[200px] text-center relative text-[13px]">
          {t("k")}
        </h1>
      </div>


      <div>

        <div>
          <div className=" pl-[450px]">
            <button className="bg-[#EF7F1A33] px-[13px] py-[10px] rounded rounded-[5px] relative top-[-210px]"><span><span className="relative text-[43px] text-[#EF7F1A]"><FaTruckFast /></span></span></button>
          </div>
          <br />

          <b className="pl-[430px] relative top-[-207px]">
            {t("n")}
          </b>

          <h1 className="w-[600px] relative top-[-207px] pl-[380px] text-[13px] text-center">
            {t("l")}
          </h1>
        </div>
      </div>


      <div>

        <div>
          <div className=" pl-[800px]">
            <button className="bg-[#EF7F1A33] px-[13px] py-[10px] rounded rounded-[5px] relative top-[-376px]"><span><span className="relative text-[43px] text-[#EF7F1A]"><MdSpeed /></span></span></button>
          </div>
          <br />

          <b className="pl-[814px] relative top-[-379px]">
            {t("p")}
          </b>

          <h1 className="w-[970px] relative text-center top-[-376px] pl-[700px] text-[13px]">
            {t("m")}
          </h1>
        </div>
      </div>

      <div>

        <div>
          <div className=" pl-[1150px]">
            <button className="bg-[#EF7F1A33] px-[13px] py-[10px] rounded rounded-[5px] relative top-[-545px]"><span><span className="relative text-[43px] text-[#EF7F1A]"><FaBitcoin /></span></span></button>
          </div>
          <br />

          <b className="pl-[1157px] relative top-[-550px]">
            {t("h")}
          </b>

          <h1 className="w-[1300px] relative text-center top-[-545px] pl-[1070px] text-[13px]">
            {t("s")}
          </h1>
        </div>
      </div>



      <div className="">
        <b>
          <div className="flex justify-center text-[#EF7F1A] relative top-[-420px] text-[30px]">
            {t("b")}
          </div>
        </b>

        <div className="rounded rounded-[10px] ml-[20px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px]">
          <button className="h-[100px] ">
          </button>

          <img className="w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-90px]" src="merc.png" alt="" />



          <div className="relative top-[-70px] text-[20px]">
            <b className="pl-[10px]">
              {t("i")}
            </b>
          </div>




          <Link to="/Batafsil/Dohtr">
            <div className="pl-[8px] mt-[-60px]">
              <button className="mb-[15px] w-[278px] h-[50px] bg-amber-500 cursor-pointer rounded rounded-[10px] text-amber-50">
                {t("q")}
              </button>
            </div>
          </Link>








        </div>



        <div>
          <div className="rounded rounded-[10px] ml-[355px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px] relative top-[-52px]">
            <button className="h-[100px] ">
            </button>

            <img className="w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-90px]" src="w.png" alt="" />



            <div className="relative top-[-70px] text-[20px]">
              <b className="pl-[10px]">
                {t("j")}
              </b>
            </div>

            <Link to="/Batafsil/Oshpaz">
              <div className="pl-[8px] mt-[-60px]">
                <button className="mb-[15px] w-[278px] h-[50px] bg-amber-500 cursor-pointer rounded rounded-[10px] text-amber-50">
                  {t("q")}
                </button>
              </div>
            </Link>



          </div>





          <div>
            <div className="rounded rounded-[10px] ml-[690px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px] relative top-[-105px]">
              <button className="h-[100px] ">
              </button>

              <img className="w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-90px]" src="yu.png" alt="" />



              <div className="relative top-[-70px] text-[20px]">
                <b className="pl-[10px]">
                  {t("w")}
                </b>
              </div>

              <Link to="/Batafsil/Nimcha">
                <div className="pl-[8px] mt-[-60px]">
                  <button className="mb-[15px] w-[278px] h-[50px] bg-amber-500 cursor-pointer rounded rounded-[10px] text-amber-50">
                    {t("q")}
                  </button>
                </div>
              </Link>



            </div>
          </div>




          <div>
            <div className="rounded rounded-[10px] ml-[1023px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px] relative top-[-158px]">
              <button className="h-[70px] ">
              </button>

              <img className="w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-65px]" src="ik.png" alt="" />



              <div className="relative top-[-70px] text-[20px] relative text-center">
                <b className="pl-[10px]">
                  {t("y")}
                </b>

              </div>

              <Link to="/Batafsil/Fartug">
                <div className="pl-[8px] mt-[-60px]">
                  <button className="mb-[15px] w-[278px] h-[50px] bg-amber-500 cursor-pointer rounded rounded-[10px] text-amber-50">
                    {t("q")}
                  </button>
                </div>
              </Link>

            </div>
          </div>


          {/* ////////////////////////////////// */}


          <div className="rounded rounded-[10px] ml-[20px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px] relative top-[200px]">
            <button className="h-[100px] ">
            </button>


            <div>
              <img className="translition w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-90px]" src="https://kork.uz/assets/jpg/chin-invest.jpg" alt="" />
            </div>



            <div className="relative top-[-70px] text-[20px]">
              <b className="pl-[10px]">
                {t("go")}
              </b>
            </div>


            <Link to="/Batafsil/Kurtka">
              <div className="pl-[8px] mt-[-60px]">
                <button className="mb-[15px] w-[278px] h-[50px] bg-amber-500 cursor-pointer rounded rounded-[10px] text-amber-50">
                  {t("q")}
                </button>
              </div>
            </Link>












          </div>



          <div>
            <div className="rounded rounded-[10px] ml-[355px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px] relative top-[147px]">
              <button className="h-[100px] ">
              </button>

              <img className="w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-90px]" src="li.png" alt="" />



              <div className="relative top-[-70px] text-[20px]">
                <b className="pl-[10px]">
                  {t("j")}
                </b>
              </div>

              <Link to="/Batafsil/Kepka">
                <div className="pl-[8px] mt-[-60px]">
                  <button className="mb-[15px] w-[278px] h-[50px] bg-amber-500 cursor-pointer rounded rounded-[10px] text-amber-50">
                    {t("q")}
                  </button>
                </div>
              </Link>

            </div>





            <div>
              <div className="rounded rounded-[10px] ml-[690px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px] relative top-[94px]">
                <button className="h-[100px] ">
                </button>

                <img className="w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-90px]" src="uk.png" alt="" />



                <div className="relative top-[-70px] text-[20px]">
                  <b className="pl-[10px]">
                    {t("w")}
                  </b>
                </div>

                <Link to="/Batafsil/Iktakoyne">
                  <div className="pl-[8px] mt-[-60px]">
                    <button className="mb-[15px] w-[278px] h-[50px] bg-amber-500 cursor-pointer rounded rounded-[10px] text-amber-50">
                      {t("q")}
                    </button>
                  </div>
                </Link>


              </div>
            </div>




            <div>
              <div className="rounded rounded-[10px] ml-[1023px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px] relative top-[41px]">
                <button className="h-[70px] ">
                </button>

                <img className="w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-65px]" src="ni.png" alt="" />



                <div className="relative top-[-70px] text-[20px] relative text-center">
                  <b className="pl-[10px]">
                    {t("y")}
                  </b>
                </div>

                <Link to="/Batafsil/Nimchaa">
                  <div className="pl-[8px] mt-[-60px]">
                    <button className="mb-[15px] w-[278px] h-[50px] bg-amber-500 cursor-pointer rounded rounded-[10px] text-amber-50">
                      {t("q")}
                    </button>
                  </div>
                </Link>

              </div>
            </div>
          </div>



        </div>



      </div>

      {/* ----------------------------------------------- */}

      <div>
        <div>
          <b>
            <p className="relative top-[120px] flex justify-center text-amber-500 text-[40px]">{t("description")}</p>
          </b>

        </div>

        <div>
          <ul>
            <li>
              <b>
                <p className="relative top-[300px] text-[25px] ml-[20px]">{t("do")}</p>
              </b>
            </li>
          </ul>
        </div>

        <div>
          <iframe className="relative top-[200px] rounded rounded-[20px] ml-[760px]" width="550" height="280" src="https://www.youtube.com/embed/HFGBUCjtmlc?si=ZbBTTzOluteqRmfc" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>

        <div className="">
          <p className="relative top-[40px] text-[20px] w-[720px] ml-[20px]">
            {t("jo")}
          </p>
        </div>

        <div>
          <p className="relative text-[20px] top-[150px] ml-[20px]">
            {t("co")}
          </p>
        </div>

      </div>

      {/* ----------------------------------------------- */}
      <div className="relative top-[160px]">
        <div >
          <b className="flex justify-center relative top-[50px] text-[#EF7F1A] text-[30px]">{t("r")}</b>
          <div>
            <img className="w-[300px] relative top-[120px] bg-[#F5FBFD] ml-[40px] px-[10px] py-[34px] rounded rounded-[5px]" src="m.png" alt="" />
          </div>

          <div>
            <img className="w-[300px] relative top-[-40px] bg-[#F5FBFD] ml-[360px] px-[10px] py-[39px] rounded rounded-[5px]" src="k.png" alt="" />
          </div>

          <div>
            <img className="w-[250px] relative top-[-200px] bg-[#F5FBFD] ml-[680px] px-[50px] py-[5.50px] rounded rounded-[5px]" src="t.png" alt="" />
          </div>

          <div>
            <img className="w-[300px] relative top-[-360px] bg-[#F5FBFD] ml-[950px] px-[10px] py-[40px] rounded rounded-[5px]" src="y.png" alt="" />
          </div>
          <img className="w-[300px] relative top-[-343px] bg-[#F5FBFD] ml-[40px] px-[10px] py-[40px] rounded rounded-[5px]" src="a.png" alt="" />
          <div>

          </div>
          <img className="w-[300px] relative top-[-536px] bg-[#F5FBFD] ml-[360px] px-[10px] py-[18px] rounded rounded-[5px]" src="o.png" alt="" />
          <div>

          </div>
        </div>
      </div>
      <div>
      </div>
      {/* ----------------------------------------- */}


      <div>
        <div>
          <b>
            <h2 className="relative text-[40px] text-[#EF7F1A] flex justify-center top-[-300px]">{t("io")}</h2>
          </b>
        </div>

        <div className="">
          <div className="rounded rounded-[10px] ml-[20px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px] relative top-[200px] h-[285px]">
            <button className="h-[100px]">
            </button>

            <img className="w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-90px] " src="https://kork.uz/assets/jpg/shirt-kids.jpg" alt="" />
          </div>
        </div>
      </div>

      {/* ----------------------------------- */}

      <div className="">
        <div className="rounded rounded-[10px] ml-[350px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px] relative top-[255px] h-[285px] ">
          <button className="h-[100px]">
          </button>

          <img className="w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-90px] " src="https://kork.uz/assets/jpg/sherwood-flag.jpg" alt="" />
        </div>
      </div>

      {/* -------------------------------------------- */}

      <div className="">
        <div className="rounded rounded-[10px] ml-[680px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px] relative top-[310px] h-[285px] ">
          <button className="h-[100px]">
          </button>

          <img className="w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-90px] " src="https://kork.uz/assets/jpg/vadalaska.jpg" alt="" />
        </div>
      </div>

      {/* --------------------------------------------- */}

      <div className="">
        <div className="rounded rounded-[10px] ml-[1010px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px] relative top-[365px] h-[285px] ">
          <button className="h-[100px]">
          </button>

          <img className="w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-90px] " src="https://kork.uz/assets/jpg/chicaco-cap.jpg" alt="" />
        </div>
      </div>

      {/* ------------------------------------- */}

      <div>
        <div>
          <b>
            <h2 className="relative text-[40px] text-[#EF7F1A] flex justify-center top-[550px]">{t("welcome")}</h2>
          </b>
        </div>
      </div>

      {/* ------------------------------------- */}

      <div className="relative top-[600px] ml-[140px]">
        <div className=" pl-[120px]">
          <button className="bg-[#EF7F1A33] px-[23px] py-[19px] rounded rounded-[5px] cursor-pointer"><span><span className="relative text-[20px] text-[#EF7F1A]"><MdOutlineMail /></span></span></button>
        </div>
        <br />

        <b className="pl-[127px] text-[20px]">
          {t("mo")}
        </b>

        <h1 className="ml-[30px] w-[200px] text-center relative text-[15px]">
          mirazizovmirmuhammad888@gmail.com
        </h1>
      </div>

      {/* ------------------------------------------------------- */}

      <div className="relative top-[466px] ml-[500px]">
        <div className=" pl-[120px]">
          <a href="tel: +998942117474">
            <button className="bg-[#EF7F1A33] px-[23px] py-[19px] rounded rounded-[5px] cursor-pointer"><span><span className="relative text-[20px] text-[#EF7F1A]"><FiPhone /></span></span></button>
          </a>
        </div>
        <br />

        <b className="pl-[127px] text-[20px]">
          {t("eo")}
        </b>

        <h1 className="ml-[50px] w-[200px] text-center relative text-[15px]">
          +998  94  211  74  74
        </h1>
      </div>

      {/* ---------------------------------------- */}

      <div className="relative top-[331px] ml-[880px]">
        <div className=" pl-[120px]">

          <button className="bg-[#EF7F1A33] px-[23px] py-[19px] rounded rounded-[5px] cursor-pointer"><span><span className="relative text-[20px] text-[#EF7F1A]"><FaLocationDot /></span></span></button>

        </div>
        <br />

        <b className="pl-[127px] text-[20px]">
          {t("no")}
        </b>

        <h1 className="ml-[50px] w-[200px] text-center relative text-[15px]">
          {t("bo")}
        </h1>
      </div>

{/* --------------------------------------------------------------- */}

{/* <div className="bg-[#9E8670] relative top-[350px]">
        <img className="h-[50px] cursor-pointer pl-[30px] w-[10px]" src="https://kork.uz/assets/png/footer-logo.png" alt="" />

</div> */}

    </div>
  )
}

export default App