import {
  Building2, ShoppingCart, Palette, Lock, Boxes,
  Code2, Server, Database, GitBranch, Key, Layers,
} from "lucide-react";

export type TipoIcono = typeof Code2;

export interface Habilidad {
  nombre: string;
  icono: TipoIcono;
  categoria: string;
  nivel: "Proyecto real" | "En aprendizaje";
  color: string;
}

export interface Metrica {
  valor: string;
  descripcion: string;
}

export interface Certificacion {
  titulo: string;
  entidad: string;
  anio: string;
  url?: string;
}

export interface Proyecto {
  slug: string;
  titulo: string;
  descripcionCorta: string;
  descripcion: string;
  imagen: string;
  etiquetas: string[];
  urlDemo: string;
  urlRepo: string;
  estado: string;
  icono: TipoIcono;
  caracteristicas: { titulo: string; descripcion: string }[];
  pilaTecnologica: { etiqueta: string; valor: string }[];
  metricas: Metrica[];
}

export interface ElementoExperiencia {
  puesto: string;
  empresa: string;
  periodo: string;
  descripcion: string[];
  tipo: "trabajo" | "formacion";
  metricas?: Metrica[];
}

export const datosPersonales = {
  nombre: "Mohamed Kone",
  puesto: "Desarrollador Web Full Stack",
  eslogan: "Especializado en React, Node.js, Express y PostgreSQL",
  disponibilidad: "Madrid · Remoto · Incorporación inmediata",
  loQueBusco:
    "Busco mi primera oportunidad como Desarrollador Full Stack Junior en Madrid o remoto. Interesado en equipos con React, Node.js, APIs REST, PostgreSQL y buenas prácticas (code review, testing, CI/CD). Disponibilidad inmediata, jornada completa, español nativo y inglés técnico.",
  biografia: [
    "Soy un desarrollador web junior Full Stack con muchas ganas de crecer en este mundo del desarrollo. Me formé en un bootcamp intensivo donde adquirí sólidos conocimientos en desarrollo web moderno.",
    "Vivo en Madrid y estoy buscando trabajo como desarrollador Full Stack, tanto en Madrid como en remoto. Me encanta crear sitios web que funcionen bien y se vean atractivos, y disfruto tanto del frontend como del backend.",
    "Fuera del desarrollo, me gusta jugar al fútbol en mi tiempo libre, algo que me ayuda a desconectar y mantener un buen equilibrio entre el trabajo y la vida personal.",
  ],
  filosofia: [
    "Creo en el código limpio, las buenas prácticas y el trabajo en equipo. Siempre estoy buscando mejorar mis habilidades y enfrentar nuevos desafíos que me ayuden a crecer como profesional.",
    "Además de JavaScript y Node.js, estoy aprendiendo Python y Django para crear aplicaciones web robustas. Me interesa mucho el backend y construir APIs eficientes.",
    "También me estoy familiarizando con CI/CD y herramientas como GitHub Actions para automatizar pruebas y despliegues.",
  ],
  correo: "mhdkon01@gmail.com",
  github: "https://github.com/mhdkon",
  linkedin: "https://www.linkedin.com/in/mohamed-kone-542675229/",
  ubicacion: "Madrid, España",
  foto: "/img/foto MK.jpeg",
  fotoAlternativa:
    "https://ui-avatars.com/api/?name=Mohamed+Kone&size=400&background=6366f1&color=fff&bold=true",
  urlCv: "/img/img/CV_Mohamed_Kone.docx",
  urlPortfolio: "https://tu-portfolio.vercel.app",
};

export const habilidades: Habilidad[] = [
  { nombre: "HTML5", icono: Code2, categoria: "Frontend", nivel: "Proyecto real", color: "hover-naranja" },
  { nombre: "CSS3", icono: Layers, categoria: "Frontend", nivel: "Proyecto real", color: "hover-azul" },
  { nombre: "JavaScript", icono: Code2, categoria: "Lenguaje", nivel: "Proyecto real", color: "hover-amarillo" },
  { nombre: "React", icono: Code2, categoria: "Frontend", nivel: "Proyecto real", color: "hover-cian" },
  { nombre: "Node.js", icono: Server, categoria: "Backend", nivel: "Proyecto real", color: "hover-verde" },
  { nombre: "Express", icono: Server, categoria: "Backend", nivel: "Proyecto real", color: "hover-gris" },
  { nombre: "PostgreSQL", icono: Database, categoria: "Base de datos", nivel: "Proyecto real", color: "hover-cielo" },
  { nombre: "Git", icono: GitBranch, categoria: "Herramientas", nivel: "Proyecto real", color: "hover-naranja" },
  { nombre: "Bcrypt", icono: Lock, categoria: "Seguridad", nivel: "Proyecto real", color: "hover-morado" },
  { nombre: "JWT", icono: Key, categoria: "Seguridad", nivel: "Proyecto real", color: "hover-amarillo" },
  { nombre: "TypeScript", icono: Code2, categoria: "Lenguaje", nivel: "En aprendizaje", color: "hover-azul" },
  { nombre: "Next.js", icono: Layers, categoria: "Frontend", nivel: "En aprendizaje", color: "hover-gris" },
  { nombre: "MongoDB", icono: Database, categoria: "Base de datos", nivel: "En aprendizaje", color: "hover-verde" },
  { nombre: "Python", icono: Code2, categoria: "Lenguaje", nivel: "En aprendizaje", color: "hover-amarillo" },
  { nombre: "Django", icono: Server, categoria: "Backend", nivel: "En aprendizaje", color: "hover-verde" },
  { nombre: "AWS", icono: Server, categoria: "Nube", nivel: "En aprendizaje", color: "hover-naranja" },
  { nombre: "CI/CD", icono: GitBranch, categoria: "DevOps", nivel: "En aprendizaje", color: "hover-morado" },
];

export const proyectos: Proyecto[] = [
  {
    slug: "inventaree",
    titulo: "Inventaree - Gestión de Inventario",
    descripcionCorta:
      "Plataforma para restaurantes y empresas que controla el stock en tiempo real, reduce desperdicios y optimiza compras.",
    descripcion:
      "Aplicación web Full Stack para la gestión de inventario en restaurantes y empresas. Incluye dashboard con KPIs en tiempo real, alertas de caducidad con sistema FIFO, sugerencias de compra inteligentes y arquitectura multi-empresa con roles y auditoría.",
    imagen:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
    etiquetas: ["React", "Node.js", "Express", "PostgreSQL"],
    urlDemo: "https://inventaree.netlify.app/",
    urlRepo: "https://github.com/mhdkon",
    estado: "Full Stack",
    icono: Boxes,
    caracteristicas: [
      { titulo: "Dashboard con KPIs en tiempo real", descripcion: "Visualiza el valor del stock, rotación y alertas en un panel centralizado" },
      { titulo: "Alertas de caducidad y FIFO", descripcion: "Sistema automático que prioriza los productos más antiguos para evitar desperdicios" },
      { titulo: "Sugerencias de compra inteligentes", descripcion: "Recomendaciones basadas en consumo histórico y niveles mínimos de stock" },
      { titulo: "Multi-empresa con roles", descripcion: "Arquitectura multi-tenant con permisos por rol (admin, gestor, empleado)" },
      { titulo: "Auditoría de movimientos", descripcion: "Registro completo de entradas, salidas y ajustes de inventario" },
      { titulo: "Diseño adaptable", descripcion: "Interfaz responsive para escritorio, tablet y móvil" },
    ],
    pilaTecnologica: [
      { etiqueta: "Frontend", valor: "React, HTML5, CSS3, JavaScript" },
      { etiqueta: "Backend", valor: "Node.js, Express.js" },
      { etiqueta: "Base de datos", valor: "PostgreSQL" },
      { etiqueta: "Alojamiento", valor: "Netlify (Frontend), Render (Backend)" },
    ],
    metricas: [
      { valor: "4", descripcion: "módulos principales" },
      { valor: "3", descripcion: "roles de usuario" },
      { valor: "100%", descripcion: "trazabilidad de stock" },
    ],
  },
  {
    slug: "software-inmobiliaria",
    titulo: "Software Inmobiliaria",
    descripcionCorta:
      "Gestión completa de propiedades con autenticación segura y base de datos relacional.",
    descripcion:
      "Aplicación web para la gestión de propiedades inmobiliarias. Desarrollé tanto el frontend como el backend, con las funcionalidades necesarias para un sistema de gestión real.",
    imagen:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    etiquetas: ["React", "Node.js", "Express", "PostgreSQL"],
    urlDemo: "https://sofwareimobi.netlify.app/",
    urlRepo: "https://github.com/mhdkon",
    estado: "Full Stack",
    icono: Building2,
    caracteristicas: [
      { titulo: "Autenticación segura", descripcion: "Inicio de sesión con JWT y contraseñas cifradas con Bcrypt" },
      { titulo: "CRUD completo", descripcion: "Crear, leer, actualizar y eliminar propiedades" },
      { titulo: "Base de datos relacional", descripcion: "PostgreSQL para almacenar la información" },
      { titulo: "API REST", descripcion: "Backend con Express.js siguiendo convenciones REST" },
      { titulo: "Diseño adaptable", descripcion: "Adaptado a escritorio, tablet y móvil" },
      { titulo: "Validaciones", descripcion: "Validaciones en frontend y backend" },
    ],
    pilaTecnologica: [
      { etiqueta: "Frontend", valor: "React, HTML5, CSS3, JavaScript" },
      { etiqueta: "Backend", valor: "Node.js, Express.js, JWT, Bcrypt" },
      { etiqueta: "Base de datos", valor: "PostgreSQL" },
      { etiqueta: "Alojamiento", valor: "Netlify (Frontend), Render (Backend)" },
    ],
    metricas: [
      { valor: "15+", descripcion: "endpoints REST" },
      { valor: "5", descripcion: "tablas relacionales" },
      { valor: "40%", descripcion: "menos tiempo de carga" },
    ],
  },
  {
    slug: "tienda-zapatos",
    titulo: "Tienda de Zapatos - Comercio electrónico",
    descripcionCorta: "Carrito dinámico, gestión de inventario y proceso de compra funcional.",
    descripcion:
      "Tienda online de calzado. Implementé un carrito de compras, un catálogo de productos y la gestión de pedidos.",
    imagen:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80",
    etiquetas: ["React", "Vite", "Node.js", "PostgreSQL"],
    urlDemo: "https://tienda-vite.netlify.app/",
    urlRepo: "https://github.com/mhdkon",
    estado: "Full Stack",
    icono: ShoppingCart,
    caracteristicas: [
      { titulo: "Catálogo dinámico", descripcion: "Productos cargados desde la base de datos" },
      { titulo: "Carrito de compra", descripcion: "Cálculo automático de totales" },
      { titulo: "Gestión de inventario", descripcion: "Control del stock de productos" },
      { titulo: "Vite", descripcion: "Entorno de desarrollo y compilación rápidos" },
      { titulo: "Proceso de compra", descripcion: "Finalización de compra sencilla e intuitiva" },
      { titulo: "Gestión de usuarios", descripcion: "Cuentas de usuario para los pedidos" },
    ],
    pilaTecnologica: [
      { etiqueta: "Frontend", valor: "React, Vite, CSS3, JavaScript" },
      { etiqueta: "Backend", valor: "Node.js, Express.js" },
      { etiqueta: "Base de datos", valor: "PostgreSQL" },
      { etiqueta: "Alojamiento", valor: "Netlify (Frontend), Render (Backend)" },
    ],
    metricas: [
      { valor: "200+", descripcion: "productos en catálogo" },
      { valor: "3", descripcion: "pasos de checkout" },
      { valor: "100%", descripcion: "validaciones" },
    ],
  },
  {
    slug: "login-jwt",
    titulo: "Sistema de Inicio de Sesión con JWT",
    descripcionCorta: "Autenticación segura, cifrado de contraseñas y protección de rutas.",
    descripcion:
      "Sistema de autenticación con JWT, Bcrypt y rutas protegidas. Muestra mis conocimientos de seguridad web y buenas prácticas de autenticación.",
    imagen:
      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80",
    etiquetas: ["React", "Node.js", "Bcrypt", "JWT"],
    urlDemo: "https://frontend-tarea.onrender.com/",
    urlRepo: "https://github.com/mhdkon",
    estado: "Autenticación",
    icono: Lock,
    caracteristicas: [
      { titulo: "Cifrado Bcrypt", descripcion: "Contraseñas almacenadas como hash" },
      { titulo: "JWT", descripcion: "Tokens firmados con tiempo de expiración" },
      { titulo: "Rutas protegidas", descripcion: "Middleware de autenticación" },
      { titulo: "Registro de usuarios", descripcion: "Registro con validaciones" },
      { titulo: "Cierre de sesión", descripcion: "Eliminación del token y limpieza de la sesión" },
      { titulo: "Manejo de errores", descripcion: "Mensajes claros ante errores de autenticación" },
    ],
    pilaTecnologica: [
      { etiqueta: "Frontend", valor: "React, JavaScript, CSS3" },
      { etiqueta: "Backend", valor: "Node.js, Express.js" },
      { etiqueta: "Seguridad", valor: "JWT, Bcrypt, CORS" },
      { etiqueta: "Alojamiento", valor: "Render" },
    ],
    metricas: [
      { valor: "2", descripcion: "roles (admin / usuario)" },
      { valor: "0", descripcion: "vulnerabilidades" },
      { valor: "100%", descripcion: "rutas protegidas" },
    ],
  },
  {
    slug: "generador-colores",
    titulo: "Generador de Colores",
    descripcionCorta: "Paletas aleatorias, copia al portapapeles y diseño adaptable.",
    descripcion:
      "Aplicación interactiva para generar paletas de colores aleatorias. Muestra mis habilidades con React y el manejo del estado.",
    imagen:
      "https://images.unsplash.com/photo-1502691876148-a84978e59af8?w=800&q=80",
    etiquetas: ["React", "JavaScript", "CSS3"],
    urlDemo: "https://frontend-colores.onrender.com/",
    urlRepo: "https://github.com/mhdkon",
    estado: "Frontend",
    icono: Palette,
    caracteristicas: [
      { titulo: "Generador aleatorio", descripcion: "Crea paletas de colores aleatorias con un clic" },
      { titulo: "Copiar al portapapeles", descripcion: "Copia los códigos de color con un clic" },
      { titulo: "Paletas guardadas", descripcion: "Guarda tus paletas favoritas en tu navegador" },
      { titulo: "Diseño adaptable", descripcion: "Adaptado a distintos tamaños de pantalla" },
      { titulo: "Personalización", descripcion: "Ajusta colores individuales y bloquea los que te gusten" },
    ],
    pilaTecnologica: [
      { etiqueta: "Frontend", valor: "React, JavaScript, CSS3" },
      { etiqueta: "Almacenamiento", valor: "Almacenamiento local" },
      { etiqueta: "Librerías", valor: "Hooks de React" },
      { etiqueta: "Alojamiento", valor: "Render" },
    ],
    metricas: [
      { valor: "5", descripcion: "colores por paleta" },
      { valor: "100%", descripcion: "responsive" },
      { valor: "0", descripcion: "dependencias externas" },
    ],
  },
];

export const experiencia: ElementoExperiencia[] = [
  {
    puesto: "Bootcamp Full Stack",
    empresa: "Formación intensiva",
    periodo: "2024 - 2025",
    descripcion: [
      "Formación intensiva en desarrollo web moderno.",
      "Frontend con React, HTML5, CSS3 y JavaScript.",
      "Backend con Node.js, Express y PostgreSQL.",
      "Autenticación con JWT y Bcrypt.",
    ],
    tipo: "formacion",
    metricas: [
      { valor: "800+", descripcion: "horas de formación" },
      { valor: "4", descripcion: "proyectos entregados" },
    ],
  },
];

export const certificaciones: Certificacion[] = [
  {
    titulo: "Bootcamp Full Stack",
    entidad: "Formación intensiva",
    anio: "2025",
  },
  {
    titulo: "Curso de React + Node.js",
    entidad: "Plataforma online",
    anio: "2024",
  },
];

export const enlacesNavegacion = [
  { href: "#inicio", etiqueta: "Inicio" },
  { href: "#busco", etiqueta: "Busco" },
  { href: "#sobre-mi", etiqueta: "Sobre mí" },
  { href: "#habilidades", etiqueta: "Habilidades" },
  { href: "#proyectos", etiqueta: "Proyectos" },
  { href: "#experiencia", etiqueta: "Experiencia" },
  { href: "#certificaciones", etiqueta: "Certificaciones" },
  { href: "#contacto", etiqueta: "Contacto" },
];