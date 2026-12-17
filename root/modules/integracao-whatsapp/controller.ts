import { FastifyReply, FastifyRequest } from "fastify";
import { AppError } from "../../infra/error/AppError.js";
import { Service } from "./service.js";

type CompanyToken = {
  IDcompany: number;
  role: string;
};

const service = new Service();

export const integracao_whatsapp = {
  async createAttempt(request: FastifyRequest, reply: FastifyReply) {
    const { wabaId, phoneNumberId, code } = request.body as {
      wabaId: string | undefined;
      phoneNumberId: string | undefined;
      code: string | undefined;
    };

    if (!code || !wabaId || !phoneNumberId) {
      return reply.status(404).send({ status: "pending" });
    }

    const token = request.cookies.refreshToken as string;

    if (!token) throw new AppError(401, "token não encontrado!");

    const decode = request.server.jwt.decode(token) as CompanyToken;

    await service.create(decode.IDcompany, wabaId, phoneNumberId, code);
    return;
  },
};
