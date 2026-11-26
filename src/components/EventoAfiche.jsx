export default function EventoAfiche({ evento }) {
  return (
    <div
      className="relative h-[220px] w-full overflow-hidden rounded-xl lg:h-[340px]"
      style={{
        background: `linear-gradient(
          135deg,
          ${evento.afiche?.color1 || "#777"},
          ${evento.afiche?.color2 || "#aaa"}
        )`
      }}
    >
      {/* Círculo inferior izquierdo */}
      <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-black/15" />

      {/* Círculo superior derecho */}
      <div className="absolute -right-24 -top-40 h-[500px] w-[500px] rounded-full bg-white/10" />
    </div>
  );
}