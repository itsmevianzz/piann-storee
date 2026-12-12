exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { target, message, adminPin } = JSON.parse(event.body);
    const TOKEN_FONNTE = process.env.TOKEN_FONNTE;

    if (!TOKEN_FONNTE) {
      return {
        statusCode: 500,
        body: JSON.stringify({ status: false, reason: "TOKEN_FONNTE belum diatur di Netlify" })
      };
    }

    // Validasi PIN jika request berasal dari link konfirmasi lunas admin
    if (adminPin !== undefined) {
      const VALID_PIN = process.env.ADMIN_PIN || "123456";
      if (String(adminPin).trim() !== String(VALID_PIN).trim()) {
        return {
          statusCode: 401,
          body: JSON.stringify({ status: false, reason: "PIN Admin salah!" })
        };
      }
    }

    const response = await fetch("https://api.fonnte.com/send", {
      method: "POST",
      headers: {
        "Authorization": TOKEN_FONNTE,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        target: target,
        message: message
      })
    });

    const data = await response.json();

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ status: false, reason: err.message })
    };
  }
};
