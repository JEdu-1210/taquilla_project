import { LuCalendarPlus } from "react-icons/lu";

export default function BotonCalendario({evento, textos}) {
  function formatoCalendario(fecha) {
    return fecha
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
  }
  const inicio = new Date(evento.fecha);
  const fin = new Date(inicio.getTime() + (evento.duracionMin ?? 120) * 60000);
  console.log("Evento completo:", evento);
console.log("Funciones:", evento.funciones);
  const parametros = new URLSearchParams({
    action: "TEMPLATE",
    text: evento.titulo,
    dates: `${formatoCalendario(inicio)}/${formatoCalendario(fin)}`,
  });
  const url = `https://calendar.google.com/calendar/render?${parametros.toString()}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-centergap-2 rounded-lg border border-neutral-300"
    >
      <LuCalendarPlus size={18} />{" "}
      {textos?.paginas?.confirmacion?.entrada?.botones?.agregarCalendario}
    </a>
  );
}
