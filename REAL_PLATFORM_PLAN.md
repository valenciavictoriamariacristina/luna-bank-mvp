# Luna Bank - ruta hacia plataforma real

## Estado actual

- Next.js publicado en Vercel.
- Login demo con cookie segura.
- Rutas de cliente protegidas.
- Panel admin protegido por rol demo.
- Datos simulados en `lib/mockData.ts`.
- Esquema Prisma preparado para PostgreSQL.

## Siguiente fase recomendada

1. Conectar autenticacion real con Clerk o Auth.js.
2. Crear base PostgreSQL en Vercel, Neon o Supabase.
3. Instalar Prisma Client y generar migraciones.
4. Reemplazar `mockData.ts` por consultas reales.
5. Proteger administracion por rol persistido en base de datos.
6. Agregar auditoria de accesos admin y cambios de saldos.
7. Mantener todo como simulacion hasta tener aliado financiero regulado.

## Regla de credito inicial

Un usuario puede solicitar microcredito si cumple:

- minimo 90 dias registrado;
- minimo 15 movimientos en los ultimos 60 dias;
- no tiene pagos vencidos;
- mantiene saldo promedio positivo;
- tiene ingresos recurrentes.

## Nota importante

Luna Bank todavia no debe mover dinero real. Las cuentas, saldos, dolares, tarjetas y creditos siguen siendo de prototipo.
