import '../styles/globals.css';
import '../styles/theme.css';
import { useState, useEffect } from 'react';
import type { AppProps } from 'next/app';

function MyApp({ Component, pageProps }: AppProps) {
  const [theme, setTheme] = useState('light');
  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);
  return <Component {...pageProps} theme={theme} setTheme={setTheme} />;
}

export default MyApp;
