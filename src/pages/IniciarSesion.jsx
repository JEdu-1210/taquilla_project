import { useEffect } from "react";
import FormularioInicio from "../components/FormularioInicio";
import { useTextos } from "../hooks/useTextos";

const lang = localStorage.getItem("lang") || "es";

export default function IniciarSesion() {
  const { textos, cargando, error } = useTextos(lang);
  const ingresarTextos = textos?.paginas?.ingresar;
  const nombrePagina = textos?.sitio?.nombre;
  const titulo = ingresarTextos?.presentacion?.lema;
  const beneficiosTextos = ingresarTextos?.presentacion?.beneficios;
  const formularioTextos = ingresarTextos?.formulario;
  return (
    <FormularioInicio
      nombreSitio={nombrePagina}
      elementosBeneficios={beneficiosTextos}
      formulario={formularioTextos}
      titulo={titulo}
    />
  );
}
