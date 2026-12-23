import { useEffect, useRef } from 'react';
import studioMarkup from './studio/markup.html?raw';

export default function App() {
  const hostRef = useRef(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    const existing = document.getElementById('numotix-studio-engine');
    if (existing) return;

    const script = document.createElement('script');
    script.id = 'numotix-studio-engine';
    script.src = './engine/numotix-engine.js';
    script.async = false;
    document.body.appendChild(script);
  }, []);

  return (
    <div
      ref={hostRef}
      id="numotix-react-root"
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: studioMarkup }}
    />
  );
}
