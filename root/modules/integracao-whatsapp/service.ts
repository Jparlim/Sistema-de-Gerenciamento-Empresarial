import { AppError } from "../../infra/error/AppError.js";
import { Repository } from "./repository.js";
import axios from "axios";
import "dotenv/config";

const repository = new Repository();

interface resultCallBack {
  access_token: string;
  token_type: "bearer";
}

async function exchangeCodeForToken(code: string) {
  const response = await axios.get(
    `https://graph.facebook.com/${process.env.META_API_VERSION}/oauth/access_token`,
    {
      params: {
        client_id: process.env.META_ACCESS_ID,
        client_secret: process.env.META_SECRET_KEY,
        code: code,
      },
    },
  );

  return response.data;
}

export class Service {
  async create(
    id: number,
    wabaId: string,
    phoneNumberId: string,
    code: string,
  ) {
    // - wabaId: identifica a conta WhatsApp Business da empresa e permite gerenciar seus recursos.
    // - phoneNumberId: identifica o número conectado, permite enviar mensagens e identificar qual empresa

    const validate = repository.findCompany(id);

    if (!validate)
      throw new AppError(
        404,
        "empresa não encontrada para a conexão entre whatsapp do usuario e a empresa Quantyum!",
      );

    const data = (await exchangeCodeForToken(code)) as resultCallBack;

    if (!data) {
      return { status: "pending" };
    }

    await repository.create(wabaId, phoneNumberId, data.access_token, id);

    return { status: "connected" };
  }
}
