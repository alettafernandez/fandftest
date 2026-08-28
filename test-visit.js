async function main() {
  try {
    const { fetchVisitPage } = await import('./src/lib/strapi.js');
    process.env.NEXT_PUBLIC_STRAPI_URL = 'http://localhost:1340';
    console.log('Fetching visit page...');
    const data = await fetchVisitPage();
    console.log('Result:', JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error:', error);
  }
}
main();
