-- Rename enums and enum values
ALTER TYPE "EstadoPrestamo" RENAME TO "LoanStatus";
ALTER TYPE "LoanStatus" RENAME VALUE 'ACTIVO' TO 'ACTIVE';
ALTER TYPE "LoanStatus" RENAME VALUE 'COMPLETADO' TO 'COMPLETED';
ALTER TYPE "LoanStatus" RENAME VALUE 'VENCIDO' TO 'OVERDUE';
ALTER TYPE "LoanStatus" RENAME VALUE 'CANCELADO' TO 'CANCELLED';

ALTER TYPE "EstadoCuota" RENAME TO "InstallmentStatus";
ALTER TYPE "InstallmentStatus" RENAME VALUE 'PENDIENTE' TO 'PENDING';
ALTER TYPE "InstallmentStatus" RENAME VALUE 'PAGADA' TO 'PAID';
ALTER TYPE "InstallmentStatus" RENAME VALUE 'VENCIDA' TO 'OVERDUE';

ALTER TYPE "Rol" RENAME TO "Role";
ALTER TYPE "Role" RENAME VALUE 'USUARIO' TO 'USER';

-- Rename tables
ALTER TABLE "Usuario" RENAME TO "User";
ALTER TABLE "Cliente" RENAME TO "Client";
ALTER TABLE "Prestamo" RENAME TO "Loan";
ALTER TABLE "Cuota" RENAME TO "Installment";
ALTER TABLE "Pago" RENAME TO "Payment";

-- Rename columns
ALTER TABLE "User" RENAME COLUMN "nombre" TO "name";
ALTER TABLE "User" RENAME COLUMN "rol" TO "role";
ALTER TABLE "User" ALTER COLUMN "role" SET DEFAULT 'USER';

ALTER TABLE "Client" RENAME COLUMN "nombre" TO "name";
ALTER TABLE "Client" RENAME COLUMN "cedula" TO "nationalId";
ALTER TABLE "Client" RENAME COLUMN "telefono" TO "phone";
ALTER TABLE "Client" RENAME COLUMN "direccion" TO "address";

ALTER TABLE "Loan" RENAME COLUMN "monto" TO "amount";
ALTER TABLE "Loan" RENAME COLUMN "interes" TO "interestRate";
ALTER TABLE "Loan" RENAME COLUMN "cantidadCuotas" TO "installmentCount";
ALTER TABLE "Loan" RENAME COLUMN "frecuenciaPago" TO "paymentFrequency";
ALTER TABLE "Loan" RENAME COLUMN "fechaInicio" TO "startDate";
ALTER TABLE "Loan" RENAME COLUMN "fechaFin" TO "endDate";
ALTER TABLE "Loan" RENAME COLUMN "estado" TO "status";
ALTER TABLE "Loan" RENAME COLUMN "usuarioId" TO "userId";
ALTER TABLE "Loan" RENAME COLUMN "clienteId" TO "clientId";
ALTER TABLE "Loan" ALTER COLUMN "status" SET DEFAULT 'ACTIVE';

ALTER TABLE "Installment" RENAME COLUMN "monto" TO "amount";
ALTER TABLE "Installment" RENAME COLUMN "montoPagado" TO "paidAmount";
ALTER TABLE "Installment" RENAME COLUMN "montoPendiente" TO "pendingAmount";
ALTER TABLE "Installment" RENAME COLUMN "estado" TO "status";
ALTER TABLE "Installment" RENAME COLUMN "prestamoId" TO "loanId";
ALTER TABLE "Installment" ALTER COLUMN "status" SET DEFAULT 'PENDING';

ALTER TABLE "Payment" RENAME COLUMN "monto" TO "amount";
ALTER TABLE "Payment" RENAME COLUMN "fecha" TO "date";
ALTER TABLE "Payment" RENAME COLUMN "cuotaId" TO "installmentId";

-- Rename constraints and indexes to match Prisma's naming
ALTER TABLE "User" RENAME CONSTRAINT "Usuario_pkey" TO "User_pkey";
ALTER TABLE "Client" RENAME CONSTRAINT "Cliente_pkey" TO "Client_pkey";
ALTER TABLE "Loan" RENAME CONSTRAINT "Prestamo_pkey" TO "Loan_pkey";
ALTER TABLE "Installment" RENAME CONSTRAINT "Cuota_pkey" TO "Installment_pkey";
ALTER TABLE "Payment" RENAME CONSTRAINT "Pago_pkey" TO "Payment_pkey";

ALTER INDEX "Usuario_email_key" RENAME TO "User_email_key";

ALTER TABLE "Loan" RENAME CONSTRAINT "Prestamo_usuarioId_fkey" TO "Loan_userId_fkey";
ALTER TABLE "Loan" RENAME CONSTRAINT "Prestamo_clienteId_fkey" TO "Loan_clientId_fkey";
ALTER TABLE "Installment" RENAME CONSTRAINT "Cuota_prestamoId_fkey" TO "Installment_loanId_fkey";
ALTER TABLE "Payment" RENAME CONSTRAINT "Pago_cuotaId_fkey" TO "Payment_installmentId_fkey";
