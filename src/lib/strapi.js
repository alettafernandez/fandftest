export function getStrapiURL(path = '') {
  const host = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://127.0.0.1:1338';
  return `${host}${path}`;
}

export function getStrapiMedia(media) {
  if (!media) return null;
  
  // Media can be a string path or a Strapi media object
  const url = typeof media === 'string' ? media : media.url;
  
  if (!url) return null;
  
  if (url.startsWith('/') || url.startsWith('//')) {
    return getStrapiURL(url);
  }
  
  return url;
}

export async function fetchHomePage() {
  const url = getStrapiURL('/api/home');
  try {
    const isDev = process.env.NODE_ENV === 'development';
    const res = await fetch(url, {
      cache: isDev ? 'no-store' : 'force-cache',
      next: isDev ? undefined : { revalidate: 10 },
    });
    if (!res.ok) {
      console.warn(`Failed to fetch home page from Strapi (status ${res.status}). Using fallback static data.`);
      return null;
    }
    const json = await res.json();
    return json?.data || null;
  } catch (error) {
    console.warn(`Unable to fetch home page from Strapi: ${error.message}. Using fallback static data.`);
    return null;
  }
}

export async function fetchAboutPage() {
  const url = getStrapiURL('/api/about');
  try {
    const isDev = process.env.NODE_ENV === 'development';
    const res = await fetch(url, {
      cache: isDev ? 'no-store' : 'force-cache',
      next: isDev ? undefined : { revalidate: 10 },
    });
    if (!res.ok) {
      console.warn(`Failed to fetch about page from Strapi (status ${res.status}). Using fallback static data.`);
      return null;
    }
    const json = await res.json();
    return json?.data || null;
  } catch (error) {
    console.warn(`Unable to fetch about page from Strapi: ${error.message}. Using fallback static data.`);
    return null;
  }
}

export async function fetchExperiencePage() {
  const url = getStrapiURL('/api/experience');
  try {
    const isDev = process.env.NODE_ENV === 'development';
    const res = await fetch(url, {
      cache: isDev ? 'no-store' : 'force-cache',
      next: isDev ? undefined : { revalidate: 10 },
    });
    if (!res.ok) {
      console.warn(`Failed to fetch experience page from Strapi (status ${res.status}). Using fallback static data.`);
      return null;
    }
    const json = await res.json();
    return json?.data || null;
  } catch (error) {
    console.warn(`Unable to fetch experience page from Strapi: ${error.message}. Using fallback static data.`);
    return null;
  }
}

export async function fetchVisitPage() {
  const url = getStrapiURL('/api/plan-your-visit');
  try {
    const isDev = process.env.NODE_ENV === 'development';
    const res = await fetch(url, {
      cache: isDev ? 'no-store' : 'force-cache',
      next: isDev ? undefined : { revalidate: 10 },
    });
    if (!res.ok) {
      console.warn(`Failed to fetch plan-your-visit page from Strapi (status ${res.status}). Using fallback static data.`);
      return null;
    }
    const json = await res.json();
    return json?.data || null;
  } catch (error) {
    console.warn(`Unable to fetch plan-your-visit page from Strapi: ${error.message}. Using fallback static data.`);
    return null;
  }
}

export async function fetchContactPage() {
  const url = getStrapiURL('/api/contact');
  try {
    const isDev = process.env.NODE_ENV === 'development';
    const res = await fetch(url, {
      cache: isDev ? 'no-store' : 'force-cache',
      next: isDev ? undefined : { revalidate: 10 },
    });
    if (!res.ok) {
      console.warn(`Failed to fetch contact page from Strapi (status ${res.status}). Using fallback static data.`);
      return null;
    }
    const json = await res.json();
    return json?.data || null;
  } catch (error) {
    console.warn(`Unable to fetch contact page from Strapi: ${error.message}. Using fallback static data.`);
    return null;
  }
}

export function parseMarkdownToSections(markdown) {
  if (!markdown) return [];
  const sections = [];
  const blocks = markdown.split(/\n\s*\n/);
  
  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;
    
    if (trimmed.startsWith('#')) {
      const levelMatch = trimmed.match(/^(#+)\s+/);
      const level = levelMatch ? levelMatch[1].length : 1;
      const headingText = trimmed.replace(/^#+\s+/, '');
      sections.push({
        type: 'heading',
        level: level,
        text: headingText
      });
    } else if (trimmed.startsWith('* ') || trimmed.startsWith('- ') || /^\d+\.\s+/.test(trimmed)) {
      const isOrdered = /^\d+\.\s+/.test(trimmed);
      const items = trimmed.split('\n')
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => line.replace(/^([*-\s]|\d+\.\s+)+/, ''));
      sections.push({
        type: 'list',
        ordered: isOrdered,
        items: items
      });
    } else if (trimmed.startsWith('![') && trimmed.includes('](')) {
      const match = trimmed.match(/!\[(.*?)\]\((.*?)\)/);
      if (match) {
        const src = match[2];
        const absoluteSrc = (src.startsWith('/') || src.startsWith('//')) ? getStrapiURL(src) : src;
        sections.push({
          type: 'image',
          alt: match[1],
          src: absoluteSrc
        });
      }
    } else {
      sections.push({
        type: 'paragraph',
        text: trimmed
      });
    }
  }
  return sections;
}

export async function fetchBlogPage() {
  const url = getStrapiURL('/api/blog');
  try {
    const isDev = process.env.NODE_ENV === 'development';
    const res = await fetch(url, {
      cache: isDev ? 'no-store' : 'force-cache',
      next: isDev ? undefined : { revalidate: 10 },
    });
    if (!res.ok) {
      console.warn(`Failed to fetch blog page from Strapi (status ${res.status}). Using fallback static data.`);
      return null;
    }
    const json = await res.json();
    return json?.data || null;
  } catch (error) {
    console.warn(`Unable to fetch blog page from Strapi: ${error.message}. Using fallback static data.`);
    return null;
  }
}

export async function fetchBlogListings(page = 1, pageSize = 10) {
  const url = getStrapiURL(`/api/blog-listings?pagination[page]=${page}&pagination[pageSize]=${pageSize}&populate=*`);
  try {
    const isDev = process.env.NODE_ENV === 'development';
    const res = await fetch(url, {
      cache: isDev ? 'no-store' : 'force-cache',
      next: isDev ? undefined : { revalidate: 10 },
    });
    if (!res.ok) {
      console.warn(`Failed to fetch blog listings from Strapi (status ${res.status}). Using fallback static data.`);
      return null;
    }
    const json = await res.json();
    const data = json?.data || [];
    const posts = data.map((item, idx) => {
      const published = item.addeddate || item.publishedAt || item.createdAt;
      const formattedDate = published 
        ? new Date(published).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : '';
      return {
        id: item.id,
        slug: item.slug,
        title: item.title,
        date: formattedDate,
        image: getStrapiMedia(item.cover?.url) || item.cover?.url || '/assets/images/blog/blog-1.jpg',
        description: item.shortdescription || (item.boxdescription ? item.boxdescription.slice(0, 150) + '...' : ''),
        size: (idx % 5 === 3 || idx % 5 === 4) ? 'large' : 'small',
        intro: item.boxdescription ? item.boxdescription.split('\n\n') : [],
        sections: parseMarkdownToSections(item.content),
        alt: item.alt || item.cover?.alternativeText || item.title
      };
    });
    return {
      posts,
      meta: json?.meta || { pagination: { page, pageSize, pageCount: 1, total: posts.length } }
    };
  } catch (error) {
    console.warn(`Unable to fetch blog listings from Strapi: ${error.message}. Using fallback static data.`);
    return null;
  }
}

export async function fetchBlogBySlug(slug) {
  const params = [
    'populate[0]=cover',
    'populate[1]=blogdetailseo',
    'populate[2]=blogdetailseo.shareImage',
    'populate[3]=blogdetailscripts',
    'populate[4]=blogdetailfaq',
    'populate[5]=blogdetailfaq.image',
    'populate[6]=blogdetailfaq.items'
  ].join('&');
  const urlWithNewComponents = getStrapiURL(`/api/blog-listings?filters[slug][$eq]=${slug}&${params}`);
  const safeUrl = getStrapiURL(`/api/blog-listings?filters[slug][$eq]=${slug}&populate=*`);

  try {
    const isDev = process.env.NODE_ENV === 'development';
    let res = await fetch(urlWithNewComponents, {
      cache: isDev ? 'no-store' : 'force-cache',
      next: isDev ? undefined : { revalidate: 10 },
    });

    if (!res.ok) {
      console.warn(`Fetch with new components failed (status ${res.status}). Falling back to simple query.`);
      res = await fetch(safeUrl, {
        cache: isDev ? 'no-store' : 'force-cache',
        next: isDev ? undefined : { revalidate: 10 },
      });
    }

    if (!res.ok) {
      console.warn(`Failed to fetch blog by slug from Strapi (status ${res.status}). Using fallback static data.`);
      return null;
    }

    const json = await res.json();
    const data = json?.data || [];
    if (data.length === 0) return null;
    const item = data[0];
    const published = item.addeddate || item.publishedAt || item.createdAt;
    const formattedDate = published 
      ? new Date(published).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : '';

    return {
      id: item.id,
      slug: item.slug,
      title: item.title,
      date: formattedDate,
      image: getStrapiMedia(item.cover?.url) || item.cover?.url || '/assets/images/blog/blog-1.jpg',
      heroImage: getStrapiMedia(item.cover?.url) || item.cover?.url || '/assets/images/blog/blog-1.jpg',
      description: item.shortdescription || (item.boxdescription ? item.boxdescription.slice(0, 150) + '...' : ''),
      intro: item.boxdescription ? item.boxdescription.split('\n\n') : [],
      sections: parseMarkdownToSections(item.content),
      blogdetailseo: item.blogdetailseo || null,
      blogdetailscripts: item.blogdetailscripts || null,
      blogdetailfaq: item.blogdetailfaq || null,
      alt: item.alt || item.cover?.alternativeText || item.title
    };
  } catch (error) {
    console.warn(`Unable to fetch blog by slug from Strapi: ${error.message}. Using fallback static data.`);
    return null;
  }
}
