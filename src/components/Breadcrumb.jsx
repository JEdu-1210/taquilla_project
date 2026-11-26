
import { LuChevronRight } from "react-icons/lu";
export default function Breadcrumb({ evento, textos }) {
  return (
    <nav className="mb-4 flex flex-wrap items-center gap-2 text-sm text-neutral-500">

      <a href="#inicio" className="hover:underline">
        {textos?.navbar?.enlaces?.inicio}
      </a>

      <LuChevronRight size={14} />

      <a href="#explorar" className="hover:underline">
        {textos?.navbar?.enlaces?.explorar}
      </a>

      <LuChevronRight size={14} />

      <span className="font-medium text-[#141414]">
        {evento.titulo}
      </span>

    </nav>
  );
}