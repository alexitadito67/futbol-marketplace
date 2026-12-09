import { useState } from 'react';

export default function PlayerPhoto({ info, className }) {
  const [fallo, setFallo] = useState(false);
  return <img key={info.id} src={!fallo && info.photo ? info.photo : '/avatar.svg'} alt={info.name} className={className} loading="lazy" referrerPolicy="no-referrer" onError={() => setFallo(true)} />;
}
