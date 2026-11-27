import { useState } from "react";
import Icono from "./Icono";
import { LuCircleAlert, LuLoaderCircle } from "react-icons/lu";
import { iniciarSesion, obtenerSesion } from "../hooks/AutenticacionService";

export default function FormularioInicio({
  nombreSitio,
  titulo,
  elementosBeneficios,
  formulario,
  erroresApi,
  onSesionIniciada,
}) {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [errores, setErrores] = useState({});
  const [ingresando, setIngresando] = useState(false);
  const [errorSesion, setErrorSesion] = useState("");

  // Validación y autenticación
  async function validarFormulario(e) {
    e.preventDefault();

    if (ingresando) return;

    setErrorSesion("");

    const nuevosErrores = {};

    if (!correo.trim()) {
      nuevosErrores.correo = true;
    }

    if (!clave.trim()) {
      nuevosErrores.clave = true;
    }

    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length > 0) {
      return;
    }

    setIngresando(true);

    try {
      const resultado = await iniciarSesion(correo.trim(), clave);

      const sesion = await obtenerSesion();

      if (sesion) {
        onSesionIniciada(resultado.usuario);
      } else {
        setErrorSesion("conexion");
      }
    } catch (error) {
      if (error.status === 401) {
        setErrorSesion("credenciales");
      } else if (error instanceof TypeError) {
        setErrorSesion("conexion");
      } else {
        setErrorSesion("inesperado");
      }
    } finally {
      setIngresando(false);
    }
  }

  return (
    <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-12">
      {/* Portada */}
      <div className="hidden lg:col-span-5 lg:flex flex-col justify-between bg-[#141414] p-12">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-white text-black rounded-lg p-2 h-8 aspect-square">
            <Icono nombre="ticket" />
          </div>

          <div className="flex items-center h-8">
            <p className="font-semibold text-white">{nombreSitio}</p>
          </div>
        </div>

        {/* Título y beneficios */}
        <div className="w-full text-white">
          <h1 className="mb-6 text-4xl xl:text-5xl font-semibold leading-tight tracking-tight">
            {titulo}
          </h1>

          <div className="grid gap-4">
            <div className="flex items-center gap-3 text-sm text-neutral-300">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-700">
                <Icono nombre="check" />
              </div>

              {elementosBeneficios?.descubre}
            </div>

            <div className="flex items-center gap-3 text-sm text-neutral-300">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-700">
                <Icono nombre="check" />
              </div>

              {elementosBeneficios?.filtra}
            </div>

            <div className="flex items-center gap-3 text-sm text-neutral-300">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-700">
                <Icono nombre="check" />
              </div>

              {elementosBeneficios?.consulta}
            </div>
          </div>
        </div>
      </div>

      {/* Formulario */}
      <div className="lg:col-span-7 flex items-center justify-center bg-white px-6 py-12">
        <form
          onSubmit={validarFormulario}
          noValidate
          className="flex w-full max-w-sm flex-col gap-4"
        >
          {/* Encabezado */}
          <div className="mb-2 w-full">
            <h2 className="text-3xl font-bold tracking-tight text-[#141414]">
              {formulario?.titulo}
            </h2>

            <p className="mt-3 text-sm text-neutral-500">
              {formulario?.subtitulo}
            </p>
          </div>

          {/* Alerta de campos obligatorios */}
          {(errores.correo || errores.clave) && (
            <div
              role="alert"
              className="flex w-full gap-3 rounded-lg border border-red-500 bg-red-50 p-3"
            >
              <LuCircleAlert size={20} className="shrink-0 text-red-600" />

              <div>
                <h3 className="text-sm font-semibold">
                  {erroresApi?.camposObligatorios?.titulo}
                </h3>

                <p className="text-xs text-neutral-600">
                  {erroresApi?.camposObligatorios?.texto}
                </p>
              </div>
            </div>
          )}

          {/* Alerta de autenticación */}
          {errorSesion && (
            <div
              role="alert"
              className="flex w-full gap-3 rounded-lg border border-red-500 bg-red-50 p-3"
            >
              <LuCircleAlert size={20} className="shrink-0 text-red-600" />

              <div>
                <h3 className="text-sm font-semibold">
                  {erroresApi?.[errorSesion]?.titulo ??
                    erroresApi?.conexion?.titulo}
                </h3>

                <p className="text-xs text-neutral-600">
                  {erroresApi?.[errorSesion]?.texto}
                </p>
              </div>
            </div>
          )}

          {/* Correo electrónico */}
          <div className="flex w-full flex-col gap-2">
            <label htmlFor="inp-mail" className="text-sm font-medium">
              {formulario?.etiquetas?.correo}
            </label>

            <input
              id="inp-mail"
              type="email"
              autoComplete="email"
              value={correo}
              onChange={(e) => {
                setCorreo(e.target.value);

                if (e.target.value.trim()) {
                  setErrores((prev) => ({
                    ...prev,
                    correo: false,
                  }));
                }

                setErrorSesion("");
              }}
              placeholder={formulario?.placeholders?.correo}
              aria-invalid={!!errores.correo}
              disabled={ingresando}
              className={`h-12 w-full rounded-lg border
                px-3.5 text-sm text-black outline-none
                placeholder:text-neutral-400
                ${
                  errores.correo
                    ? "border-red-500"
                    : "border-neutral-300 focus:border-neutral-600"
                }`}
              required
            />

            {errores.correo && (
              <p className="text-xs text-red-600">
                {erroresApi?.correoObligatorio}
              </p>
            )}
          </div>

          {/* Contraseña */}
          <div className="flex w-full flex-col gap-2">
            <label htmlFor="hs-toggle-password" className="text-sm font-medium">
              {formulario?.etiquetas?.clave}
            </label>

            <div className="relative">
              <input
                id="hs-toggle-password"
                type={isShowPassword ? "text" : "password"}
                autoComplete="current-password"
                value={clave}
                onChange={(e) => {
                  setClave(e.target.value);

                  if (e.target.value.trim()) {
                    setErrores((prev) => ({
                      ...prev,
                      clave: false,
                    }));
                  }

                  setErrorSesion("");
                }}
                placeholder={formulario?.etiquetas?.clave}
                aria-invalid={!!errores.clave}
                disabled={ingresando}
                className={`h-12 w-full rounded-lg border
                  bg-white ps-4 pe-10 text-sm outline-none
                  ${
                    errores.clave
                      ? "border-red-500"
                      : "border-neutral-300 focus:border-neutral-600"
                  }`}
                required
              />

              {/* Mostrar y ocultar contraseña */}
              <button
                type="button"
                onClick={() => setIsShowPassword((prev) => !prev)}
                title={
                  isShowPassword
                    ? formulario?.botones?.ocultarClave
                    : formulario?.botones?.mostrarClave
                }
                aria-label={
                  isShowPassword
                    ? formulario?.botones?.ocultarClave
                    : formulario?.botones?.mostrarClave
                }
                className="absolute inset-y-0 inset-e-0 flex items-center px-3 cursor-pointer text-neutral-500"
              >
                <Icono nombre="eye" />
              </button>
            </div>

            {errores.clave && (
              <p className="text-xs text-red-600">
                {erroresApi?.claveObligatoria}
              </p>
            )}
          </div>

          {/* Mantener sesión y recuperar contraseña */}
          <div className="flex w-full flex-wrap items-center justify-between gap-3 text-neutral-600">
            <div className="flex items-center gap-2">
              <input
                className="h-4 w-4 accent-[#141414]"
                type="checkbox"
                id="checkbox"
              />

              <label className="text-xs" htmlFor="checkbox">
                {formulario?.etiquetas?.mantenerSesion}
              </label>
            </div>

            <a className="text-xs underline" href="#recuperar-clave">
              {formulario?.enlaces?.olvidasteClave}
            </a>
          </div>

          {/* Botón de ingresar */}
          <button
            type="submit"
            disabled={ingresando}
            className={`flex h-12 w-full items-center
              justify-center gap-2 rounded-lg text-sm
              font-medium text-white transition-colors
              ${
                ingresando
                  ? "cursor-not-allowed bg-neutral-700"
                  : "bg-[#141414] hover:bg-neutral-800"
              }`}
          >
            {ingresando && (
              <LuLoaderCircle size={18} className="animate-spin" />
            )}

            {ingresando
              ? formulario?.mensajes?.ingresando
              : formulario?.botones?.ingresar}
          </button>

          {/* Crear cuenta */}
          <p className="text-center text-xs text-neutral-500">
            {formulario?.mensajes?.sinCuenta}{" "}
            <a
              className="font-medium text-[#141414] underline"
              href="#crear-cuenta"
            >
              {formulario?.enlaces?.crearCuenta}
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
