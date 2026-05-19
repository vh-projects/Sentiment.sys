const BASE_URL = "http://127.0.0.1:8000";

export async function predictSentiment(review) {
  const res = await fetch(`${BASE_URL}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ review }),
  });
  if (!res.ok) throw new Error("Prediction failed");
  return res.json();
}

export async function getMetrics() {
  const res = await fetch(`${BASE_URL}/metrics`);
  if (!res.ok) throw new Error("Failed to fetch metrics");
  return res.json();
}

export async function getHealth() {
  const res = await fetch(`${BASE_URL}/health`);
  if (!res.ok) throw new Error("Health check failed");
  return res.json();
}


export async function explainSentiment(review) {
  const res = await fetch(`${BASE_URL}/explain`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ review }),
  });
  if (!res.ok) throw new Error("Explanation failed");
  return res.json();
}






// const BASE_URL = "http://127.0.0.1:8000";

// async function req(url, options = {}) {
//   const res = await fetch(BASE_URL + url, options);
//   if (!res.ok) throw new Error(await res.text());
//   return res.json();
// }

// export const getHealth = () => req("/health");
// export const getMetrics = () => req("/metrics");
// export const predictSentiment = review => req("/predict", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({ review }),
// });
// export const explainSentiment = review => req("/explain", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({ review }),
// });








// const BASE_URL = "http://127.0.0.1:8000";

// export async function predictSentiment(review) {
//   const res = await fetch(`${BASE_URL}/predict`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ review }),
//   });
//   if (!res.ok) throw new Error("Prediction failed");
//   return res.json();
// }

// export async function explainSentiment(review) {
//   const res = await fetch(`${BASE_URL}/explain`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ review }),
//   });
//   if (!res.ok) throw new Error("Explanation failed");
//   return res.json();
// }

// export async function getMetrics() {
//   const res = await fetch(`${BASE_URL}/metrics`);
//   if (!res.ok) throw new Error("Failed to fetch metrics");
//   return res.json();
// }

// export async function getHealth() {
//   const res = await fetch(`${BASE_URL}/health`);
//   if (!res.ok) throw new Error("Health check failed");
//   return res.json();
// }