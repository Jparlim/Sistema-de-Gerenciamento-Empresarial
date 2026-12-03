import type { Prisma } from "@prisma/client";

export type IA = {
  id: number;
  companyId: number;
  nomeEmpresa: string | null;
  nomeIA: string | null;
  instructions: string | null;
  data: Prisma.JsonValue | null;
};

export type Company = {
  id: number;
  role: string;
  nome: string;
  email: string;
  CNPJ: string;
  telefone: string;
  senha: string;
  status: boolean;
  saldo: number | null;
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt: Date | null;
  statusReason: string | null;
};

export type CompanyWithIA = (Company & { IA: IA | null }) | null;
