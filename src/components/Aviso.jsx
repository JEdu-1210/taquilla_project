import { useEffect } from "react";
import { LuCircleCheck } from "react-icons/lu";

export default function Aviso({ texto, onCerrar }) {

  useEffect(() => {
    const temporizador = setTimeout(() => {
      onCerrar();
    }, 4000);

    return () => clearTimeout(temporizador);
  }, [onCerrar]);

  return (
    <div
      role="status"
      className="fixed right-4 top-20 z-50
                 flex items-center gap-3
                 rounded-lg border border-neutral-200
                 bg-white p-4 shadow-lg"
    >
      <LuCircleCheck size={20} />

      <p className="text-sm font-medium">
        {texto}
      </p>
    </div>
  );
}