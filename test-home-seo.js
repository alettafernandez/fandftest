async function main() {
  try {
    process.env.NEXT_PUBLIC_STRAPI_URL = 'http://localhost:1340';
    const { fetchHomePage } = await import('./src/lib/strapi.js');

    console.log('--- FETCH HOMEPAGE SEO SCRIPTS ---');
    const homeData = await fetchHomePage();
    if (homeData) {
      console.log('Home title:', homeData.title);
      console.log('SEO meta title:', homeData.seo?.metaTitle);
      console.log('Homescripts headscript present:', !!homeData.homescripts?.headscript);
      console.log('Homescripts bodyscript present:', !!homeData.homescripts?.bodyscript);
      console.log('Homescripts footerscript present:', !!homeData.homescripts?.footerscript);
      if (homeData.homescripts) {
        console.log('\nHomescripts snippet:');
        console.log('Headscript excerpt:', homeData.homescripts.headscript?.slice(0, 150) + '...');
        console.log('Bodyscript excerpt:', homeData.homescripts.bodyscript?.slice(0, 150) + '...');
      }
    } else {
      console.log('Failed to retrieve homepage data.');
    }
  } catch (error) {
    console.error('Error during test:', error);
  }
}
main();
