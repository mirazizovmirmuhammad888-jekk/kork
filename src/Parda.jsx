import { useTranslation } from "react-i18next";
import Lang from "./Lang";
import { Link } from "react-router";
import { FiPhone } from "react-icons/fi";
import { FaLocationDot } from "react-icons/fa6";


function Parda() {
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



<div>
  <iframe  className="relative top-[50px] rounded rounded-[50px] ml-[100px]" width="1150" height="600" src="https://www.youtube.com/embed/HFGBUCjtmlc?si=ZbBTTzOluteqRmfc" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>






<div>
  <div>
   <b>
     <li className="text-[40px] flex justify-center relative top-[100px] text-[#EF7F1A]">
        {t("description")}
      </li>
   </b>
  </div>
  <p className="relative top-[200px] pb-[200px] text-[30px] pt-[20px] ml-[30px]">
        {t("ro")}
  </p>

  <p className="relative top-[50px] text-[30px] ml-[30px]">
    {t("co")}
  </p>
</div>

{/* ---------------------------------------- */}


<div className="relative top-[550px]">
  <b>
     <div className="ml-[15px] text-[#EF7F1A] relative top-[-420px] text-[40px]">
  {t("to")}
  </div>
  </b>

   <div>
      <p className="ml-[15px] text-[30px] relative top-[-430px]">
        {t("xo")}
      </p>
    </div>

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

{/* ---------------------------------------------- */}

<div>

<div>
 <b>
   <p className="ml-[30px] text-[#EF7F1A] relative top-[700px] text-[40px]">
    {t("qo")}
  </p>
 </b>

 <p className="relative top-[710px] text-[25px] w-[1300px] ml-[30px]">
  {t("hi")}
 </p>
</div>

</div>

{/* ---------------------------- */}

<div className="relative top-[650px]">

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

{/* --------------------------------------------- */}

<div className="relative top-[330px]">
<div>

        <div className="">
          <div className="rounded rounded-[10px] ml-[20px] border border-[#EAEAEA] pl-[10px] w-[315px] mt-[-340px] relative top-[200px] h-[285px]">
            <button className="h-[100px]">
            </button>

            <img className="w-[275px] h-[250px] rounded rounded-[5px] ml-[9px] relative top-[-90px] " src="https://kork.uz/assets/jpg/shirt-kids.jpg" alt="" />
          </div>
        </div>
      </div>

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
</div>

{/* ------------------------------------- */}

<div>
<p className="relative text-[25px] ml-[270px] top-[800px] w-[800px] text-center">
  {t("pi")}
</p>

<div>
<button className="btn w-[300px] h-[50px] bg-[#EF7F1A] cursor-pointer rounded rounded-[10px] ml-[520px] relative top-[850px] text-amber-50" onClick={()=>document.getElementById('my_modal_1').showModal()}>{t("ri")}</button>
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


</div>




    </div>



 


 
  )
}

export default Parda