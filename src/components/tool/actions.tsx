import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';

export const CopyButton = ({ text }: { text: string }) => {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('failed');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 2000);
  };

  const label = { idle: 'Copy', copied: 'Copied', failed: 'Copy failed' }[state];
  const Icon = state === 'copied' ? Check : state === 'failed' ? X : Copy;
  return (
    <button type="button" className="btn btn-quiet" onClick={copy} disabled={!text}>
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span aria-live="polite">{label}</span>
    </button>
  );
};

interface DownloadButtonProps {
  text: string;
  filename: string;
  type?: string;
}

export const DownloadButton = ({ text, filename, type = 'text/plain' }: DownloadButtonProps) => {
  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    // Safari needs the address to stay valid until the download has started.
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <button type="button" className="btn btn-quiet" onClick={download} disabled={!text}>
      <Download className="h-4 w-4" aria-hidden="true" />
      Download
    </button>
  );
};

interface InputActionsProps {
  hasText: boolean;
  onExample: () => void;
  onClear: () => void;
}

/** Fill the box with a sample, or empty it. */
export const InputActions = ({ hasText, onExample, onClear }: InputActionsProps) => (
  <>
    <button type="button" className="btn btn-quiet" onClick={onExample}>
      Example
    </button>
    <button type="button" className="btn btn-quiet" onClick={onClear} disabled={!hasText}>
      Clear
    </button>
  </>
);
