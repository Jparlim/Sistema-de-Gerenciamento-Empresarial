import { handleIncomingWhatsappMessage } from "../../../workflows/handle-incoming-whatsapp-message/service.js";
import { receivedDataODT } from "./schema/schema.js";
import { whatsapp } from "./controller.js";

export async function whatsappService({ object, entry }: receivedDataODT) {
  const { text, from, type } = entry[0].changes[0].value.messages![0];
  const { wa_id, profile } = entry[0].changes[0].value.contacts![0];
  const { display_phone_number } = entry[0].changes[0].value.metadata;

  const key = wa_id + "-" + display_phone_number;

  if (type !== "text") {
    // retornar uma mensagem padrão informando que apenas mensagens de texto são aceitas
    return;
  }

  return await handleIncomingWhatsappMessage(key, from!, display_phone_number, {
    role: "user",
    content: text!.body,
  });
}
