export async function verifyRecaptcha(token: unknown) {
  if (typeof token !== "string" || !token) return false
  const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret: process.env.RECAPTCHA_SECRET_KEY || "", response: token }),
  })
  const result = await response.json()
  return Boolean(result.success) && (result.score ?? 0) >= 0.5
}
