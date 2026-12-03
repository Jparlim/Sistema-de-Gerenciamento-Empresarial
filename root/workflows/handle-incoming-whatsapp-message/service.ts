import { Repository } from "./repository.js";
import { setInMemory } from "../../providers/memory/redis/redis-memory.js";
import { GenerateResponse } from "../../integrations/IA/gemini/gemini-provider.js";
import { GeminiType } from "../../integrations/IA/gemini/schema/geminiSchema.js";
import { ServicesClient } from "../../modules/cliente/Services.js";
import { ServicesIA } from "../../modules/IA/Services.js";
import { CompanyWithIAODT } from "./schema/schema.js";

import { Type } from "@google/genai";
import { AppError } from "../../infra/error/AppError.js";

const TypeMap = {
  String: Type.STRING,
  Number: Type.NUMBER,
  Boolean: Type.BOOLEAN,
} as const;

const repository = new Repository();

function dynamicProperties(dataCompany: GeminiType) {
  return {
    ...Object.fromEntries(
      Object.entries(dataCompany.data).map(([key, value]) => [
        key,
        {
          type: TypeMap[value],
        },
      ]),
    ),
    nome: { type: TypeMap["String"] },
    resumo: { type: TypeMap["String"] },
  };
}

export async function handleIncomingWhatsappMessage(
  key: string,
  clientNumber: string,
  companyNumber: string,
  value: { role: "user" | "model"; content: string },
) {
  const memory = await setInMemory(key, value);

  const company: CompanyWithIAODT = await repository.getData(companyNumber);

  if (!company) {
    throw new AppError(404, "Company not found");
    // criar uma empresa com o numero de teste da meta para testar a IA
    // aida esta dando erro pois a empresa não existe
  }

  if (!company?.IA) {
    await repository.create(
      {
        nomeEmpresa: company!.nome,
        instructions:
          "Você é um assistente virtual que ajuda a coletar informações de clientes para uma empresa. Seu objetivo é fazer perguntas relevantes para obter os dados necessários do cliente. As informações coletadas devem ser armazenadas em um objeto chamado 'dataClient'.",
        nomeIA: "Assistente Virtual",
        data: {
          nome: "String",
          resumo: "String",
        },
      },
      company?.id!,
    );
  }

  const dynamicProps = dynamicProperties(company!.IA as GeminiType);

  const result = await GenerateResponse(
    company!.IA as GeminiType,
    dynamicProps,
    memory,
  );

  await setInMemory(key, { role: "model", content: result.response });

  const verify = Object.entries(result.dataClient).every(
    ([, value]) => value !== "null",
  );

  if (verify === true) {
    await ServicesClient.CreateServicesWithAI({
      nome: result.dataClient.nome,
      contato: clientNumber,
      status: "Em Negociação",
      companyId: company?.id!,
      dados: result.dataClient,
      resumo: result.dataClient.resumo,
    });
  }

  return result;
}
