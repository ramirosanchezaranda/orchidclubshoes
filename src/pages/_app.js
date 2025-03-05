import '../styles/globals.scss';
import '../styles/custom.css';
import { AnimatePresence } from 'framer-motion';

// Main application wrapper with global styles and animations
function MyApp({ Component, pageProps, router }) {
  return (
    // Use AnimatePresence for page transitions
    <AnimatePresence mode="wait">
      <Component {...pageProps} key={router.route} />
    </AnimatePresence>
  );
}

export default MyApp;
