import { chatbotConfig } from "@/lib/config";

const BASE_URL = chatbotConfig.csApi.baseUrl;

export async function createCsSession(): Promise<string> {
  const res = await fetch(`${BASE_URL}/cs/session`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  const data = await res.json();
  return data.session_token;
}

export async function sendCsMessage(sessionToken: string, message: string) {
  const res = await fetch(`${BASE_URL}/cs/message`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_token: sessionToken, message }),
  });
  return res.json();
}

export async function getCsMessages(sessionToken: string) {
  const res = await fetch(
    `${BASE_URL}/cs/messages?session_token=${sessionToken}`
  );
  return res.json();
}