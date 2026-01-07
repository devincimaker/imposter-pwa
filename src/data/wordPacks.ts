import type { WordPack } from '../store/gameStore'

export const defaultWordPacks: WordPack[] = [
  {
    id: 'animals',
    name: 'Animales',
    icon: '🐾',
    words: [
      'Perro', 'Gato', 'Elefante', 'León', 'Tigre', 'Jirafa', 'Cebra', 'Mono',
      'Delfín', 'Ballena', 'Tiburón', 'Águila', 'Búho', 'Pingüino', 'Oso',
      'Lobo', 'Zorro', 'Conejo', 'Tortuga', 'Serpiente', 'Cocodrilo', 'Caballo',
      'Vaca', 'Cerdo', 'Oveja', 'Gallina', 'Pato', 'Mariposa', 'Abeja', 'Araña'
    ],
    hints: {
      'Perro': 'Mascota', 'Gato': 'Felino', 'Elefante': 'Safari', 'León': 'Rey',
      'Tigre': 'Rayas', 'Jirafa': 'Cuello', 'Cebra': 'África', 'Mono': 'Plátano',
      'Delfín': 'Océano', 'Ballena': 'Gigante', 'Tiburón': 'Dientes', 'Águila': 'Cielo',
      'Búho': 'Noche', 'Pingüino': 'Hielo', 'Oso': 'Bosque', 'Lobo': 'Manada',
      'Zorro': 'Astuto', 'Conejo': 'Zanahoria', 'Tortuga': 'Lento', 'Serpiente': 'Veneno',
      'Cocodrilo': 'Pantano', 'Caballo': 'Montar', 'Vaca': 'Leche', 'Cerdo': 'Granja',
      'Oveja': 'Lana', 'Gallina': 'Huevo', 'Pato': 'Lago', 'Mariposa': 'Flores',
      'Abeja': 'Miel', 'Araña': 'Telaraña'
    }
  },
  {
    id: 'anime',
    name: 'Anime',
    icon: '🎌',
    words: [
      'Naruto', 'Goku', 'Luffy', 'Pikachu', 'Totoro', 'Spirited Away', 'Death Note',
      'Attack on Titan', 'One Punch Man', 'Sailor Moon', 'Dragon Ball', 'Pokemon',
      'My Hero Academia', 'Demon Slayer', 'Fullmetal Alchemist', 'Evangelion',
      'Cowboy Bebop', 'Studio Ghibli', 'Akira', 'Ghost in the Shell', 'Bleach',
      'Hunter x Hunter', 'Jojo', 'Sword Art Online', 'Tokyo Ghoul', 'Fairy Tail',
      'One Piece', 'Doraemon', 'Shin Chan', 'Detective Conan'
    ],
    hints: {
      'Naruto': 'Ninja', 'Goku': 'Saiyan', 'Luffy': 'Pirata', 'Pikachu': 'Eléctrico',
      'Totoro': 'Bosque', 'Death Note': 'Cuaderno', 'Attack on Titan': 'Muralla',
      'One Punch Man': 'Calvo', 'Sailor Moon': 'Luna', 'Dragon Ball': 'Esferas',
      'Pokemon': 'Captura', 'My Hero Academia': 'Quirk', 'Demon Slayer': 'Katana',
      'Fullmetal Alchemist': 'Metal', 'Evangelion': 'Robot', 'Cowboy Bebop': 'Espacio',
      'Akira': 'Moto', 'Bleach': 'Espada', 'Hunter x Hunter': 'Cazador',
      'One Piece': 'Tesoro', 'Doraemon': 'Bolsillo', 'Detective Conan': 'Misterio'
    }
  },
  {
    id: 'movies',
    name: 'Películas',
    icon: '🎬',
    words: [
      'Titanic', 'Avatar', 'Star Wars', 'Harry Potter', 'El Padrino', 'Matrix',
      'Jurassic Park', 'Indiana Jones', 'Toy Story', 'Frozen', 'El Rey León',
      'Shrek', 'Los Vengadores', 'Spider-Man', 'Batman', 'Superman', 'Terminator',
      'E.T.', 'Regreso al Futuro', 'Forrest Gump', 'Gladiador', 'Piratas del Caribe',
      'Minions', 'Coco', 'Moana', 'Encanto', 'Inside Out', 'Up', 'WALL-E', 'Ratatouille'
    ],
    hints: {
      'Titanic': 'Barco', 'Avatar': 'Azul', 'Star Wars': 'Galaxia', 'Harry Potter': 'Magia',
      'El Padrino': 'Mafia', 'Matrix': 'Píldora', 'Jurassic Park': 'Dinosaurios',
      'Indiana Jones': 'Arqueólogo', 'Toy Story': 'Juguetes', 'Frozen': 'Hielo',
      'El Rey León': 'Sabana', 'Shrek': 'Ogro', 'Los Vengadores': 'Superhéroes',
      'Spider-Man': 'Telaraña', 'Batman': 'Murciélago', 'Superman': 'Capa',
      'Terminator': 'Robot', 'E.T.': 'Extraterrestre', 'Regreso al Futuro': 'Tiempo',
      'Forrest Gump': 'Correr', 'Gladiador': 'Roma', 'Piratas del Caribe': 'Tesoro',
      'Coco': 'México', 'Moana': 'Océano', 'Encanto': 'Colombia'
    }
  },
  {
    id: 'food',
    name: 'Comida',
    icon: '🍕',
    words: [
      'Pizza', 'Hamburguesa', 'Tacos', 'Sushi', 'Paella', 'Pasta', 'Lasaña',
      'Helado', 'Chocolate', 'Galletas', 'Pastel', 'Donut', 'Croissant', 'Pan',
      'Arroz', 'Pollo', 'Pescado', 'Ensalada', 'Sopa', 'Tortilla', 'Huevo',
      'Queso', 'Jamón', 'Fruta', 'Manzana', 'Plátano', 'Naranja', 'Fresa',
      'Café', 'Té', 'Jugo', 'Leche'
    ],
    hints: {
      'Pizza': 'Italia', 'Hamburguesa': 'América', 'Tacos': 'México', 'Sushi': 'Japón',
      'Paella': 'España', 'Pasta': 'Fideos', 'Lasaña': 'Capas', 'Helado': 'Frío',
      'Chocolate': 'Dulce', 'Galletas': 'Horno', 'Pastel': 'Cumpleaños', 'Donut': 'Agujero',
      'Croissant': 'Francia', 'Pan': 'Panadería', 'Arroz': 'Asia', 'Pollo': 'Ave',
      'Pescado': 'Mar', 'Ensalada': 'Verde', 'Sopa': 'Caliente', 'Tortilla': 'Huevo',
      'Queso': 'Leche', 'Jamón': 'Cerdo', 'Fruta': 'Vitaminas', 'Café': 'Cafeína'
    }
  },
  {
    id: 'health',
    name: 'Salud',
    icon: '🏥',
    words: [
      'Doctor', 'Enfermera', 'Hospital', 'Medicina', 'Vacuna', 'Jeringa', 'Pastilla',
      'Termómetro', 'Estetoscopio', 'Ambulancia', 'Emergencia', 'Cirugía', 'Operación',
      'Rayos X', 'Análisis', 'Sangre', 'Corazón', 'Pulmones', 'Cerebro', 'Hueso',
      'Músculo', 'Vendaje', 'Yeso', 'Muleta', 'Silla de ruedas', 'Camilla',
      'Receta', 'Farmacia', 'Vitamina', 'Dentista'
    ],
    hints: {
      'Doctor': 'Médico', 'Enfermera': 'Cuidado', 'Hospital': 'Clínica', 'Medicina': 'Cura',
      'Vacuna': 'Inmunidad', 'Jeringa': 'Aguja', 'Pastilla': 'Tragar', 'Termómetro': 'Fiebre',
      'Estetoscopio': 'Escuchar', 'Ambulancia': 'Sirena', 'Emergencia': 'Urgente',
      'Cirugía': 'Bisturí', 'Rayos X': 'Imagen', 'Análisis': 'Prueba', 'Sangre': 'Rojo',
      'Corazón': 'Latido', 'Pulmones': 'Respirar', 'Cerebro': 'Pensar', 'Hueso': 'Esqueleto',
      'Farmacia': 'Medicamentos', 'Dentista': 'Dientes'
    }
  },
  {
    id: 'sports',
    name: 'Deportes',
    icon: '⚽',
    words: [
      'Fútbol', 'Baloncesto', 'Tenis', 'Natación', 'Atletismo', 'Ciclismo', 'Boxeo',
      'Golf', 'Béisbol', 'Voleibol', 'Rugby', 'Hockey', 'Esquí', 'Snowboard',
      'Surf', 'Skate', 'Gimnasia', 'Karate', 'Judo', 'Taekwondo', 'Esgrima',
      'Escalada', 'Maratón', 'Triatlón', 'Bádminton', 'Ping Pong', 'Billar',
      'Dardos', 'Bolos', 'Ajedrez'
    ],
    hints: {
      'Fútbol': 'Gol', 'Baloncesto': 'Canasta', 'Tenis': 'Raqueta', 'Natación': 'Piscina',
      'Atletismo': 'Correr', 'Ciclismo': 'Bicicleta', 'Boxeo': 'Guantes', 'Golf': 'Hoyo',
      'Béisbol': 'Bate', 'Voleibol': 'Red', 'Rugby': 'Oval', 'Hockey': 'Palo',
      'Esquí': 'Nieve', 'Snowboard': 'Tabla', 'Surf': 'Ola', 'Skate': 'Ruedas',
      'Gimnasia': 'Flexibilidad', 'Karate': 'Cinturón', 'Judo': 'Llave',
      'Escalada': 'Montaña', 'Maratón': '42km', 'Ajedrez': 'Rey'
    }
  },
  {
    id: 'school',
    name: 'Escuela',
    icon: '📚',
    words: [
      'Profesor', 'Estudiante', 'Aula', 'Pizarra', 'Tiza', 'Borrador', 'Cuaderno',
      'Lápiz', 'Bolígrafo', 'Goma', 'Regla', 'Tijeras', 'Pegamento', 'Mochila',
      'Libro', 'Examen', 'Tarea', 'Deberes', 'Recreo', 'Comedor', 'Biblioteca',
      'Laboratorio', 'Gimnasio', 'Director', 'Secretaria', 'Consejero', 'Diploma',
      'Graduación', 'Uniforme', 'Campana'
    ],
    hints: {
      'Profesor': 'Enseñar', 'Estudiante': 'Aprender', 'Aula': 'Clase', 'Pizarra': 'Escribir',
      'Tiza': 'Blanco', 'Cuaderno': 'Notas', 'Lápiz': 'Madera', 'Bolígrafo': 'Tinta',
      'Goma': 'Borrar', 'Regla': 'Medir', 'Tijeras': 'Cortar', 'Pegamento': 'Pegar',
      'Mochila': 'Espalda', 'Libro': 'Leer', 'Examen': 'Prueba', 'Tarea': 'Casa',
      'Recreo': 'Descanso', 'Biblioteca': 'Silencio', 'Laboratorio': 'Experimento',
      'Gimnasio': 'Ejercicio', 'Director': 'Jefe', 'Graduación': 'Título'
    }
  },
  {
    id: 'fantasy',
    name: 'Fantasía',
    icon: '🧙',
    words: [
      'Dragón', 'Unicornio', 'Hada', 'Bruja', 'Mago', 'Elfo', 'Enano', 'Ogro',
      'Troll', 'Vampiro', 'Hombre Lobo', 'Zombi', 'Fantasma', 'Momia', 'Sirena',
      'Centauro', 'Fénix', 'Grifo', 'Pegaso', 'Minotauro', 'Medusa', 'Cíclope',
      'Duende', 'Gnomo', 'Gigante', 'Rey', 'Reina', 'Princesa', 'Caballero', 'Castillo'
    ],
    hints: {
      'Dragón': 'Fuego', 'Unicornio': 'Cuerno', 'Hada': 'Alas', 'Bruja': 'Escoba',
      'Mago': 'Varita', 'Elfo': 'Orejas', 'Enano': 'Mina', 'Ogro': 'Verde',
      'Troll': 'Puente', 'Vampiro': 'Sangre', 'Hombre Lobo': 'Luna', 'Zombi': 'Cerebro',
      'Fantasma': 'Invisible', 'Momia': 'Egipto', 'Sirena': 'Cola', 'Centauro': 'Caballo',
      'Fénix': 'Renacer', 'Grifo': 'León', 'Pegaso': 'Volar', 'Minotauro': 'Laberinto',
      'Medusa': 'Piedra', 'Duende': 'Oro', 'Gigante': 'Grande', 'Castillo': 'Torre'
    }
  }
]

export function getRandomWord(packIds: string[], customPacks: WordPack[] = []): { word: string; hint?: string; packId: string } | null {
  const allPacks = [...defaultWordPacks, ...customPacks]
  const packs = allPacks.filter(p => packIds.includes(p.id))
  if (packs.length === 0) return null

  const pack = packs[Math.floor(Math.random() * packs.length)]
  const word = pack.words[Math.floor(Math.random() * pack.words.length)]
  const hint = pack.hints?.[word]

  return { word, hint, packId: pack.id }
}

export function getPackById(packId: string, customPacks: WordPack[] = []): WordPack | undefined {
  const allPacks = [...defaultWordPacks, ...customPacks]
  return allPacks.find(p => p.id === packId)
}
