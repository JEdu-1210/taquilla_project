import { useTextos } from "./hooks/useTextos.js";
import "./styles/App.css";
import Navbar from "./components/Navbar.jsx";
import { useEffect, useState } from "react";
import HomePage from "./pages/home.page.jsx";
import Explorar from "./pages/Explorar.jsx";
import DetalleEvento from "./pages/DetalleEvento.jsx";
import IniciarSesion from "./pages/IniciarSesion.jsx";
import { cerrarSesion } from "./hooks/AutenticacionService.js";
import Aviso from "./components/Aviso.jsx";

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
  const [usuario, setUsuario] = useState(null);
  const [avisoSesion, setAvisoSesion] = useState(false);
  const [errorSesion, setErrorSesion] = useState(false);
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
  const ocultarNavbar = activo === "ingresar";
  function manejarInicioSesion(usuarioAutenticado) {
    setUsuario(usuarioAutenticado);
    window.location.hash = "#inicio";
  }
  async function manejarCerrarSesion() {
    try {
      await cerrarSesion();

      setUsuario(null);

      /* window.location.hash = "#inicio"; */ //Comentamos esta linea ya que al cerrar sesion me redirigia a la homePages
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  }
  return (
    <>
      {!ocultarNavbar && (
        <Navbar
          {...datos}
          usuario={usuario}
          onCerrarSesion={manejarCerrarSesion}
          idioma={idioma}
          cambiarIdioma={setIdioma}
          activo={activo}
          onBuscar={buscar}
          textoGrande={textoGrande}
          alternarTexto={() => setTextoGrande((valor) => !valor)}
        />
      )}
      {activo === "inicio" && (
        <HomePage idioma={idioma} textos={datos.textos} />
      )}
      {activo === "explorar" && (
        <Explorar textos={datos.textos} idioma={idioma} />
      )}
      {activo === "ingresar" && (
        <IniciarSesion onSesionIniciada={manejarInicioSesion} />
      )}
      {esDetalleEvento && (
        <DetalleEvento slug={slug} textos={datos.textos} idioma={idioma} />
      )}
    </>
  );
}

export default App;
