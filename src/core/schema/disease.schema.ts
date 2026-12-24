import * as z from "zod";

const Especialidades = z.enum([
	"Ginecologia",
	"Cirugia General",
	"Pediatria",
	"Dermatologia",
	"Cardiologia",
	"Neurologia",
	"Traumatologia",
	"Oftalmologia",
	"Otorrinolaringologia",
	"Dermatologia",
	"Pediatria",
	"Cardiologia",
	"Neurologia",
	"Traumatologia",
	"Oftalmologia",
	"Medicina Interna",
]);

export const diseaseSchema = z.object({
	id: z.string().min(1),
	nombre: z.string().min(1),
	fuentes: z.array(z.string().min(1)).min(1),
	especialidad: Especialidades,
	actualizado: z.iso.date(),
	definicion: z.object({
		resumen: z.string().min(20),
		puntosClave: z.array(z.string().min(1)),
	}),
	etiologia: z.object({
		causas: z.array(z.string().min(1)).min(1),
		factoresRiesgo: z.array(z.string().min(1)).min(1),
	}),
	epidemiologia: z.object({
		resumen: z.string().min(1),
		datosClave: z.array(z.string().min(1)).min(1),
	}),
	cuadroClinico: z.object({
		sintomas: z.array(z.string().min(1)).min(1),
		signosAlarma: z.array(z.string().min(1)).min(1),
	}),
	diagnostico: z.object({
		estudioInicial: z.string().min(1),
		goldStandard: z.string().min(1),
		criterios: z.array(z.string().min(1)).min(1),
	}),
	tratamiento: z.object({
		primeraLinea: z.string().min(1),
		alternativas: z.array(z.string().min(1)).min(1),
		evitar: z.array(z.string().min(1)).min(1),
	}),
	complicaciones: z.array(z.string().min(1)).min(1),
	diferenciales: z.array(
		z.object({
			nombre: z.string().min(1),
			claveDiferencial: z.string().min(1),
		}),
	),
});
