-- Seed data: 20 museums for testing filters and pagination
-- Run against the SQLite database after the application creates the schema

INSERT INTO museum_entity (id, name, description, address, city, image, "foundedBefore") VALUES
  ('11111111-1111-1111-1111-111111111101', 'Museo Nacional de Colombia', 'El museo más antiguo de Colombia fundado en 1823.', 'Cra. 7 #28-66', 'Bogotá', 'https://example.com/museo-nacional.jpg', 1900),
  ('11111111-1111-1111-1111-111111111102', 'Museo de Arte Moderno de Bogotá', 'Colección de arte moderno y contemporáneo colombiano.', 'Cl. 24 #6-00', 'Bogotá', 'https://example.com/mambo.jpg', 1960),
  ('11111111-1111-1111-1111-111111111103', 'Museo del Oro', 'La mayor colección de piezas de oro precolombino del mundo.', 'Cl. 16 #5-41', 'Bogotá', 'https://example.com/museo-oro.jpg', 1940),
  ('11111111-1111-1111-1111-111111111104', 'Museo de Antioquia', 'Obras de Fernando Botero y arte regional.', 'Cl. 52a #52-43', 'Medellín', 'https://example.com/museo-antioquia.jpg', 1950),
  ('11111111-1111-1111-1111-111111111105', 'Museo de Arte Moderno de Medellín', 'Arte contemporáneo en el corazón de Medellín.', 'Cl. 44 #19a-100', 'Medellín', 'https://example.com/mamm.jpg', 1978),
  ('11111111-1111-1111-1111-111111111106', 'Museo Universitario Universidad de Antioquia', 'Ciencia, arte e historia en un solo lugar.', 'Ciudad Universitaria', 'Medellín', 'https://example.com/muua.jpg', 1942),
  ('11111111-1111-1111-1111-111111111107', 'Museo de Arte de Pereira', 'Arte visual del eje cafetero colombiano.', 'Cl. 18 #11-22', 'Pereira', 'https://example.com/museo-pereira.jpg', 1984),
  ('11111111-1111-1111-1111-111111111108', 'Museo Arqueológico Nacional', 'Hallazgos arqueológicos de todo el territorio nacional.', 'Cra. 6 #7-43', 'Bogotá', 'https://example.com/museo-arqueologico.jpg', 1935),
  ('11111111-1111-1111-1111-111111111109', 'Louvre', 'El museo más visitado del mundo con obras como la Mona Lisa.', 'Rue de Rivoli', 'Paris', 'https://example.com/louvre.jpg', 1800),
  ('11111111-1111-1111-1111-111111111110', 'The British Museum', 'Historia y cultura de la humanidad desde la antigüedad.', 'Great Russell St', 'Londres', 'https://example.com/british-museum.jpg', 1759),
  ('11111111-1111-1111-1111-111111111111', 'Metropolitan Museum of Art', 'Uno de los museos de arte más grandes del mundo.', '1000 Fifth Ave', 'New York', 'https://example.com/met.jpg', 1870),
  ('11111111-1111-1111-1111-111111111112', 'Museo del Prado', 'La pinacoteca más importante de España.', 'C. de Ruiz de Alarcón, 23', 'Madrid', 'https://example.com/prado.jpg', 1819),
  ('11111111-1111-1111-1111-111111111113', 'Museos Vaticanos', 'Obras maestras de la historia del arte cristiano.', 'Viale Vaticano', 'Roma', 'https://example.com/vaticano.jpg', 1506),
  ('11111111-1111-1111-1111-111111111114', 'Uffizi Gallery', 'La mayor colección de arte renacentista italiano.', 'Piazzale degli Uffizi', 'Florencia', 'https://example.com/uffizi.jpg', 1765),
  ('11111111-1111-1111-1111-111111111115', 'Hermitage Museum', 'Uno de los museos más grandes del mundo con más de 3 millones de obras.', 'Palace Square', 'San Petersburgo', 'https://example.com/hermitage.jpg', 1764),
  ('11111111-1111-1111-1111-111111111116', 'Rijksmuseum', 'Arte y historia holandesa del siglo de oro.', 'Museumstraat 1', 'Ámsterdam', 'https://example.com/rijksmuseum.jpg', 1800),
  ('11111111-1111-1111-1111-111111111117', 'Museum of Modern Art (MoMA)', 'Arte moderno y contemporáneo de los siglos XX y XXI.', '11 W 53rd St', 'New York', 'https://example.com/moma.jpg', 1929),
  ('11111111-1111-1111-1111-111111111118', 'National Museum of Tokyo', 'La colección más grande de arte japonés del mundo.', '13-9 Uenokoen', 'Tokio', 'https://example.com/tokyo-national.jpg', 1872),
  ('11111111-1111-1111-1111-111111111119', 'Museo Soumaya', 'Colección de arte de Carlos Slim con obras de Rodin y más.', 'Miguel de Cervantes Saavedra', 'Ciudad de México', 'https://example.com/soumaya.jpg', 1994),
  ('11111111-1111-1111-1111-111111111120', 'Museo Frida Kahlo', 'La Casa Azul donde vivió la pintora mexicana.', 'Londres 247', 'Ciudad de México', 'https://example.com/frida.jpg', 1958);
