export default function PhotoCredit({ info }) {
  const c = info.photoCredit;
  if (!c) return null;
  return <small className="photo-credit">Foto: <a href={c.fuente} target="_blank" rel="noreferrer">{c.autor}</a> · <a href={c.licenciaUrl} target="_blank" rel="noreferrer">{c.licencia}</a> · Encuadre circular</small>;
}
