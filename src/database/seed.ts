import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { ArtistEntity } from '../artist/artist.entity';
import { ArtworkEntity } from '../artwork/artwork.entity';
import { ExhibitionEntity } from '../exhibition/exhibition.entity';
import { ImageEntity } from '../image/image.entity';
import { MovementEntity } from '../movement/movement.entity';
import { MuseumEntity } from '../museum/museum.entity';
import { SponsorEntity } from '../sponsor/sponsor.entity';

const AppDataSource = new DataSource({
  type: 'sqlite',
  database: 'museum.db',
  entities: [ArtistEntity, ArtworkEntity, ExhibitionEntity, ImageEntity, MovementEntity, MuseumEntity, SponsorEntity],
  synchronize: true,
});

const museums = [
  { name: 'Museo Nacional de Colombia', description: 'El museo más antiguo de Colombia, fundado en 1823.', address: 'Cra. 7 #28-66', city: 'Bogotá', image: 'https://example.com/nacional.jpg', foundedBefore: 1823 },
  { name: 'Museo del Oro', description: 'Mayor colección de oro precolombino del mundo con más de 55.000 objetos.', address: 'Cl. 16 #5-41', city: 'Bogotá', image: 'https://example.com/oro.jpg', foundedBefore: 1939 },
  { name: 'Museo de Arte Moderno de Bogotá', description: 'Colección de arte moderno y contemporáneo colombiano.', address: 'Cl. 24 #6-00', city: 'Bogotá', image: 'https://example.com/mambo.jpg', foundedBefore: 1962 },
  { name: 'Museo Arqueológico Casa del Marqués', description: 'Cerámica precolombina de las principales culturas indígenas de Colombia.', address: 'Cra. 6 #7-43', city: 'Bogotá', image: 'https://example.com/arqueologico.jpg', foundedBefore: 1935 },
  { name: 'Museo de Antioquia', description: 'Alberga obras de Fernando Botero y arte regional antioqueño.', address: 'Cl. 52a #52-43', city: 'Medellín', image: 'https://example.com/antioquia.jpg', foundedBefore: 1888 },
  { name: 'Museo de Arte Moderno de Medellín', description: 'Arte contemporáneo en el corazón de Medellín.', address: 'Cl. 44 #19a-100', city: 'Medellín', image: 'https://example.com/mamm.jpg', foundedBefore: 1978 },
  { name: 'Museo Universitario de Antioquia', description: 'Ciencias naturales, arte e historia bajo un mismo techo universitario.', address: 'Ciudad Universitaria, Cl. 67 #53-108', city: 'Medellín', image: 'https://example.com/muua.jpg', foundedBefore: 1942 },
  { name: 'Museo de Arte de Pereira', description: 'Principal espacio de arte visual del eje cafetero colombiano.', address: 'Cl. 18 #11-22', city: 'Pereira', image: 'https://example.com/pereira.jpg', foundedBefore: 1984 },
  { name: 'Museo de Arte del Banco de la República', description: 'Arte colombiano desde la Colonia hasta el siglo XXI.', address: 'Cl. 11 #4-41', city: 'Bogotá', image: 'https://example.com/banrep.jpg', foundedBefore: 1957 },
  { name: 'Museo La Tertulia', description: 'Primer museo de arte moderno de Colombia, con énfasis en arte latinoamericano.', address: 'Av. Colombia #5-105', city: 'Cali', image: 'https://example.com/tertulia.jpg', foundedBefore: 1956 },
  { name: 'Louvre', description: 'El museo más visitado del mundo, con la Mona Lisa y la Venus de Milo.', address: 'Rue de Rivoli', city: 'París', image: 'https://example.com/louvre.jpg', foundedBefore: 1793 },
  { name: 'The British Museum', description: 'Historia y cultura de la humanidad con más de 8 millones de obras.', address: 'Great Russell St', city: 'Londres', image: 'https://example.com/british.jpg', foundedBefore: 1753 },
  { name: 'Metropolitan Museum of Art', description: 'Uno de los museos de arte más grandes del mundo.', address: '1000 Fifth Ave', city: 'Nueva York', image: 'https://example.com/met.jpg', foundedBefore: 1870 },
  { name: 'Museo del Prado', description: 'La pinacoteca más importante de España con obras de Velázquez y Goya.', address: 'C. de Ruiz de Alarcón, 23', city: 'Madrid', image: 'https://example.com/prado.jpg', foundedBefore: 1819 },
  { name: 'Museos Vaticanos', description: 'Obras maestras reunidas por los Papas, incluyendo la Capilla Sixtina.', address: 'Viale Vaticano', city: 'Roma', image: 'https://example.com/vaticano.jpg', foundedBefore: 1506 },
  { name: 'Galleria degli Uffizi', description: 'Mayor colección de arte renacentista con obras de Botticelli y Leonardo.', address: 'Piazzale degli Uffizi, 6', city: 'Florencia', image: 'https://example.com/uffizi.jpg', foundedBefore: 1765 },
  { name: 'Hermitage Museum', description: 'Uno de los museos más grandes del mundo con más de 3 millones de obras.', address: 'Palace Square, 2', city: 'San Petersburgo', image: 'https://example.com/hermitage.jpg', foundedBefore: 1764 },
  { name: 'Rijksmuseum', description: 'Museo nacional de Países Bajos dedicado al arte holandesa del siglo de oro.', address: 'Museumstraat 1', city: 'Ámsterdam', image: 'https://example.com/rijks.jpg', foundedBefore: 1800 },
  { name: 'Museum of Modern Art (MoMA)', description: 'Referente mundial del arte moderno y contemporáneo.', address: '11 W 53rd St', city: 'Nueva York', image: 'https://example.com/moma.jpg', foundedBefore: 1929 },
  { name: 'Museo Frida Kahlo', description: 'La Casa Azul donde vivió y trabajó la pintora mexicana Frida Kahlo.', address: 'Londres 247, Del Carmen', city: 'Ciudad de México', image: 'https://example.com/frida.jpg', foundedBefore: 1958 },
];

async function seed() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(MuseumEntity);
  await repo.save(museums);
  console.log(`✓ ${museums.length} museos insertados correctamente.`);
  await AppDataSource.destroy();
}

seed().catch(err => { console.error(err); process.exit(1); });
