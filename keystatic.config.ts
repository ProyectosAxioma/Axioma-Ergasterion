import { config, fields, collection, singleton } from '@keystatic/core';
import { GITHUB_REPO, SITE_PROPIETARIO } from './src/consts';
import { OPCIONES_ICONOS_PILARES } from './src/data/sobreNosotros';
const isProd = Boolean(import.meta.env?.PROD);

export default config({
// Aqui cambiale dependiendo de tu usuario y la repo, si no, no te deja acceder, revisa consts.ts
    storage: isProd 
    ? {
        kind: 'github',
        repo: GITHUB_REPO, 
      }
    : {
        kind: 'local',
      },
    singletons: {
// --- CONFIGURACIÓN DE CONTACTO Y REDES SOCIALES ---
        contacto: singleton({
            label: 'Contacto y Redes Sociales',
            path: 'src/content/configuracion/contacto',
            format: { contentField: 'content' },
            schema: {
                direccion: fields.text({
                    label: 'Ubicación / Modalidad (Opcional)',
                    description: 'Texto libre: ciudad, dirección, modalidad de trabajo u horarios. Si lo dejas vacío, no se mostrará.',
                    multiline: true,
                }),
                telefonos: fields.array(
                    fields.object({
                        etiqueta: fields.text({
                            label: 'Etiqueta (Opcional)',
                            description: 'Ej. Principal, WhatsApp, Estudio, Oficina',
                        }),
                        numero: fields.text({
                            label: 'Número de teléfono / WhatsApp (Obligatorio)',
                            description: 'Escribe los 10 dígitos (ej. 5500000000). El código de México (+52) se agrega automáticamente; si es de otro país, inclúyelo con +.',
                            validation: { isRequired: true, length: { min: 10 } },
                        }),
                        whatsapp: fields.checkbox({
                            label: '¿Este número tiene WhatsApp?',
                            defaultValue: true,
                        }),
                        principal: fields.checkbox({
                            label: '¿Usar como WhatsApp principal (formulario de contacto)?',
                            defaultValue: false,
                        }),
                    }),
                    {
                        label: 'Teléfonos / WhatsApp',
                        description: 'Agrega uno o varios números. Marca uno como principal para el formulario de WhatsApp.',
                        itemLabel: (props) => {
                            const etiqueta = props.fields.etiqueta.value;
                            const numero = props.fields.numero.value || 'Sin número';
                            const principal = props.fields.principal.value ? ' (Principal)' : '';
                            return `${etiqueta ? `${etiqueta}: ` : ''}${numero}${principal}`;
                        },
                    }
                ),
                correo: fields.text({
                    label: 'Correo electrónico (Opcional)',
                    description: 'Si lo dejas vacío, no se mostrará en la sección de contacto.',
                }),
                redes: fields.object(
                    {
                        facebook: fields.text({
                            label: 'Facebook',
                            description: 'URL completa (déjalo vacío si no usas Facebook)',
                        }),
                        instagram: fields.text({
                            label: 'Instagram',
                            description: 'URL completa (déjalo vacío si no usas Instagram)',
                        }),
                        tiktok: fields.text({
                            label: 'TikTok',
                            description: 'URL completa (déjalo vacío si no usas TikTok)',
                        }),
                        x: fields.text({
                            label: 'X (Twitter)',
                            description: 'URL completa (déjalo vacío si no usas X)',
                        }),
                        youtube: fields.text({
                            label: 'YouTube',
                            description: 'URL completa (déjalo vacío si no usas YouTube)',
                        }),
                        threads: fields.text({
                            label: 'Threads',
                            description: 'URL completa (déjalo vacío si no usas Threads)',
                        }),
                        linkedin: fields.text({
                            label: 'LinkedIn',
                            description: 'URL completa (déjalo vacío si no usas LinkedIn)',
                        }),
                        github: fields.text({
                            label: 'GitHub',
                            description: 'URL completa (déjalo vacío si no usas GitHub)',
                        }),
                        telegram: fields.text({
                            label: 'Telegram',
                            description: 'URL completa (déjalo vacío si no usas Telegram)',
                        }),
                        googleMaps: fields.text({
                            label: 'Google Maps / Perfil de Negocio',
                            description: 'Enlace a tu ubicación en Google Maps (déjalo vacío si no aplica)',
                        }),
                    },
                    {
                        label: 'Redes Sociales',
                        description: 'Solo se mostrarán en el pie de página las redes que tengan un enlace.',
                    }
                ),
                otrasRedes: fields.array(
                    fields.object({
                        nombre: fields.text({
                            label: 'Nombre de la red o enlace',
                            description: 'Ej. Behance, Dribbble, ArtStation, Sitio secundario',
                            validation: { isRequired: true, length: { min: 1 } },
                        }),
                        url: fields.text({
                            label: 'Enlace (URL)',
                            validation: { isRequired: true, length: { min: 1 } },
                        }),
                    }),
                    {
                        label: 'Otras redes o enlaces adicionales (Opcional)',
                        description: 'Úsalo si necesitas agregar una red extra o una segunda cuenta.',
                        itemLabel: (props) => props.fields.nombre.value || 'Enlace adicional',
                    }
                ),
                content: fields.emptyContent({ extension: 'mdx' }),
            },
        }),
// --- CONFIGURACIÓN DE SOBRE MÍ / ESTUDIO ---
        sobreNosotros: singleton({
            label: 'Sobre Mí / Estudio',
            path: 'src/content/configuracion/sobre-nosotros',
            format: { contentField: 'content' },
            schema: {
                titulo: fields.text({
                    label: 'Título de la sección (Obligatorio)',
                    validation: { isRequired: true, length: { min: 1 } },
                }),
                subtitulo: fields.text({
                    label: 'Subtítulo (Opcional)',
                    multiline: true,
                }),
                imagen: fields.image({
                    label: 'Foto de perfil, estudio o espacio de trabajo (Opcional)',
                    directory: 'src/assets/sobre-nosotros',
                    publicPath: '../../assets/sobre-nosotros/',
                }),
                textoAlternativoImagen: fields.text({
                    label: 'Descripción de la foto (Opcional)',
                    description: 'Describe brevemente la foto para accesibilidad y Google.',
                }),
                pilares: fields.array(
                    fields.object({
                        icono: fields.select({
                            label: 'Ícono',
                            options: OPCIONES_ICONOS_PILARES,
                            defaultValue: 'award',
                        }),
                        titulo: fields.text({
                            label: 'Título del pilar (Obligatorio)',
                            validation: { isRequired: true, length: { min: 1 } },
                        }),
                        descripcion: fields.text({
                            label: 'Descripción (Obligatorio)',
                            multiline: true,
                            validation: { isRequired: true, length: { min: 1 } },
                        }),
                    }),
                    {
                        label: 'Pilares / Especialidades (Opcional)',
                        itemLabel: (props) => props.fields.titulo.value || 'Nuevo pilar',
                    }
                ),
                content: fields.mdx({
                    label: 'Historia y enfoque (texto principal)',
                    options: {
                        image: {
                            directory: 'src/assets/sobre-nosotros',
                            publicPath: '../../assets/sobre-nosotros/',
                        },
                    },
                }),
            },
        }),
// --- CONFIGURACIÓN DE TÉRMINOS Y CONDICIONES ---
        terminos: singleton({
            label: 'Términos y Condiciones',
            path: 'src/content/configuracion/terminos',
            format: { contentField: 'content' },
            schema: {
                titulo: fields.text({
                    label: 'Título de la página (Obligatorio)',
                    validation: { isRequired: true, length: { min: 1 } },
                }),
                descripcionSeo: fields.text({
                    label: 'Descripción corta para buscadores (Opcional)',
                    multiline: true,
                }),
                ultimaActualizacion: fields.text({
                    label: 'Última actualización (Opcional)',
                    description: 'Ej. Diciembre 2026',
                }),
                content: fields.mdx({
                    label: 'Contenido de Términos y Condiciones',
                    options: {
                        image: {
                            directory: 'src/assets/terminos',
                            publicPath: '../../assets/terminos/',
                        },
                    },
                }),
            },
        }),
    },
    collections: {
// --- COLECCIÓN DE PROYECTOS (PORTFOLIO) ---
        proyectos: collection({
            label: 'Proyectos',
            slugField: 'nombre', // El nombre del archivo se generará a partir del nombre del proyecto
            path: 'src/content/proyectos/*',
            format: { contentField: 'content' }, // Separa el frontmatter del contenido Markdown
            schema: {
                nombre: fields.slug({
                    name: {
                        label: 'Nombre del Proyecto (Obligatorio)',
                        validation: { isRequired: true, length: { min: 1 } },
                    },
                }),
                descripcion: fields.text({
                    label: 'Descripción corta / Resumen para tarjetas (Obligatorio)',
                    multiline: true,
                    validation: { isRequired: true, length: { min: 1 } },
                }),
                cliente: fields.text({ label: 'Cliente / Contexto (Opcional, ej. Proyecto Personal o Nombre de Empresa)' }),
                fecha: fields.date({ label: 'Fecha de realización (Opcional)' }),
                categorias: fields.array(
                    fields.text({
                        label: 'Categoría',
                        validation: { isRequired: true, length: { min: 1 } },
                    }),
                    {
                        label: 'Categorías (Obligatorio al menos 1 - ej. Desarrollo Web, Diseño UI/UX)',
                        itemLabel: props => props.value || 'Nueva categoría',
                        validation: { length: { min: 1 } },
                    }
                ),
                herramientas: fields.array(
                    fields.text({
                        label: 'Herramienta / Tecnología',
                        validation: { isRequired: true, length: { min: 1 } },
                    }),
                    {
                        label: 'Herramientas, Tecnologías o Disciplinas (Opcional - ej. Astro, Figma, Blender)',
                        itemLabel: props => props.value || 'Nueva herramienta',
                    }
                ),
// Keystatic guardará las imágenes directamente en tu carpeta de assets
                imagenPrincipal: fields.image({
                    label: 'Imagen Principal / Portada (Obligatorio)',
                    directory: 'src/assets/proyectos',
                    publicPath: '../../assets/proyectos/',
                    validation: { isRequired: true },
                }),
                imagenesSecundarias: fields.array(
                    fields.image({
                        label: 'Imagen',
                        directory: 'src/assets/proyectos',
                        publicPath: '../../assets/proyectos/',
                        validation: { isRequired: true },
                    }),
                    {
                        label: 'Galería Secundaria (Opcional - Máximo 5 fotos)',
                        validation: { length: { max: 5 } },
                    }
                ),
                urlDemo: fields.text({ label: 'URL de Demo / Proyecto en vivo (Opcional)' }),
                urlCodigo: fields.text({ label: 'URL de Código Fuente / Repositorio (Opcional)' }),
                destacado: fields.checkbox({ label: '¿Destacar en la página de inicio?', defaultValue: false }),
// Este es el campo grande de texto donde el cliente puede escribir el caso de estudio usando negritas, listas, etc.
                content: fields.mdx({
                    label: 'Caso de estudio / Detalles completos del proyecto',
                    options: {
                        image: {
                            directory: 'src/assets/proyectos',
                            publicPath: '../../assets/proyectos/'
                        }
                    }
                }),
            },
        }),
// --- COLECCIÓN DEL BLOG ---
        blog: collection({
            label: 'Blog',
            slugField: 'title',
            path: 'src/content/blog/*',
            format: { contentField: 'content' },
            schema: {
                title: fields.slug({
                    name: {
                        label: 'Título del artículo (Obligatorio)',
                        validation: { isRequired: true, length: { min: 1 } },
                    },
                }),
                seoTitle: fields.text({ label: 'Título SEO (Opcional - para Google)' }),
                description: fields.text({
                    label: 'Resumen / Descripción para tarjetas (Obligatorio)',
                    multiline: true,
                    validation: { isRequired: true, length: { min: 1 } },
                }),
                pubDate: fields.date({
                    label: 'Fecha de publicación (Obligatorio)',
                    defaultValue: { kind: 'today' },
                    validation: { isRequired: true },
                }),

                updatedDate: fields.date({ label: 'Fecha de actualización (Opcional)' }),
                heroImage: fields.image({
                    label: 'Imagen de Portada (Opcional)',
                    directory: 'src/assets/blog',
                    publicPath: '../../assets/blog/'
                }),
            
                author: fields.text({
                    label: 'Autor (Obligatorio)',
                    defaultValue: SITE_PROPIETARIO,
                    validation: { isRequired: true, length: { min: 1 } },
                }),
                categoria: fields.text({ label: 'Categoría (Opcional)' }),
            
                tags: fields.array(
                    fields.text({
                        label: 'Etiqueta',
                        validation: { isRequired: true, length: { min: 1 } },
                    }),
                    {
                        label: 'Etiquetas (Opcional)',
                        itemLabel: props => props.value || 'Nueva etiqueta',
                    }
                ),
            
                draft: fields.checkbox({ label: 'Borrador (Ocultar al público)', defaultValue: false }),
                destacado: fields.checkbox({ label: '¿Fijar en portada del blog?', defaultValue: false }),
                tiempoLectura: fields.number({
                    label: 'Tiempo estimado de lectura en minutos (Opcional)',
                    validation: { min: 1 },
                }),

                content: fields.mdx({
                    label: 'Contenido del artículo',
                    options: {
                        image: {
                            directory: 'src/assets/blog',
                            publicPath: '../../assets/blog/'
                        }
                    }
                }),
            },
        }),
    },
});
