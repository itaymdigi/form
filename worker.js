addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      }
    });
  }

  if (request.method !== 'POST') {
    return new Response('Only POST allowed', { status: 405 });
  }

  try {
    const body = await request.json();
    const { name, email, phone, type, subject, message } = body;

    const airtableResponse = await fetch('https://gateway.maton.ai/airtable/v0/records', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer Frnm7VWYjIM8xz2cKkBuXjKQsOon5H8mmaRQdJzzYhLSVD4yarXiWCLYmfSYRCYf0nSr-rid6gMU2sqHekH8NnA7_aW-17LSErk',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        records: [{
          fields: {
            'Name': name,
            'Email': email,
            'Phone': phone || '',
            'Type': type,
            'Subject': subject,
            'Message': message,
            'Submitted At': new Date().toISOString().split('T')[0]
          }
        }]
      })
    });

    const result = await airtableResponse.json();

    return new Response(JSON.stringify({ success: true, result }), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  }
}
