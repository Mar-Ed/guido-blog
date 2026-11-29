# Implementación de infraestructura de redes y servicios cloud para la gestión de inventario, ventas y facturación electrónica en Inversiones Guido

Portal web académico interactivo del proyecto del curso **Formulación de Proyectos TI** desarrollado por estudiantes de Ingeniería de Sistemas de la **Universidad Nacional Tecnológica de Lima Sur (UNTELS)**.

El proyecto aborda el **Proceso de Identificación de Stakeholders** basado en el marco de trabajo **PMBOK**, enfocado estrictamente en la **Gestión de Infraestructura, Procesos y Logística de TI** (sin desarrollo de software ni programación, cero código) para la empresa de muebles **INVERSIONES GRANDES IDEAS S.A.C** (Nombre Comercial: *Inversiones Guido* &bull; RUC: **20563735865**), ubicada en el Parque Industrial de Villa El Salvador, Lima.

---

## 🎯 Enfoque del Proyecto (Defensa ante el Jurado / Expo)

> **"Profesor, nuestro proyecto no es de desarrollo de software ni programación. Es un proyecto de Infraestructura de Tecnologías de Información. Evaluamos la factibilidad de equipar a Inversiones Guido con redes de comunicación, terminales POS físicas, lectoras de barras y la contratación de servicios de infraestructura cloud para conectar el almacén con la tienda de Villa El Salvador y cumplir con la SUNAT."**

---

## 🏗️ Los 3 Componentes de Infraestructura de TI

1. **Hardware e Infraestructura Física:**
   - Instalación de puntos de red, cableado estructurado, lectoras de código de barras físicas, impresoras térmicas de tickets y terminales POS en caja.

2. **Servicios Cloud / SaaS (Infraestructura de TI):**
   - Adquisición y configuración de una solución cloud en la nube para la gestión de inventario y facturación electrónica SUNAT (sin programar, solo implementación de infraestructura y configuración).

3. **Procesos, Conectividad y Redes:**
   - Optimización del ancho de banda y conectividad segura para la comunicación en tiempo real entre el almacén/taller y la tienda de Villa El Salvador.

---

## 🚀 Estructura del Blog (Alineado al PMBOK)

1. **1. Contexto Empresarial & Identificación Fiscal (SUNAT):**
   - Ficha de Registro Oficial SUNAT (Razón Social, RUC 20563735865, Estado Activo, Condición Habido).
   - Componentes de Infraestructura Tecnológica, Redes y Cloud.
   - **Lienzo Business Model Canvas (BMC)** de 9 bloques adaptado al proyecto TI.
   - Galería de evidencias fotográficas de campo (Taller de Fabricación, Oficina Administrativa y Showroom).

**Análisis del problema, objetivos y alternativas de solución:**

- Árbol de problemas con causas directas e indirectas y sus efectos.
- Correspondencia entre causas y medios, problema central y objetivo SMART, efectos y fines.
- Comparación de mejora local, infraestructura centralizada y redes con servicios cloud gestionados.
- Gráficos descargables en PNG y SVG, y una versión en texto de cada árbol.
- Metas propuestas y aspectos pendientes de validación diferenciados de las evidencias del diagnóstico.
- **6.2. Identificación y organización de acciones:** acciones comunes y paquetes específicos de A1, A2 y A3, entregables y responsables propuestos.
- **7. Evaluación y justificación de alternativas**, con requisitos mínimos y comparación cualitativa en **7.1**, más una ponderación propuesta pendiente de calificaciones sustentadas.
- **7.2. Análisis costo-beneficio y costo-efectividad:** fórmulas de VAN, B/C y CE y datos necesarios para calcularlos. Los resultados económicos permanecen pendientes de cotizaciones finales y medición de beneficios y efectos.
- **7.3. Estimación de costos:** presupuesto referencial de A3 por las ocho fases del Gantt, inversión inicial, reserva y doce mensualidades. Incluye cantidades, horas-persona propuestas, fuentes comerciales y supuestos; permite simular la reutilización de computadoras y modificar la reserva.

El contenido está en `app/data/project-analysis.json`. Para regenerar los gráficos después de editarlo:

```bash
node scripts/export-project-analysis.mjs
```

Las acciones organizadas y los criterios de evaluación están en `app/data/alternative-evaluation.json`. Las referencias metodológicas se enlazan en el apartado económico del blog.

El presupuesto está en `app/data/project-costs.json` y su cálculo en `app/lib/project-costs.ts`. El escenario base supone dos puestos en un mismo local, 132 horas-persona a S/ 60, una reserva de 10 % y precios constantes: S/ 17 006 de implementación con reserva, S/ 473 al mes y S/ 22 682 por implementación más doce mensualidades. Las duraciones de la [conversación compartida en Claude](https://claude.ai/share/0bd96e65-2c68-45ef-be06-54dd9d490c43) sirven de referencia de fases; las horas y tarifas son supuestos nuevos, no una cotización ni jornadas completas de todas las semanas del Gantt. Antes de aprobar, confirmar diagnóstico, licencias, conectividad entre áreas, impuestos y precios con proveedores. No se calcula rentabilidad con beneficios inventados.

Para verificar los cálculos del presupuesto:

```bash
node --test scripts/project-costs.test.mjs
```

**Cronograma del proyecto — ProjectLibre:**

- Diagrama general y los ocho detalles de fases, de 1.1 a 1.8, a partir de las imágenes de `public/gannt/`.
- Acceso desde el menú lateral, navegación por fases, vista de cada imagen completa y descarga.
- Cada gráfico referencia su elaboración en ProjectLibre y la [carpeta de Google Drive con los archivos del proyecto](https://drive.google.com/drive/folders/1jEmmyDrWjCymvd98q0-Bu_jQ4eC5yn3S?usp=drive_link).
- Los títulos, descripciones, dimensiones y la referencia están en `app/data/project-schedule.json`. Las diferencias de fechas de las fases 1.5 y 1.6 se indican junto a la vista general.

**Diagramas de red del proyecto — documento EDT:**

- Sección con acceso lateral a las nueve páginas de `public/Diagramas_de_red_EDT_Inversiones_Guido.pdf`: vista general y fases 1.1 a 1.8, con 120 actividades propias en total.
- Cada diapositiva se conserva como PNG, PDF individual y texto UTF-8 en `public/diagramas-red/`, con apertura ampliada y descarga. El PDF original permanece intacto y se puede descargar completo.
- Análisis por lámina, explicación de FS/SS/FF, desfases FS+5d y SS+2d, actividades de otras fases y enlaces al Gantt. Los comentarios interpretativos se distinguen del contenido extraído.
- `app/data/network-diagrams.json` contiene el análisis editorial. `app/data/network-diagram-assets.json` registra las dimensiones, los archivos, el hash del original y las actividades extraídas.

Para volver a exportar las páginas tras actualizar el PDF, usar Python con `pypdf` y Poppler (`pdftoppm`) disponibles:

```bash
python scripts/export-network-diagrams.py
```

El script verifica el número de actividades de cada fase frente al encabezado del PDF. Después de exportar, revisar visualmente todas las páginas y actualizar el análisis editorial si cambió el documento.

2. **2. Entradas e Insumos:**
   - Caso de Negocio (Business Case de equipamiento hardware y servicios cloud).
   - Factores Ambientales de la Empresa (EEF) y marco tributario SUNAT.
   - Activos de los Procesos de la Organización (OPA).
   - Acuerdos y Contratos con Proveedores de Redes y Cloud.

3. **3. Herramientas y Técnicas:**
   - Matriz de Clasificación Poder vs. Interés.
   - Tormentas de Ideas para requerimientos de cableado y terminales.
   - Entrevistas Individuales para la adaptación al uso de nuevos equipos de cómputo.
   - Modelo de Prominencia (Poder, Legitimidad, Urgencia).

4. **4. Salidas Generadas (Registro Formal & Matriz):**
   - Registro Formal de Stakeholders (Filtros interactivos por nivel de influencia y fase).
   - Matriz de Evaluación del Involucramiento de Interesados (C: Nivel Actual, D: Nivel Deseado).

---

## 🛠️ Tecnologías del Blog

- **Next.js 16 (App Router)**
- **React 19**
- **Tailwind CSS v4**
- **TypeScript**
- **FontAwesome 6**

---

## 💻 Ejecución en Desarrollo

```bash
npm install
npm run dev
```

El portal estará disponible en `http://localhost:3000`.

---

## 👥 Equipo Formulador de Proyecto (UNTELS)

| Integrante | Código de Estudiante | Correo Institucional |
| :--- | :---: | :--- |
| **Benjamín Adriano Chipana Bandera** | `2223110329` | [2223110329@untels.edu.pe](mailto:2223110329@untels.edu.pe) |
| **Xavier Diego Zegarra Ortega** | `2113110140` | [2113110140@untels.edu.pe](mailto:2113110140@untels.edu.pe) |
| **Alfaro Mendoza José Luis** | `2223080086` | [2223080086@untels.edu.pe](mailto:2223080086@untels.edu.pe) |
| **Marcelo Edmundo Bilbao Roca** | `2313010105` | [2313010105@untels.edu.pe](mailto:2313010105@untels.edu.pe) |
