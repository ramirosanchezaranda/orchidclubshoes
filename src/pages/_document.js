import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Meta tags */}
        <meta charSet="utf-8" />
        <meta name="description" content="Orchid Shoes - Premium footwear at accessible prices" />
        <meta name="keywords" content="shoes, sneakers, footwear, affordable luxury, premium" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        
        {/* Google Fonts - Albert Sans */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Albert+Sans:ital,wght@0,100..900;1,100..900&family=Manrope:wght@200..800&display=swap" rel="stylesheet" />
        
        {/* Custom fonts */}
        <link 
          rel="stylesheet" 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" 
        />
        
        {/* We'll use Inter as a fallback until custom fonts are loaded */}
        <style jsx global>{`
          /* Custom font face declarations would go here */
          /* For now we're using Inter as a fallback */
          
          @font-face {
            font-family: 'Suisse Intl';
            src: url('/fonts/suisse-intl.woff2') format('woff2');
            font-weight: normal;
            font-style: normal;
            font-display: swap;
          }
          
          @font-face {
            font-family: 'Editorial Old';
            src: url('/fonts/editorial-old.woff2') format('woff2');
            font-weight: 300;
            font-style: normal;
            font-display: swap;
          }
        `}</style>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
