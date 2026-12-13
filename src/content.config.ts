import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SITE_PROPIETARIO } from './consts';
import { CLAVES_ICONOS_PILARES } from './data/sobreNosotros';

// Helpers a prueba de errores de usuario o valores vacíos/null generados por CMS (Keystatic)
const limpiarTextoOpcional = (val: unknown) =>
	typeof val === 'string'
		? val.trim() === ''
			? undefined
			: val.trim()
		: val === null
			? undefined
			: val;

const booleanoSeguro = (valorPorDefecto = false) =>
	z.preprocess((val) => {
		if (typeof val === 'boolean') return val;
		if (typeof val === 'string') {
			const norm = val.trim().toLowerCase();
			if (norm === 'true' || norm === '1' || norm === 'si' || norm === 'sí') return true;
			if (norm === 'false' || norm === '0' || norm === 'no' || norm === '') return false;
		}
		if (typeof val === 'number') return val !== 0;
		if (val === null || val === undefined) return valorPorDefecto;
		return Boolean(val);
	}, z.boolean().default(valorPorDefecto));

const textoOpcional = z.preprocess(limpiarTextoOpcional, z.string().optional());
const textoOpcionalLimpio = z.preprocess(
	(val) => (typeof val === 'string' ? val.trim() : ''),
	z.string().default('')
);
const fechaOpcional = z.preprocess((val) => {
	if (val === null || val === '' || val === undefined) return undefined;
	const fecha = val instanceof Date ? val : new Date(String(val));
	return Number.isNaN(fecha.getTime()) ? undefined : fecha;
}, z.date().optional());
const fechaConFallbackHoy = z.preprocess((val) => {
	if (val === null || val === '' || val === undefined) return new Date();
	const fecha = val instanceof Date ? val : new Date(String(val));
	return Number.isNaN(fecha.getTime()) ? new Date() : fecha;
}, z.date());
const numeroPositivoOpcional = z.preprocess((val) => {
	if (val === null || val === '' || val === undefined) return undefined;
	const num = typeof val === 'number' ? val : Number(String(val).trim());
	return Number.isFinite(num) && num > 0 ? num : undefined;
}, z.number().positive().optional());
const listaTextosLimpia = z.preprocess(
	(val) =>
		Array.isArray(val)
			? Array.from(
					new Set(
						val
							.filter((item): item is string => typeof item === 'string')
							.map((item) => item.trim())
							.filter((item) => item.length > 0)
					)
				)
			: [],
	z.array(z.string()).default([])
);

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
// LO OBLIGATORIO (Con respaldos seguros por si alguien edita el MDX a mano y deja algo vacío)
			title: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val : 'Artículo sin título'),
				z.string()
			),
			description: z.preprocess(
				(val) => (typeof val === 'string' ? val : ''),
				z.string().default('')
			),
			pubDate: fechaConFallbackHoy,

// LO OPCIONAL (Limpia null o cadenas vacías "" sin romper el build)
// Fechas y Estado
			updatedDate: fechaOpcional,
			draft: booleanoSeguro(false), // Ocultar borradores al público
			destacado: booleanoSeguro(false), // Fijar en portada del blog
			tiempoLectura: numeroPositivoOpcional, // Tiempo estimado de lectura (minutos)

// Multimedia
			heroImage: z.preprocess(limpiarTextoOpcional, image().optional()), // Imagen de portada

// Taxonomía
			categoria: textoOpcional,
			tags: listaTextosLimpia,

// Autoría (Si el usuario borra el autor en Keystatic, regresa automáticamente a SITE_PROPIETARIO)
			author: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val : SITE_PROPIETARIO),
				z.string().default(SITE_PROPIETARIO)
			),

// SEO
			seoTitle: textoOpcional,
		}),
});

// Valores para los proyectos del portfolio
const proyectos = defineCollection({
	loader: glob({ base: './src/content/proyectos', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			nombre: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val : 'Proyecto sin nombre'),
				z.string()
			),
			descripcion: z.preprocess(
				(val) => (typeof val === 'string' ? val : ''),
				z.string().default('')
			),
			cliente: textoOpcional,
			fecha: fechaOpcional,
			categorias: z.preprocess(
				(val) => {
					const limpios = Array.isArray(val)
						? Array.from(
								new Set(
									val
										.filter((item): item is string => typeof item === 'string')
										.map((item) => item.trim())
										.filter((item) => item.length > 0)
								)
							)
						: [];
					return limpios.length > 0 ? limpios : ['General'];
				},
				z.array(z.string()).default(['General'])
			),
			herramientas: listaTextosLimpia,
// Si el usuario olvida subir la imagen principal editando a mano, se resuelve a Placeholder.svg en las vistas
			imagenPrincipal: z.preprocess(limpiarTextoOpcional, image().optional()),
// Filtramos elementos vacíos/nulos y recortamos a máximo 5 para que nunca falle la compilación si suben de más
			imagenesSecundarias: z.preprocess(
				(val) =>
					Array.isArray(val)
						? val
								.filter((item): item is string => typeof item === 'string')
								.map((item) => item.trim())
								.filter((item) => item.length > 0)
								.slice(0, 5)
						: undefined,
				z.array(image()).max(5).optional()
			),
			urlDemo: textoOpcional,
			urlCodigo: textoOpcional,
			destacado: booleanoSeguro(false),
		}),
});

// Configuración editable desde Keystatic (contacto y redes sociales)
const configuracion = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'contacto.{md,mdx}' }),
	schema: z.object({
		direccion: textoOpcionalLimpio,
		telefonos: z.preprocess(
			(val) => (Array.isArray(val) ? val : []),
			z
				.array(
					z.object({
						etiqueta: textoOpcionalLimpio,
						numero: z.preprocess(
							(v) =>
								typeof v === 'string'
									? v.trim()
									: typeof v === 'number' && Number.isFinite(v)
										? String(v)
										: '',
							z.string().default('')
						),
						whatsapp: booleanoSeguro(true),
						principal: booleanoSeguro(false),
					})
				)
				.default([])
		),
		correo: textoOpcionalLimpio,
		redes: z.preprocess(
			(val) => (val && typeof val === 'object' ? val : {}),
			z
				.object({
					facebook: textoOpcionalLimpio,
					instagram: textoOpcionalLimpio,
					tiktok: textoOpcionalLimpio,
					x: textoOpcionalLimpio,
					youtube: textoOpcionalLimpio,
					threads: textoOpcionalLimpio,
					linkedin: textoOpcionalLimpio,
					github: textoOpcionalLimpio,
					telegram: textoOpcionalLimpio,
					googleMaps: textoOpcionalLimpio,
				})
				.default({
					facebook: '',
					instagram: '',
					tiktok: '',
					x: '',
					youtube: '',
					threads: '',
					linkedin: '',
					github: '',
					telegram: '',
					googleMaps: '',
				})
		),
		otrasRedes: z.preprocess(
			(val) => (Array.isArray(val) ? val : []),
			z
				.array(
					z.object({
						nombre: textoOpcionalLimpio,
						url: textoOpcionalLimpio,
					})
				)
				.default([])
		),
	}),
});

// Sección Sobre Mí / Estudio editable desde Keystatic
const sobreNosotros = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'sobre-nosotros.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			titulo: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : 'Sobre Mí / Estudio'),
				z.string()
			),
			subtitulo: textoOpcionalLimpio,
			imagen: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : undefined),
				image().optional()
			),
			textoAlternativoImagen: textoOpcionalLimpio,
			pilares: z.preprocess(
				(val) => (Array.isArray(val) ? val : []),
				z
					.array(
						z.object({
							icono: z.preprocess(
								(v) =>
									typeof v === 'string' && (CLAVES_ICONOS_PILARES as readonly string[]).includes(v)
										? v
										: 'award',
								z.enum(CLAVES_ICONOS_PILARES).default('award')
							),
							titulo: textoOpcionalLimpio,
							descripcion: textoOpcionalLimpio,
						})
					)
					.default([])
			),
		}),
});

// Página Términos y Condiciones editable desde Keystatic
const terminos = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'terminos.{md,mdx}' }),
	schema: z.object({
		titulo: z.preprocess(
			(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : 'Términos y Condiciones'),
			z.string()
		),
		descripcionSeo: textoOpcionalLimpio,
		ultimaActualizacion: textoOpcionalLimpio,
	}),
});

// Exportamos las colecciones
export const collections = { blog, proyectos, configuracion, sobreNosotros, terminos };
