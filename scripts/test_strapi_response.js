import fs from 'fs';
import path from 'path';

// Parse .env.local manually
const envPath = path.resolve(process.cwd(), '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const match = line.match(/^\s*([\w.\-]+)\s*=\s*(.*)?\s*$/);
  if (match) {
    let value = match[2] ? match[2].trim() : '';
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1);
    } else if (value.startsWith("'") && value.endsWith("'")) {
      value = value.slice(1, -1);
    }
    env[match[1]] = value;
  }
});

const strapiUrl = env.NEXT_PUBLIC_STRAPI_URL || 'https://strapi-testdom8.lpcs.in';

async function run() {
  const params = [
    'populate[0]=cover',
    'populate[1]=blogdetailseo',
    'populate[2]=blogdetailseo.shareImage',
    'populate[3]=blogdetailscripts',
    'populate[4]=blogdetailfaq',
    'populate[5]=blogdetailfaq.image',
    'populate[6]=blogdetailfaq.items'
  ].join('&');
  
  const url = `${strapiUrl}/api/blog-listings?filters[slug][$eq]=tourist-attractions-at-munnar-a-perfect-nature-escape-with-flora-and-fauna&${params}`;
  console.log('Fetching populated blog from URL:', url);
  try {
    const res = await fetch(url);
    const text = await res.text();
    console.log(`Status: ${res.status}`);
    console.log('Response body:', text);
  } catch (error) {
    console.error('Fetch failed:', error.message);
  }
}

run();
