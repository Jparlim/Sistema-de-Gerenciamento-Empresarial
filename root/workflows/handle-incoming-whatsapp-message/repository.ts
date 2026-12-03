import { Prisma } from "../../infra/database/client.js";
import { SchemaCreateIAType } from "../../modules/IA/schema/schemaIA.js";

export class Repository {
  async getData(number: string) {
    return await Prisma.company.findUnique({
      where: {
        telefone: number,
      },
      include: {
        IA: true,
      },
    });
  }

  async create(dados: SchemaCreateIAType, companyID: number) {
    return await Prisma.iA.create({
      data: {
        company: {
          connect: { id: companyID },
        },
        instructions: dados.instructions,
        nomeEmpresa: dados.nomeEmpresa,
        nomeIA: dados.nomeIA,
        data: dados.data ?? undefined,
      },
    });
  }
}
