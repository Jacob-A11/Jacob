// import { Resend } from "resend";

// function firstIp(value) {
//   if (!value) return "";
//   return String(value).split(",")[0].trim();
// }

// function isBot(userAgent = "") {
//   return /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|linkedinbot|whatsapp|preview/i.test(
//     userAgent
//   );
// }

// export default async function handler(req, res) {
//   if (req.method !== "POST") {
//     res.setHeader("Allow", "POST");
//     return res.status(405).json({ error: "Method not allowed" });
//   }

//   try {
//     if (!process.env.RESEND_API_KEY) {
//       return res.status(500).json({ error: "Missing RESEND_API_KEY" });
//     }
//     if (!process.env.RESEND_FROM_EMAIL) {
//       return res.status(500).json({ error: "Missing RESEND_FROM_EMAIL" });
//     }
//     if (!process.env.ALERT_TO_EMAIL) {
//       return res.status(500).json({ error: "Missing ALERT_TO_EMAIL" });
//     }

//     const resend = new Resend(process.env.RESEND_API_KEY);

//     const userAgent = req.headers["user-agent"] || "";
//     if (isBot(userAgent)) {
//       return res.status(204).end();
//     }

//     const ip =
//       firstIp(req.headers["x-vercel-forwarded-for"]) ||
//       firstIp(req.headers["x-forwarded-for"]) ||
//       req.headers["x-real-ip"] ||
//       "Unknown";

//     const path = req.body?.path || "/";
//     const referrer = req.body?.referrer || "Direct";

//     const city = req.headers["x-vercel-ip-city"] || "Unknown";
//     const region = req.headers["x-vercel-ip-country-region"] || "Unknown";
//     const country = req.headers["x-vercel-ip-country"] || "Unknown";
//     const postal = req.headers["x-vercel-ip-postal-code"] || "Unknown";
//     const latitude = req.headers["x-vercel-ip-latitude"] || "Unknown";
//     const longitude = req.headers["x-vercel-ip-longitude"] || "Unknown";
//     const timezone = req.headers["x-vercel-ip-timezone"] || "Unknown";

//     const { data, error } = await resend.emails.send({
//       from: process.env.RESEND_FROM_EMAIL,
//       to: process.env.ALERT_TO_EMAIL,
//       subject: `Portfolio visit: ${path}`,
//       html: `
//         <div style="font-family:Arial,sans-serif;line-height:1.6">
//           <h2>New portfolio visit</h2>
//           <p><strong>Site:</strong> ${process.env.SITE_URL || "Unknown"}</p>
//           <p><strong>Page:</strong> ${path}</p>
//           <p><strong>IP:</strong> ${ip}</p>
//           <p><strong>City:</strong> ${city}</p>
//           <p><strong>Region:</strong> ${region}</p>
//           <p><strong>Country:</strong> ${country}</p>
//           <p><strong>Postal:</strong> ${postal}</p>
//           <p><strong>Latitude:</strong> ${latitude}</p>
//           <p><strong>Longitude:</strong> ${longitude}</p>
//           <p><strong>Timezone:</strong> ${timezone}</p>
//           <p><strong>Referrer:</strong> ${referrer}</p>
//           <p><strong>User-Agent:</strong> ${userAgent}</p>
//         </div>
//       `,
//     });

//     if (error) {
//       return res.status(500).json({ error: error.message || "Email send failed" });
//     }

//     return res.status(200).json({ ok: true, id: data?.id || null });
//   } catch (error) {
//     return res.status(500).json({
//       error: error instanceof Error ? error.message : "Unexpected error",
//     });
//   }
// }



import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function firstIp(value) {
  if (!value) return "Unknown";
  return String(value).split(",")[0].trim();
}

function isBot(userAgent = "") {
  return /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|linkedinbot|whatsapp|preview/i.test(
    userAgent
  );
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const userAgent = req.headers["user-agent"] || "";
    if (isBot(userAgent)) {
      return res.status(204).end();
    }

    const ip =
      firstIp(req.headers["x-vercel-forwarded-for"]) ||
      firstIp(req.headers["x-forwarded-for"]) ||
      req.headers["x-real-ip"] ||
      "Unknown";

    const no = req.body?.no || "Unknown";
    const browserId = req.body?.browserId || "Unknown";
    const eventType = req.body?.eventType || "Unknown";
    const path = req.body?.path || "/";
    const referrer = req.body?.referrer || "Direct";

    const city = req.headers["x-vercel-ip-city"] || "Unknown";
    const region = req.headers["x-vercel-ip-country-region"] || "Unknown";
    const country = req.headers["x-vercel-ip-country"] || "Unknown";
    const postal = req.headers["x-vercel-ip-postal-code"] || "Unknown";
    const latitude = req.headers["x-vercel-ip-latitude"] || "Unknown";
    const longitude = req.headers["x-vercel-ip-longitude"] || "Unknown";
    const timezone = req.headers["x-vercel-ip-timezone"] || "Unknown";

    const subject = `Portfolio visit: ${ip} : ${city}, ${region} ${postal}, ${country}`;

    const html = `
      <div style="font-family:Arial,sans-serif;line-height:1.6">
        <h2>New portfolio visit</h2>
        <p><strong>No:</strong> ${no}</p>
        <p><strong>Browser ID:</strong> ${browserId}</p>
        <p><strong>Event:</strong> ${eventType}</p>
        <p><strong>Site:</strong> ${process.env.SITE_URL || "Unknown"}</p>
        <p><strong>Page:</strong> ${path}</p>
        <p><strong>IP:</strong> ${ip}</p>
        <p><strong>City:</strong> ${city}</p>
        <p><strong>Region:</strong> ${region}</p>
        <p><strong>Country:</strong> ${country}</p>
        <p><strong>Postal:</strong> ${postal}</p>
        <p><strong>Latitude:</strong> ${latitude}</p>
        <p><strong>Longitude:</strong> ${longitude}</p>
        <p><strong>Timezone:</strong> ${timezone}</p>
        <p><strong>Referrer:</strong> ${referrer}</p>
        <p><strong>User-Agent:</strong> ${userAgent}</p>
        <p><strong>Time:</strong> ${new Date().toISOString()}</p>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: process.env.ALERT_TO_EMAIL,
      subject,
      html,
    });

    if (error) {
      return res.status(500).json({
        error: error.message || "Email send failed",
      });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Unexpected error",
    });
  }
}