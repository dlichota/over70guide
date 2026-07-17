// This file handles API communication securely via Netlify's serverless infrastructure.
const fetch = require("node-fetch");

const MODEL_NAME = "gemini-2.5-flash-preview-09-2025";
const BASE_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent`;

exports.handler = async function (event, context) {
  // Access the key stored in Netlify's Environment Variables (set this in your dashboard)
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return { statusCode: 500, body: JSON.stringify({ error: "Missing API Key" }) };

  try {
    const response = await fetch(`${BASE_URL}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: event.body
    });
    const data = await response.json();
    return { statusCode: response.status, body: JSON.stringify(data) };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: "Proxy Failed" }) };
  }
};
