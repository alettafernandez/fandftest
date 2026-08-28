async function main() {
  try {
    const { fetchBlogListings, fetchBlogBySlug } = await import('./src/lib/strapi.js');
    process.env.NEXT_PUBLIC_STRAPI_URL = 'http://localhost:1340';
    
    console.log('--- TEST: fetchBlogListings(1, 1) ---');
    const listings = await fetchBlogListings(1, 1);
    console.log(`Found ${listings?.posts?.length || 0} posts.`);
    console.log('Meta:', JSON.stringify(listings?.meta, null, 2));
    if (listings && listings.posts && listings.posts.length > 0) {
      console.log('First post title:', listings.posts[0].title);
      console.log('First post image:', listings.posts[0].image);
      console.log('First post size:', listings.posts[0].size);
      console.log('First post intro length:', listings.posts[0].intro.length);
      console.log('First post sections count:', listings.posts[0].sections.length);
      
      console.log('\n--- TEST: fetchBlogBySlug(slug) ---');
      const slug = listings.posts[0].slug;
      console.log(`Fetching slug: ${slug}...`);
      const details = await fetchBlogBySlug(slug);
      console.log('Details title:', details?.title);
      console.log('Details intro paragraphs:', details?.intro);
      console.log('Details parsed sections:', JSON.stringify(details?.sections, null, 2));
    }
  } catch (error) {
    console.error('Error during test:', error);
  }
}
main();
