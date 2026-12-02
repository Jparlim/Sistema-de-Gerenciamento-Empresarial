import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { receivedDataODT } from "./schema/schema.js";

const verifyToken = process.env.VERIFY_TOKEN;

export function whatsapp(App: FastifyInstance) {
  App.get("/whatsapp", (request: FastifyRequest, reply: FastifyReply) => {
    const {
      "hub.mode": mode,
      "hub.challenge": challenge,
      "hub.verify_token": token,
    } = request.query as {
      "hub.mode": string;
      "hub.challenge": string;
      "hub.verify_token": string;
    };

    if (mode === "subscribe" && token === verifyToken) {
      console.log("WEBHOOK VERIFIED");
      reply.status(200).send(challenge);
    } else {
      reply.status(403).send("Forbidden");
    }
  });

  App.post(
    "/whatsapp",
    async (request: FastifyRequest, reply: FastifyReply) => {
      const data = request.body as receivedDataODT;
      console.log(JSON.stringify(data, null, 2));
    },
  );
}
