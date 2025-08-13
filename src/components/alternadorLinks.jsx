import { useState } from "react";
import LinkAlternativo from "./Links.jsx";

export default function AlternadorLinks() {
  const [mostrarAlternativos, setMostrarAlternativos] = useState(false);

  const linksOriginales = [
    { title: "WCA Página Oficial", url: "https://www.worldcubeassociation.org", imagen: "/Icons/wca.png"}, //Mi idea es añadir la imagen de cada link acá
    { title: "Torneos Oficiales CO", url: "https://www.worldcubeassociation.org/competitions?region=CO", imagen: "/Icons/torneosCo.png" },
    { title: "WCA Live", url: "https://live.worldcubeassociation.org", imagen: "/Icons/wcaLive.png" },
    { title: "Material Público", url: "https://drive.google.com/drive/folders/1--Mlcs9igFmSw_VhX2ZhVGfJYAjRLqN5?usp=sharing", imagen: "/Icons/materialPublico.png" },
  ];

  const linksAlternativos = [
    { title: "CubeRoot", url: "https://www.cuberoot.me/", imagen: "/Icons/2222.svg" },
    { title: "CsTimer", url: "https://cstimer.net", imagen: "/Icons/cstimer.png" },
    { title: "Cubolandia", url: "https://cubolandia.web.app/", imagen: "/Icons/cubolandia.png" },
  ];


  let linksParaMostrar;

  if (mostrarAlternativos) {
    linksParaMostrar = linksAlternativos;
  } else {
    linksParaMostrar = linksOriginales;
  }


  return (
    
      <div className="flex flex-col items-center gap-y-8">
        {linksParaMostrar.map((link, index) => (
          <LinkAlternativo key={index} title={link.title} url={link.url} imagen={link.imagen} />
        ))}

        <div className="flex flex-col justify-center cursor-pointer w-full max-w-md">

          <button
            onClick={() => setMostrarAlternativos(!mostrarAlternativos)}
            className="w-full h-full flex items-center justify-center relative"
          >
                <span className="font-semibold flex-1 text-center">
                  {mostrarAlternativos ? "Volver" : "Más recursos"}
                </span>

                <img
                  src= "/Icons/mas.png"
                  alt=""
                  className="object-contain ml-2 scale-70"
                />

          </button>
        </div>
      </div>
    
  );
}
