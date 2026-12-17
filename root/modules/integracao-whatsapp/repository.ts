import { Prisma } from "../../infra/database/client.js";

export class Repository {
  async create(
    wabaId: string,
    phoneNumberId: string,
    access_token: string,
    id: number,
  ) {
    // criar uma tabela para os numeros whatsapp bussines
  }

  async findCompany(id: number) {
    await Prisma.company.findUnique({
      where: {
        id: id,
      },
    });

    // talvez de erro pors é um identificador unique e tem o telefone
  }
}
