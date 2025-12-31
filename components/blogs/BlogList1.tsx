{/*
  import React, { useEffect, useState } from 'react';

const BlogList = () => {
  const [article, setArticle] = useState(null);
  const [params] = useState({ uri: 'get', limit: 20 });
  useEffect(() => {
    const fetchArticle = async () => {
      const response = await fetch('https://www.plugflare.com/blogapi.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });
      const data = await response.json();
    
      console.log('Response data:', data);
      setArticle(data);
    };

    fetchArticle();
  }, [params]);

  if (!article) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>{article.title}</h1>
      <p>{article.body}</p>
      <p><strong>Author:</strong> {article.username}</p>
      <p><strong>Date:</strong> {article.datec}</p>
      <p><strong>Views:</strong> {article.viewcount}</p>
      <p><strong>Unique Views:</strong> {article.uviewcount}</p>
    </div>
  );

  
};

export default BlogList;







{/* import React, { useEffect, useState } from 'react';

interface Article {
  title: string;
  body: string;
  username: string;
  datec: string;
  viewcount: number;
  uviewcount: number;
}

const App = () => {
  const [article, setArticle] = useState<Article | null>(null);
  //const [params] = useState({ uri: 'get', limit: 20 });
  const [params, setParams] = useState({ uri: 'get', limit: 20, category: 'latest' }); 
 
  useEffect(() => {
    setParams({ ...params, category: 'latest' });
    const fetchArticle = async () => {
      try{
      const response = await fetch('https://www.plugflare.com/blogapi.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });
      const data: Article = await response.json();
      console.log('Response data:', data);
      setArticle(data);
    }
    catch (error) {
      console.error('Error fetching data:', error);
    }
    };
    fetchArticle();
  }, [params]);

  if (!article) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>{article.title}</h1>
      <p>{article.body}</p>
      <p><strong>Author:</strong> {article.username}</p>
      <p><strong>Date:</strong> {article.datec}</p>
      <p><strong>Views:</strong> {article.viewcount}</p>
      <p><strong>Unique Views:</strong> {article.uviewcount}</p>
    </div>
  );
};

export default App;
*/}



{/*import React, { useState } from 'react';

interface Article {
  title: string;
  body: string;
  username: string;
  datec: string;
  viewcount: number;
  uviewcount: number;
}

const App = () => {
  const [article, setArticle] = useState<Article | null>(null);
  const [params, setParams] = useState({ uri: 'get', limit: 1, category: 'latest' });
  const [isLoading, setIsLoading] = useState(false);

  const fetchArticle = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://www.plugflare.com/blogapi.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });
      const data: Article = await response.json();
      console.log('Response data:', data);
      setArticle(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  fetchArticle();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!article) {
    return <div>No article found</div>;
  }

  return (
    <div>
      <h1>{article.title}</h1>
      <p>{article.body}</p>
      <p><strong>Author:</strong> {article.username}</p>
      <p><strong>Date:</strong> {article.datec}</p>
      <p><strong>Views:</strong> {article.viewcount}</p>
      <p><strong>Unique Views:</strong> {article.uviewcount}</p>
    </div>
  );
};

export default App;
*/}



{/*
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
interface Article {
  title: string;
  body: string;
  username: string;
  datec: string;
  viewcount: number;
  uviewcount: number;
}

const App = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [params] = useState({ uri: 'get', limit: 20, category: 'latest' });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchArticles = async () => {
      setIsLoading(true);
      console.log('Fetching articles with params:', params);
      try {
        const response = await fetch('https://thingproxy.freeboard.io/fetch/https://www.plugflare.com/blogapi.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(params),
        });

        if (!response.ok) {
          throw new Error('HTTP error! status: ${response.status}');
        }

        const data = await response.json();
        console.log('Response data:', data); // Log the response data

        if (Array.isArray(data)) {
          setArticles(data);
        } else {
          console.error('Expected an array but got:', data);
          setArticles([]);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setArticles([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticles();
  }, [params]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (articles.length === 0) {
    return <div>No articles found</div>;
  }

  return (
    <div className="article-container">
      {articles.map((article, index) => (
        <ArticleCard key={index} article={article} />
      ))}
    </div>
  );
};


  const ArticleCard = ({ article }: { article: Article; }) => {
  const [showFullText, setShowFullText] = useState(false);
  const toggleText = () => setShowFullText(!showFullText);
  const trimmedBody = article.body.length > 300 ? '${article.body.substring(0, 300)}...' : article.body;

  return (
    <div className="article-card">
      <h1>{article.title}</h1>
      <div className="article-body">
        <div dangerouslySetInnerHTML={{ __html: showFullText ? article.body : trimmedBody }} />
        {article.body.length > 300 && (
        <button onClick={toggleText} className="read-more">
           {showFullText ? 'Show less' : 'Read more'}
         </button>
        
        )}
      </div>
      <p><strong>Author:</strong> {article.username}</p>
      <p><strong>Date:</strong> {article.datec}</p>
      <p><strong>Views:</strong> {article.viewcount}</p>
      <p><strong>Unique Views:</strong> {article.uviewcount}</p>
    </div>
  );
};

export default App; */}



import React, { useState, useEffect } from 'react';
import Link from 'next/link';


interface Article {
  title: string;
  body: string;
  username: string;
  datec: string;
  viewcount: number;
  uviewcount: number;
}

const App = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [params] = useState({ uri: 'get', limit: 20, category: 'latest' });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchArticles = async () => {
      setIsLoading(true);
      console.log('Fetching articles with params:', params);
      try {
        const response = await fetch('https://www.plugflare.com/blogapi.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(params),
        });

        if (!response.ok) {
          throw new Error('HTTP error! status: ${response.status}');
        }

        const data = await response.json();
        console.log('Response data:', data); // Log the response data

        if (Array.isArray(data)) {
          setArticles(data);
        } else {
          console.error('Expected an array but got:', data);
          setArticles([]);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setArticles([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticles();
  }, [params]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (articles.length === 0) {
    return <div>No articles found</div>;
  }

  return (
    <div className="article-container  ">
      {articles.map((article, index) => (
        <ArticleCard key={index} article={article} />
      ))}
    </div>
  );
};

const ArticleCard = ({ article }: { article: Article }) => {
  const [showFullText, setShowFullText] = useState(false);
  const toggleText = () => setShowFullText(!showFullText);
  const trimmedBody = article.body.length > 300 ? '${article.body.substring(0, 300)}...' : article.body;
  const slug = article.title.toLowerCase().split(' ').join('-');

  return (
    <div className="article-card ">
      <h1>{article.title}</h1>
     
      <div className="article-body">
        <div dangerouslySetInnerHTML={{ __html: showFullText ? article.body : trimmedBody }} />
        {article.body.length > 300 && (
          <div>
           <Link href={`/${slug}`}  className="read-more">
           {showFullText ? 'Show less' : 'Read more'}
         </Link>
         </div>
         
        )}
         
      </div>
      
      <p><strong>Author:</strong> {article.username}</p>
      <p><strong>Date:</strong> {article.datec}</p>
      <p><strong>Views:</strong> {article.viewcount}</p>
      <p><strong>Unique Views:</strong> {article.uviewcount}</p>
    </div>
  );
};
export default App;








