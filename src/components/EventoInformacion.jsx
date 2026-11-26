import { LuCalendarDays, LuClock, LuMapPin } from "react-icons/lu";

export default function EventoInformacion({ evento, textos, idioma }) {
  const traducciones = textos?.paginas?.detalleEvento;

  const fecha = new Date(evento.fecha);

  // Formatear la fecha según el idioma
  const fechaTexto = new Intl.DateTimeFormat(
    idioma === "en" ? "en-US" : "es-CO",
    {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "America/Bogota",
    },
  ).format(fecha);

  // Formatear la hora según el idioma
  const horaTexto = new Intl.DateTimeFormat(
    idioma === "en" ? "en-US" : "es-CO",
    {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "America/Bogota",
    },
  ).format(fecha);

  return (
    <section className="mt-8">
      {/* Categoría y edad mínima */}
      <div className="flex items-center gap-2">
        <span className="rounded-md bg-neutral-200 px-2 py-1 text-xs">
          {textos?.general?.categorias?.[evento.categoria] ?? evento.categoria}
        </span>

        <span className="rounded-md bg-neutral-200 px-2 py-1 text-xs">
          {evento.edadMinima === 0
            ? traducciones?.etiquetas?.todoPublico
            : traducciones?.etiquetas?.edadMinima?.replace(
                "{edad}",
                evento.edadMinima,
              )}
        </span>
      </div>

      {/* Título del evento */}
      <h1 className="mt-3 text-3xl font-bold tracking-tight lg:text-5xl">
        {evento.titulo}
      </h1>

      {/* Fecha, hora y lugar */}
      <div className="mt-6 flex flex-wrap gap-6">
        {/* Fecha */}
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-neutral-100 p-3">
            <LuCalendarDays size={22} />
          </div>

          <div>
            <p className="text-xs text-neutral-500">
              {traducciones?.info?.fecha}
            </p>

            <p className="text-sm">{fechaTexto}</p>
          </div>
        </div>

        {/* Hora */}
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-neutral-100 p-3">
            <LuClock size={22} />
          </div>

          <div>
            <p className="text-xs text-neutral-500">
              {traducciones?.info?.hora}
            </p>

            <p className="text-sm">{horaTexto}</p>
          </div>
        </div>

        {/* Lugar */}
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-neutral-100 p-3">
            <LuMapPin size={22} />
          </div>

          <div>
            <p className="text-xs text-neutral-500">
              {traducciones?.info?.lugar}
            </p>

            <p className="text-sm">
              {evento.recinto?.nombre}, {evento.recinto?.ciudad}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
