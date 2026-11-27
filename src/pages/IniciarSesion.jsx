import { useEffect } from "react";
import FormularioInicio from "../components/FormularioInicio";
import { useTextos } from "../hooks/useTextos";

const lang = localStorage.getItem("lang") || "es";

export default function IniciarSesion({onSesionIniciada}) {
  const { textos, cargando, error } = useTextos(lang);
  const ingresarTextos = textos?.paginas?.ingresar;
  const nombrePagina = textos?.sitio?.nombre;
  const titulo = ingresarTextos?.presentacion?.lema;
  const beneficiosTextos = ingresarTextos?.presentacion?.beneficios;
  const formularioTextos = ingresarTextos?.formulario;
  const erroresApi = textos?.paginas?.ingresar?.errores
  return (
    <FormularioInicio
      onSesionIniciada={onSesionIniciada}
      nombreSitio={nombrePagina}
      elementosBeneficios={beneficiosTextos}
      formulario={formularioTextos}
      titulo={titulo}
      erroresApi={erroresApi}
    />
  );
}
