import admin from "firebase-admin";
import { ServiceAccount } from "firebase-admin";

// En Cloud Functions: SIEMPRE usar credenciales por defecto (evita invalid_grant y signBlob)
// En local: usar serviceAccountKey.json si existe
const isCloudFunctions = !!(
  process.env.K_SERVICE ||
  process.env.FUNCTION_TARGET ||
  process.env.FUNCTION_NAME
);

if (!admin.apps.length) {
  if (isCloudFunctions) {
    admin.initializeApp();
  } else {
    try {
      const serviceAccount = require("../../config/serviceAccountKey.json");
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount as ServiceAccount),
      });
    } catch {
      admin.initializeApp();
    }
  }
}

const firestore = admin.firestore();
const auth = admin.auth();

export { firestore, auth };
