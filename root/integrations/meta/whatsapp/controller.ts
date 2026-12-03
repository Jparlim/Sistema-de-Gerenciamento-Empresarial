import { FastifyInstance } from "fastify";
import { receivedDataODT, receivedData } from "./schema/schema.js";
import { whatsappService } from "./service.js";
import { AppError } from "../../../infra/error/AppError.js";
import { validateSignature } from "./validate.js";
import { CompanyWithIA } from "./schema/schema.js";

const verifyToken = process.env.VERIFY_TOKEN;

interface Querystring {
  "hub.mode": string;
  "hub.challenge": string;
  "hub.verify_token": string;
}

export function whatsapp(App: FastifyInstance) {
  App.get<{ Querystring: Querystring }>("/whatsapp", (request, reply) => {
    const {
      "hub.mode": mode,
      "hub.challenge": challenge,
      "hub.verify_token": token,
    } = request.query;

    if (mode === "subscribe" && token === verifyToken) {
      console.log("WEBHOOK VERIFIED");
      reply.status(200).send(challenge);
    } else {
      reply.status(403).send("Forbidden");
    }
  });

  App.post<{
    Body: receivedDataODT;
  }>("/whatsapp", { config: { rawBody: true } }, async (request, reply) => {
    const signature = request.headers["x-hub-signature-256"] as string;
    const rawbody = request.rawBody;

    if (typeof signature !== "string" || !Buffer.isBuffer(rawbody)) {
      throw new AppError(
        403,
        "signature ou rawBody inválidos, a aplicação não processará a solicitação",
      );
    }

    const isValid = validateSignature(rawbody, signature);

    if (!isValid) {
      throw new AppError(
        403,
        "Invalid request body or signature, the application will not process the request",
      );
    }

    const verify = receivedData.safeParse(request.body);

    if (!verify.success) {
      throw new AppError(
        403,
        "Invalid request body, the application will not process the request",
      );
    }

    const { object, entry } = request.body;

    await whatsappService({ object, entry });

    return reply
      .status(200)
      .send({ message: "Request processed successfully" });
  });
}
