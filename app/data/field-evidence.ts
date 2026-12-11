export interface FieldPhoto {
  src: string;
  title: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

interface EvidenceGroup {
  id: string;
  label: string;
  title: string;
  description: string;
  connection: string;
  photos: FieldPhoto[];
}

function photo(file: string, title: string, alt: string, caption: string, width = 960, height = 1280): FieldPhoto {
  return { src: `/${file}`, title, alt, caption, width, height };
}

export const fieldEvidence = {
  taller: {
    id: 'evidencias-taller',
    label: 'Producción e inventario',
    title: 'Del tablero al mueble: la operación del taller',
    description: 'El recorrido muestra materiales, piezas y productos en distintas etapas. Este entorno da contexto al inventario que el proyecto busca conectar con la tienda.',
    connection: 'El registro debe distinguir insumos, productos en proceso y muebles terminados para que producción, almacén y ventas consulten existencias con el mismo criterio.',
    photos: [
      photo('evidencias5.jpeg', 'Materiales y productos embalados', 'Interior del taller con cajas rotuladas GUIDO, tableros apilados y una transpaleta.', 'Las cajas, los tableros y los equipos de traslado comparten el área del taller. La fotografía permite reconocer los tipos de existencias presentes.'),
      photo('evidencias6.jpeg', 'Piezas en la zona de trabajo', 'Mesas de trabajo con piezas de tablero, cajas y mobiliario en proceso dentro del taller.', 'Se observan piezas apiladas sobre mesas y mobiliario en proceso. Este material requiere seguimiento antes de convertirse en producto disponible para venta.'),
    ],
  },
  puestos: {
    id: 'evidencias-puestos',
    label: 'Equipamiento existente',
    title: 'Los puestos desde los que se coordina la operación',
    description: 'Las fotografías documentan equipos de cómputo y superficies de trabajo en el local. Son una referencia para definir qué puestos se incorporarán a la propuesta de redes y servicios cloud.',
    connection: 'El levantamiento técnico deberá identificar cada equipo, su uso y sus conexiones antes de decidir qué se reutiliza y qué se adquiere.',
    photos: [
      photo('evidencias1.jpeg', 'Puesto junto a la zona de embalaje', 'Estación con monitor y teclado, junto a cajas de cartón rotuladas GUIDO.', 'Un equipo de cómputo se encuentra próximo a cajas de producto. Este punto relaciona el trabajo administrativo con el movimiento físico de mercadería.'),
      photo('evidencias4.jpeg', 'Detalle del equipo de escritorio', 'Equipo de escritorio con monitor cubierto por un paño, torre y teclado en una mesa de trabajo.', 'La vista permite reconocer el equipo y sus periféricos. Sus prestaciones y su estado se determinarán con el inventario técnico, sin deducirlos de la imagen.'),
      photo('evidencias13.jpeg', 'Área administrativa y documentación', 'Escritorio con equipo de cómputo, documentos, sillas y un dispositivo fijado a la pared.', 'La mesa reúne equipo y documentación de trabajo. El registro de operaciones debe contemplar a las personas que utilizan este espacio.'),
    ],
  },
  almacen: {
    id: 'evidencias-almacen',
    label: 'Almacén y mobiliario',
    title: 'Un recorrido por el espacio de almacenamiento',
    description: 'Estas vistas complementan las fotos generales del local: muestran la distribución de muebles, zonas de paso y productos dentro de la nave.',
    connection: 'Identificar ubicaciones físicas ayuda a plantear un registro que permita localizar productos y confirmar su disponibilidad antes de preparar pedidos.',
    photos: [
      photo('evidencias8.jpeg', 'Vista general de la nave', 'Vista amplia de una nave con muebles distribuidos a ambos lados y un recorrido central.', 'La vista general sitúa el mobiliario y los recorridos de circulación dentro del local.', 1280, 667),
      photo('evidencias9.jpeg', 'Distribución de módulos y muebles', 'Módulos de melamina y muebles de distintas dimensiones distribuidos en el interior del local.', 'Los módulos ocupan distintas posiciones dentro de un mismo espacio. La ubicación de cada producto es un dato útil para el control de existencias.', 1280, 739),
      photo('evidencias12.jpeg', 'Otra perspectiva del almacenamiento', 'Muebles altos y módulos de melamina bajo la cubierta de la nave, vistos desde otro ángulo.', 'Esta perspectiva permite observar otros sectores del área y complementa el recorrido del almacén.', 1280, 806),
    ],
  },
  entorno: {
    id: 'evidencias-entorno',
    label: 'Factores ambientales de la empresa',
    title: 'El entorno físico también condiciona el proyecto TI',
    description: 'El equipamiento del taller, las instalaciones existentes y los espacios de circulación forman parte del entorno donde se evaluará la instalación de la infraestructura propuesta.',
    connection: 'La visita técnica deberá definir ubicaciones y recorridos para la infraestructura TI en coordinación con los responsables del local. Estas fotos aportan contexto al levantamiento.',
    photos: [
      photo('evidencias7.jpeg', 'Equipo de elevación en el taller', 'Estructura azul de elevación con reja, mecanismo superior y tablero de control junto a la pared de la nave.', 'El equipo y su área de operación deben considerarse al ubicar los futuros puntos de trabajo y los recorridos de instalación.'),
      photo('evidencias10.jpeg', 'Instalación eléctrica existente', 'Tablero eléctrico junto a una escalera, señalización y un mueble protegido con plástico amarillo.', 'El tablero visible sitúa parte de la instalación existente. Su capacidad y las condiciones para conectar nuevos equipos requieren revisión técnica.', 920, 1280),
      photo('evidencias11.jpeg', 'Productos protegidos y espacio de paso', 'Muebles protegidos con plástico amarillo, módulos y materiales junto a un pasillo interior.', 'El embalaje y el espacio disponible son parte del entorno operativo que debe levantarse antes de proponer ubicaciones para equipos y cableado.'),
    ],
  },
  registros: {
    id: 'evidencias-registros',
    label: 'Registro y coordinación operativa',
    title: 'El punto de encuentro entre materiales y administración',
    description: 'Las fotos sitúan el trabajo administrativo junto a piezas, productos y anotaciones. Complementan el análisis de la coordinación entre áreas y del registro operativo descrito en el diagnóstico.',
    connection: 'La propuesta busca que los movimientos y las consultas se registren con criterios compartidos. La fragmentación de registros se analiza junto con la entrevista y los procedimientos del negocio.',
    photos: [
      photo('evidencias2.jpeg', 'Equipo, anotaciones y piezas de mobiliario', 'Equipo de cómputo con papeles adheridos y un módulo de mobiliario apoyado sobre una mesa cercana.', 'El equipo comparte el espacio con papeles y una pieza de mobiliario. La imagen ayuda a ubicar el contexto donde se realiza la coordinación diaria.'),
      photo('evidencias3.jpeg', 'Módulos junto al puesto de trabajo', 'Zona de trabajo con cajoneras, repisas, piezas de tablero y materiales próximos al escritorio.', 'La cercanía entre el puesto y los materiales vincula la operación física con las tareas de registro y seguimiento.'),
    ],
  },
  visita: {
    id: 'evidencias-visita',
    label: 'Levantamiento de información',
    title: 'Registro del recorrido de campo',
    description: 'La fotografía aportada por el equipo documenta su presencia frente al acceso del local y complementa el registro visual del interior.',
    connection: 'El recorrido fotográfico y la entrevista son insumos del diagnóstico. Su lectura conjunta permite relacionar lo observado con las necesidades expresadas por la empresa.',
    photos: [
      photo('evidencia_cara.png', 'Visita al local de Inversiones Guido', 'Un integrante del equipo frente al acceso de una nave con cerramiento metálico.', 'Registro del equipo en el acceso del local durante el trabajo de campo.', 1448, 1086),
    ],
  },
} satisfies Record<string, EvidenceGroup>;

export type FieldEvidenceGroup = keyof typeof fieldEvidence;
