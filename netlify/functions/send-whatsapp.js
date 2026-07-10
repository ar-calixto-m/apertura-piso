exports.handler = async function(event, context) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  try {
    const { to, message } = JSON.parse(event.body);

    const SID = "ACb7e91824ba65f3c89e49a6ef58055c82";
    const TOKEN = "85d775660ba6aae70f71c1302a5486e4";
    const FROM = "whatsapp:+14155238886";

    const url = `https://api.twilio.com/2010-04-01/Accounts/${SID}/Messages.json`;
    const body = new URLSearchParams({ From: FROM, To: to, Body: message });

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Basic " + Buffer.from(`${SID}:${TOKEN}`).toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    const data = await response.json();
    return {
      statusCode: response.status,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    };
  } catch (e) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: e.message }),
    };
  }
};
