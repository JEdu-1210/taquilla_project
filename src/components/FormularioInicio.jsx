import { useState } from "react";
import Icono from "./Icono";
export default function FormularioInicio({
  nombreSitio,
  titulo,
  elementosBeneficios,
  formulario,
}) {
  const [isShowPassword, setIsShowPassword] = useState(false);

  return (
    <div className="grid grid-cols-12  h-[700px] w-full">
      {/* Portada */}
      <div className="col-span-5 grid grid-rows-12 w-full  bg-black p-14">
        <div className="row-span-7 w-full h-full flex items-">
          <div className="bg-white text-black rounded-lg p-2 me-1 h-8 aspect-square">
            <Icono nombre={"ticket"} />
          </div>
          <div className="flex items-center h-8">
            <p className="text-white ">{nombreSitio}</p>
          </div>
        </div>
        <div className="row-span-5 h-full text-white w-lg">
          <h1 className="text-[52px] w-lg leading-14 font-semibold">
            {titulo}
          </h1>
          <div className="grid gap-3">
            <div className="text-lg bg-transparent flex">
              <div className="w-7 fit rounded-full bg-gray-400 flex items-center justify-center">
                <Icono nombre="check" />
              </div>
              {elementosBeneficios?.descubre}
            </div>
            <div className="text-lg bg-transparent flex">
              <div className="w-7 rounded-full bg-gray-400 flex items-center justify-center">
                <Icono nombre="check" />
              </div>
              {elementosBeneficios?.filtra}
            </div>
            <div className="text-lg bg-transparent flex">
              <div className="w-7 rounded-full bg-gray-400 flex items-center justify-center">
                <Icono nombre="check" />
              </div>
              {elementosBeneficios?.consulta}
            </div>
          </div>
        </div>
      </div>

      {/* Formulario */}
      <div className="col-span-7 w-full flex flex-col items-center justify-center">
        <form className="md:w-96 w-80 flex flex-col items-center justify-center">
          <h2 className="text-4xl text-gray-900 font-medium">
            {formulario?.titulo}
          </h2>
          <p className="text-sm text-gray-500/90 mt-3">
            {formulario?.subtitulo}
          </p>

          <div className="flex flex-col w-full bg-transparent gap-2">
            <label htmlFor="inp-mail">{formulario?.etiquetas?.correo}</label>
            <input
              type="email"
              placeholder={formulario?.etiquetas?.correo}
              className="rounded-lg border border-gray-600 h-12 bg-transparent text-black placeholder-gray-500/80 outline-none text-sm w-full px-3.5"
              required
            />
          </div>

          <div className="flex flex-col w-full bg-transparent  gap-2">
            {/* <input
              type="password"
              placeholder="Password"
              className="rounded-lg border border-gray-600 bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-12 px-3.5"
              required
            /> */}
            {/* Form Group */}
            <div className="max-w-sm w-full">
              <label className="block mb-2 text-sm text-gray-800">
                {formulario?.etiquetas?.clave}
              </label>
              <div className="relative">
                <input
                  id="hs-toggle-password"
                  type={isShowPassword ? "text" : "password"}
                  className="outline outline-gray-600 py-2.5 sm:py-3 ps-4 pe-10 block w-full bg-white border-gray-200  rounded-lg sm:text-sm text-gray-800  placeholder:text-gray-500  focus:border-blue-700  focus:ring-blue-700  disabled:opacity-50 disabled:pointer-events-none"
                  placeholder={formulario?.etiquetas?.clave}
                />
                <button
                  onClick={() => setIsShowPassword((prev) => !prev)}
                  title={
                    isShowPassword
                      ? formulario?.botones?.ocultarClave
                      : formulario?.botones?.mostrarClave
                  }
                  className="absolute inset-y-0 inset-e-0 flex items-center z-20 px-3 cursor-pointer text-gray-400 rounded-e-md focus:outline-hidden focus:text-blue-700"
                >
                  <Icono nombre={"eye"} />
                </button>
              </div>
            </div>
            {/* End Form Group */}
          </div>

          <div className="w-full flex items-center justify-between mt-8 text-gray-500/80">
            <div className="flex items-center gap-2">
              <input className="h-5" type="checkbox" id="checkbox" />

              <label className="text-sm" htmlFor="checkbox">
                {formulario?.etiquetas?.mantenerSesion}
              </label>
            </div>
            <a className="text-sm underline" href="#">
              {formulario?.enlaces?.olvidasteClave}
            </a>
          </div>

          <button
            type="submit"
            className="mt-8 w-full h-13 rounded-lg text-white bg-black hover:opacity-90 transition-opacity"
          >
            {formulario?.botones?.ingresar}
          </button>
          <p className="text-gray-500/90 text-sm mt-4">
            {formulario?.mensajes?.sinCuenta}
            <a className="text-indigo-400 hover:underline" href="#">
              {formulario?.enlaces?.crearCuenta}
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
