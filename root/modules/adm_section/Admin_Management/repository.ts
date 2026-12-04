import { Prisma } from "../../../infra/database/client.js";

<<<<<<< HEAD
// export class repositoryManagement {
//   // async consultAdmin(search?: string) {
//   //   return await Prisma.admin.findUnique({
//   //     where: {
//   //       name: search,
//   //       email: search,
//   //     },
//   //   });
//   // }
=======
export class repositoryManagement {
  async consultAdmin(search?: string) {
    return await Prisma.admin.findUnique({
      where: {
        // foi tirado o name daqui, talvez mude na lógica
        email: search,
      },
    });
  }
>>>>>>> 0d4b0ca4c08c0ba367ca691f44ecd55af948e48a

//   async consultAllAdmins() {
//     return await Prisma.admin.findMany({
//       orderBy: [{ createdAt: "desc" }, { id: "desc" }],
//     });
//   }
// }
