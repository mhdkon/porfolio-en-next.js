export default function TituloSeccion({
  children,
  subtitulo,
}: {
  children: React.ReactNode;
  subtitulo?: string;
}) {
  return (
    <div className="titulo-seccion">
      <h2>{children}</h2>
      {subtitulo && <p>{subtitulo}</p>}
      <div className="separador" />
    </div>
  );
}
