import { useState } from "react";
import { LuMapPin } from "react-icons/lu";

export default function EventoDescripcion({ evento, textos }) {
  const [pestana, setPestana] = useState("descripcion");
  const traducciones = textos?.paginas?.detalleEvento;

  return (
    <section className="mt-8">
      {/* Botones de navegación */}
      <div className="flex gap-8 border-b border-neutral-200">
        <button
          onClick={() => setPestana("descripcion")}
          className={`pb-3 text-sm ${
            pestana === "descripcion"
              ? "border-b-2 border-black font-semibold"
              : "text-neutral-500"
          }`}
        >
          {traducciones?.pestanas?.descripcion}
        </button>

        <button
          onClick={() => setPestana("ubicacion")}
          className={`pb-3 text-sm ${
            pestana === "ubicacion"
              ? "border-b-2 border-black font-semibold"
              : "text-neutral-500"
          }`}
        >
          {traducciones?.pestanas?.comoLlegar}
        </button>

        <button
          onClick={() => setPestana("politicas")}
          className={`pb-3 text-sm ${
            pestana === "politicas"
              ? "border-b-2 border-black font-semibold"
              : "text-neutral-500"
          }`}
        >
          {traducciones?.pestanas?.politicas}
        </button>
      </div>

      {/* Contenido de descripción */}
      {pestana === "descripcion" && (
        <div className="mt-8">
          <h2 className="text-xl font-bold">{traducciones?.descripcion?.titulo}</h2>

          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            {evento.descripcion}
          </p>
        </div>
      )}

      {/* Contenido de ubicación */}
      {(pestana === "descripcion" || pestana === "ubicacion") && (
        <div className="mt-8">
          <h2 className="text-xl font-bold">{traducciones?.pestanas?.comoLlegar}</h2>

          <div className="mt-4 flex h-52 w-full flex-col items-center justify-center gap-2 rounded-xl bg-neutral-100">
            <LuMapPin size={26} />

            <span className="text-sm text-neutral-500">{traducciones?.mapa?.titulo}</span>
          </div>

          <p className="mt-4 text-sm text-neutral-600">
            {evento.recinto?.nombre} · {evento.recinto?.direccion},{" "}
            {evento.recinto?.ciudad}
          </p>
        </div>
      )}

      {/* Contenido de políticas */}
      {pestana === "politicas" && (
        <div className="mt-8">
          <h2 className="text-xl font-bold">Políticas</h2>

          <p className="mt-3 text-sm text-neutral-600">
            {evento.edadMinima === 0
              ? traducciones?.etiquetas?.todoPublico
              : traducciones?.etiquetas?.edadMinima?.replace(
                  "{edad}",
                  evento.edadMinima,
                )}
          </p>
        </div>
      )}
    </section>
  );
}
