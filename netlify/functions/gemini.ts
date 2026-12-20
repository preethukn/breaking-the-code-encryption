import { initializeApp, getApps, getApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { GoogleGenAI } from "@google/genai";

const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 20;

function getFirebaseAdminApp() {
  if (getApps().length > 0) {
    return getApp();
  }

  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (serviceAccountJson) {
    return initializeApp({
      credential: cert(JSON.parse(serviceAccountJson)),
    });
  }

  return initializeApp();
}

const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

interface NetlifyEvent {
  httpMethod: string;
  headers: Record<string, string | undefined>;
  body: string | null;
}

export const handler = async (event: NetlifyEvent) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  const authHeader =
    event.headers.authorization || event.headers.Authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: "Missing or invalid Authorization header" }),
    };
  }

  const idToken = authHeader.slice("Bearer ".length).trim();
  const app = getFirebaseAdminApp();

  let uid: string;
  try {
    const decoded = await getAuth(app).verifyIdToken(idToken);
    uid = decoded.uid;
  } catch {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ error: "Invalid or expired Firebase ID token" }),
    };
  }

  const db = getFirestore(app);
  const rateLimitRef = db.collection("rateLimits").doc(uid);

  try {
    const allowed = await db.runTransaction(async (tx) => {
      const snap = await tx.get(rateLimitRef);
      const now = Date.now();

      if (!snap.exists) {
        tx.set(rateLimitRef, {
          count: 1,
          windowStart: now,
          updatedAt: FieldValue.serverTimestamp(),
        });
        return true;
      }

      const data = snap.data() || {};
      const windowStart = typeof data.windowStart === "number" ? data.windowStart : 0;
      const count = typeof data.count === "number" ? data.count : 0;

      if (now - windowStart >= WINDOW_MS) {
        tx.set(rateLimitRef, {
          count: 1,
          windowStart: now,
          updatedAt: FieldValue.serverTimestamp(),
        });
        return true;
      }

      if (count >= MAX_REQUESTS_PER_WINDOW) {
        return false;
      }

      tx.update(rateLimitRef, {
        count: count + 1,
        updatedAt: FieldValue.serverTimestamp(),
      });
      return true;
    });

    if (!allowed) {
      return {
        statusCode: 429,
        headers,
        body: JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
      };
    }
  } catch (err) {
    console.error("Rate limit transaction error:", err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Failed to check rate limit" }),
    };
  }

  try {
    const body = event.body ? JSON.parse(event.body) : {};
    const {
      model = "gemini-2.5-flash",
      contents,
      config,
    } = body;

    if (!contents) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Missing 'contents' in request body" }),
      };
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: "Server missing GEMINI_API_KEY" }),
      };
    }

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model,
      contents,
      ...(config ? { config } : {}),
    });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ text: response.text }),
    };
  } catch (err) {
    console.error("GoogleGenAI error:", err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Failed to generate content" }),
    };
  }
};
