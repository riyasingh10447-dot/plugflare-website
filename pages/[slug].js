import React from 'react';
import Navbar from "../components/navbar"

import BlogList from "../components/Blogs/list"
import CTA2Section from "../components/home/cta2"
import Footer from "../components/home/footer"
const ArticlePage = ({ article }) => {
  if (!article) {
    return <div>Loading...</div>;
  }

  return (
    <div><div>    

      
              <Navbar />
              
              <div className="article-detail">
      <h1>{article.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: article.body }} />
      <p><strong>Author:</strong> {article.username}</p>
      <p><strong>Date:</strong> {article.datec}</p>
      <p><strong>Views:</strong> {article.viewcount}</p>
      <p><strong>Unique Views:</strong> {article.uviewcount}</p>
    </div>
              <CTA2Section />
              <Footer />
         </div>
    
    </div>
  );
};

export async function getStaticPaths() {
  // Fetch all articles to generate paths
  const res = await fetch('https://www.pcds.co.in/blogapi.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ uri: 'get', limit: 20, category: 'latest' }),
  });
  const articles = await res.json();

  // Generate paths with slug for each article
  const paths = articles.map(article => ({
   // params: { slug: article.title.toLowerCase().split(' ').join('-') },
   params: { slug: article.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') },
  }));

  return {
    paths,
    fallback: false, // or true if you want to enable incremental static regeneration
  };
}

export async function getStaticProps({ params }) {
  const { slug } = params;

  // Fetch the specific article based on the slug
  const res = await fetch('https://www.pcds.co.in/blogapi.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ uri: `${slug}`, limit: 1, category: 'latest' }), // use the slug as uri to get single record
  });
  const articles = await res.json();
  const article = articles || null; // assuming the API returns an array even for a single record

  return {
     

      
    
    props: { article },
  };
}

export default ArticlePage;