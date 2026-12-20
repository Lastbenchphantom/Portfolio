import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/content';

export default function CopyEmail({ className = 'btn btn-secondary' }) {
  const [state, setState] = useState('idle');
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState('copied');
    } catch {
      setState('failed');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 3000);
  };

  return (
    <>
      <button type="button" onClick={copy} className={className}>
        Copy email address
      </button>
      <span role="status" className="text-sm">
        {state === 'copied' && 'Copied to clipboard.'}
        {state === 'failed' && 'Could not copy. Select the address and copy it manually.'}
      </span>
    </>
  );
}
