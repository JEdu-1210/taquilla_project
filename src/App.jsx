import { useTextos } from "./hooks/useTextos.js";
import "./styles/App.css";
import Navbar from "./components/Navbar.jsx";
import { useEffect, useState } from "react";
import HomePage from "./pages/home.page.jsx";
import Explorar from "./pages/Explorar.jsx";
import DetalleEvento from "./pages/DetalleEvento.jsx";
import IniciarSesion from "./pages/IniciarSesion.jsx";

function leerSeleccion() {
  return window.location.hash.slice(1) || "inicio";
}

function App() {
  // Idioma por defecto: español
  //const [idioma, setIdioma] = useState("es");
  const [idioma, setIdioma] = useState(() => {
    return localStorage.getItem("lang") ?? "es";
  });
  const [activo, setActivo] = useState(leerSeleccion);
  const [consulta, setConsulta] = useState("");
  const [textoGrande, setTextoGrande] = useState(false);

  const datos = useTextos(idioma);
  const esDetalleEvento = activo.startsWith("evento/");
  const slug = esDetalleEvento ? activo.split("/")[1] : null;

  // Detectar cambios en la navegación
  useEffect(() => {
    function actualizar() {
      setActivo(leerSeleccion());
      setConsulta("");
    }

    window.addEventListener("hashchange", actualizar);

    return () => {
      window.removeEventListener("hashchange", actualizar);
    };
  }, []);

  // Actualizar idioma del documento
  useEffect(() => {
    document.documentElement.lang = idioma;
    localStorage.setItem("lang", idioma);
  }, [idioma]);

  // Ajustar tamaño del texto
  useEffect(() => {
    document.documentElement.style.fontSize = textoGrande ? "112%" : "";

    return () => {
      document.documentElement.style.fontSize = "";
    };
  }, [textoGrande]);

  // Función de búsqueda
  function buscar(valor) {
    setConsulta(valor);
    setActivo("evento");
    window.history.replaceState(null, "", "#evento");
  }

  return (
    <>
      <Navbar
        {...datos}
        idioma={idioma}
        cambiarIdioma={setIdioma}
        activo={activo}
        onBuscar={buscar}
        textoGrande={textoGrande}
        alternarTexto={() => setTextoGrande((valor) => !valor)}
      />

      {activo === "inicio" && (
        <HomePage idioma={idioma} textos={datos.textos} />
      )}
      {activo === "explorar" && (
        <Explorar textos={datos.textos} idioma={idioma} />
      )}
      {activo === "ingresar" && <IniciarSesion />}
      {esDetalleEvento && (
        <DetalleEvento slug={slug} textos={datos.textos} idioma={idioma} />
      )}
    </>
  );
}

export default App;
