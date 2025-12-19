import i18n from "./i18n";

function Lang() {
  return (
    <div className="cursor-pointer relative top-[10px]">
      <button onClick={() => i18n.changeLanguage("uz")}>UZ</button>
      <button onClick={() => i18n.changeLanguage("en")}>EN</button>
      <button onClick={() => i18n.changeLanguage("ru")}>RU</button>
    </div>
  );
}

export default Lang;