import { onRequest } from "firebase-functions/v2/https";
import app from "./app";

export const api = onRequest(
  {
    serviceAccount: "firebase-adminsdk-fbsvc@challenge-angular-2fbb2.iam.gserviceaccount.com",
  },
  app
);
