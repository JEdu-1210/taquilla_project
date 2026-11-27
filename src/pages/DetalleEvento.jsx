import { useEffect, useState } from "react";
import {
  obtenerDetalleEvento,
  buscarEventos,
} from "../services/eventosService.js";
import EventoAfiche from "../components/EventoAfiche.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import EventoInformacion from "../components/EventoInformacion.jsx";
import EventoDescripcion from "../components/EventoDescripcion.jsx";
import SeccionEventos from "../components/SeccionEventos.jsx";
import Footer from "../components/Footer.jsx";
import BotonCalendario from "../components/BotonCalendario.jsx";
export default function DetalleEvento({ slug, textos, idioma }) {
  const [evento, setEvento] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [relacionados, setRelacionados] = useState([]);
  useEffect(() => {
    let vigente = true;

    async function cargarEvento() {
      setCargando(true);
      setError("");
      setEvento(null);

      try {
        const datos = await obtenerDetalleEvento(slug);
        if (vigente) setEvento(datos);
      } catch (err) {
        if (vigente) setError(err.message);
      } finally {
        if (vigente) setCargando(false);
      }
    }

    cargarEvento();

    return () => {
      vigente = false;
    };
  }, [slug]);
  useEffect(() => {
    if (!evento) return;

    let vigente = true;

    async function cargarRelacionados() {
      try {
        const datos = await buscarEventos({
          ciudad: evento.recinto?.ciudad,
          categoria: evento.categoria,
        });

        const filtrados = datos.filter(
          (item) =>
            item.id !== evento.id &&
            item.categoria === evento.categoria &&
            item.recinto?.ciudad === evento.recinto?.ciudad,
        );

        if (vigente) {
          setRelacionados(filtrados.slice(0, 4));
        }
      } catch (err) {
        console.error(err);
      }
    }

    setRelacionados([]);
    cargarRelacionados();

    return () => {
      vigente = false;
    };
  }, [evento]);
  if (cargando) {
    return <p>{textos?.estados?.cargando?.indicador}</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!evento) {
    return <p>{textos?.errores?.no_encontrado}</p>;
  }

  return (
    <>
      <main className="mx-auto max-w-7xl px-6 py-8">
        <Breadcrumb evento={evento} textos={textos} />
        <EventoAfiche evento={evento} />
        <EventoInformacion evento={evento} textos={textos} idioma={idioma} />

        <BotonCalendario evento={evento} textos={textos} />
        <EventoDescripcion evento={evento} textos={textos} />
        <SeccionEventos
          compacto={true}
          titulo={textos?.paginas?.detalleEvento?.relacionados?.titulo}
          eventos={relacionados}
          idioma={idioma}
          textoEventoCardPrecio={textos?.componentes?.precio?.desde}
          verEventosBotones={
            textos?.paginas?.inicio?.tarjeta?.botones?.verEvento
          }
          textosCategorias={textos?.general?.categorias}
          textosSinEventos={textos?.errores}
        />
      </main>
      <Footer textos={textos?.footer} taquilla={textos?.sitio?.nombre} />
    </>
  );
}
