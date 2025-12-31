import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const response = await fetch('https://www.plugflare.com/cpm/formapi.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(req.body), // forwarding request body
    });

    if (response.ok) {
      const data = await response.json(); // if API returns JSON
      return res.status(200).json({ success: true, data });
    } else {
      const errorText = await response.text();
      return res.status(response.status).json({ success: false, message: errorText });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
}
