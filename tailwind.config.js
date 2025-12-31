/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
 
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      fontFamily: {
        'customregular' : ['opensaucesans', 'sans-serif'],
        'custommedium': ['opensaucesans-medium', 'sans-serif'],
        'custombold': ['opensaucesans-bold', 'sans-serif'],
        'customsemibold': ['opensaucesans-semibold', 'sans-serif'],
      },
      
      transform: {
        'clicked': 'translateZ(-20px) scale(0.9)',
      },
      transitionDuration: {
       // '300': '300ms',
      },
      boxShadow: {
        'md-inset': 'inset 0px 0px 10px rgba(0, 0, 0, 0.2)',
      },
      borderWidth: {
        '12': '12px',
        '16': '16px',
        '20': '20px',
      },

    },
  },
  daisyui: {
    themes: [
      {
        mytheme: {
        
            "primary": "#49DE80",
                    
            "secondary": "#d926a9",
                    
            "accent": "#1fb2a6",
                    
            "neutral": "#2a323c",
                    
            "base-100": "#1d232a",
                    
            "info": "#3abff8",
                    
            "success": "#49DE80",
                    
            "warning": "#fbbd23",
                    
            "error": "#f87272",
            },
          },
        ],
      },
      
      plugins: [
        require("daisyui"),
        function ({ addUtilities }) {
          addUtilities({
            '.article-container': {
           
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px',
              justifyContent: 'center',
              padding: '20px',
             
               
            },
            '.article-card': {
              background: '#f9f9f9',
              border: '1px solid #ddd',
              borderRadius: '8px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
              // Ensures cards take full width initially
              maxWidth: '550px',
             // gridtemplatecolumns: 'repeat(2, 1fr)',
              padding: '20px',
              transition: 'box-shadow 0.3s ease',
              color: 'black',
              minHeight: '300px', // Example: Set a minimum height for consistent size
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              width: 'calc(100% / 2)'
            },
            '.article-card:hover': {
              boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)',
            },
            '.article-card h1': {
              fontSize: '24px',
              marginBottom: '10px',
              color: 'black',
            },
            '.article-body': {
              marginBottom: '15px',
              color: 'black',
              flex: '1',
            },
           
            '.read-more': {
              background: 'none',
              border: 'none',
              color: '#007bff',
              cursor: 'pointer',
              fontSize: '14px',
              padding: '0',
              textDecoration: 'underline',
            },
            '.read-more:hover': {
              textDecoration: 'none',
            },
            '.article-detail': {
              background: '#072d1e',
              border: '1px solid #ddd',
              padding: '20px',
              maxWidth: '800px',
              margin: '170px auto',
              position: 'relative',
              top: '30px',
            },
            '.article-detail h1': {
              fontSize: '32px',
              marginBottom: '20px',
            },
            '.article-detail p': {
              marginBottom: '10px',
            },
           

          });
        },
      ],
    }
  //plugins: [require("daisyui")],
//}


