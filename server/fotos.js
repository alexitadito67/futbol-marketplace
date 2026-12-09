// Fotografías de referencia con licencia abierta verificada en Wikimedia Commons.
const archivos = [
 ['Lionel Messi','Lionel Messi WC2022.jpg','Hossein Zohrevand / Tasnim News Agency','by/4.0','Lionel Andrés Messi Cuccittini','Messi'],
 ['Cristiano Ronaldo','Cristiano Ronaldo 2018 (4x5 cropped).jpg','Анна Нэсси / soccer.ru','by-sa/3.0','Cristiano Ronaldo dos Santos Aveiro'],
 ['Kylian Mbappe','Kylian Mbappé.jpg','Кирилл Венедиктов / soccer.ru','by-sa/3.0','Kylian Mbappé Lottin'],
 ['Erling Haaland','Erling Haaland 2023.jpg','Jacek Stanislawek','by-sa/4.0','Erling Braut Haaland'],
 ['Vinicius Junior','Vinícius Júnior.jpg','Agencia de Noticias ANDES / César Muñoz','by-sa/2.0','Vinicius Jr','Vini Jr','Vinícius José Paixão de Oliveira Júnior'],
 ['Jude Bellingham','Jude Bellingham England v Ghana 23 June 2026-028.jpg','Bryan Berlin / WikiPortraits','by-sa/4.0','Jude Victor William Bellingham'],
 ['Mohamed Salah','Mo Salah.jpg','Eric The Fish','by/2.0','Mohamed Salah Hamed Mahrous Ghaly','Mo Salah'],
 ['Harry Kane','Harry Kane 2023.jpg','Simon Walker / Number 10','by/2.0','Harry Edward Kane'],
 ['Kevin De Bruyne','De Bruyne.jpg','Кирилл Венедиктов / soccer.ru','by-sa/3.0'],
 ['Robert Lewandowski','Robert Lewandowski 2018 (cropped).jpg','Екатерина Лаут / soccer.ru','by-sa/3.0'],
 ['Luka Modric','Luka Modrić in 2018.jpg','Светлана Бекетова / soccer.ru','by-sa/3.0'],
 ['Neymar','Neymar 2018 (cropped 2).jpg','Balkan Photos','by-sa/2.0','Neymar Jr','Neymar da Silva Santos Júnior'],
 ['Virgil van Dijk','Virgil van Dijk 2019.jpg','@cfcunofficial (Chelsea Debs) London','by-sa/2.0'],
 ['Thibaut Courtois','Thibaut Courtois at the 2018 World Cup (cropped).jpg','Кирилл Венедиктов / soccer.ru','by-sa/3.0','Thibaut Nicolas Marc Courtois'],
 ['Rodri','Rodri Argentina v Spain 19 July 2026-183.jpg','Bryan Berlin / WikiPortraits','by-sa/4.0','Rodrigo Hernández Cascante']
];
export const normalizarNombre = v => String(v ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
export function buscarFoto(nombre, alternativo) {
  const claves = [nombre, alternativo].filter(Boolean).map(normalizarNombre);
  const fila = archivos.find(([n, , , , ...alias]) => [n,...alias].some(x => claves.includes(normalizarNombre(x))));
  if (!fila) return null;
  const [nombreCanonico, archivo, autor, licencia] = fila;
  const ruta = encodeURIComponent(archivo.replaceAll(' ', '_'));
  return { nombre: nombreCanonico, url: `https://commons.wikimedia.org/wiki/Special:FilePath/${ruta}?width=330`, fuente: `https://commons.wikimedia.org/wiki/File:${ruta}`, autor, licencia: `CC ${licencia.toUpperCase().replace('/', ' ')}`, licenciaUrl: `https://creativecommons.org/licenses/${licencia}/` };
}
