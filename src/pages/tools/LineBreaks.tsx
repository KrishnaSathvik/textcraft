import { useMemo, useState } from 'react';
import { CopyButton, DownloadButton, InputActions } from '@/components/tool/actions';
import { ToolPage } from '@/components/tool/ToolPage';
import { Check, Options, Panes, Stats, TextPane, Workspace } from '@/components/tool/Workspace';
import { getTool } from '@/config/tools';
import { toolHead } from '@/lib/head';
import { cleanupText, type CleanupOptions } from '@/lib/text/cleanup';

const tool = getTool('line-breaks');
const head = toolHead(tool);
const EXAMPLE =
  'The quarterly report shows\nsteady growth across all\nregions.\n\n\nRevenue  increased four\npercent year over year.';

const OPTIONS: { key: keyof CleanupOptions; label: string }[] = [
  { key: 'joinLines', label: 'Join lines' },
  { key: 'keepParagraphs', label: 'Keep paragraph breaks' },
  { key: 'removeExtraBlankLines', label: 'Remove extra blank lines' },
  { key: 'removeAllBlankLines', label: 'Remove all blank lines' },
  { key: 'removeExtraSpaces', label: 'Collapse repeated spaces' },
  { key: 'trimTrailingSpaces', label: 'Trim trailing spaces' },
  { key: 'smartToAsciiQuotes', label: 'Convert smart quotes' },
  { key: 'normalizeLineBreaks', label: 'Normalize line breaks' },
];

// Fixes text pasted from a PDF straight away.
const DEFAULTS: CleanupOptions = {
  joinLines: true,
  keepParagraphs: true,
  removeExtraBlankLines: true,
  removeAllBlankLines: false,
  removeExtraSpaces: true,
  trimTrailingSpaces: true,
  smartToAsciiQuotes: false,
  normalizeLineBreaks: true,
};

const countLines = (text: string) => (text ? text.split('\n').length : 0);

export default function LineBreaksPage() {
  const [text, setText] = useState('');
  const [options, setOptions] = useState(DEFAULTS);
  const cleaned = useMemo(() => cleanupText(text, options), [text, options]);

  return (
    <ToolPage tool={tool} head={head}>
      <Workspace>
        <Options>
          <fieldset className="w-full">
            <legend className="mb-1 text-sm text-muted">Clean up</legend>
            <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
              {OPTIONS.map(({ key, label }) => (
                <Check
                  key={key}
                  label={label}
                  checked={options[key]}
                  disabled={key === 'keepParagraphs' && !options.joinLines}
                  onChange={(checked) => setOptions((current) => ({ ...current, [key]: checked }))}
                />
              ))}
            </div>
          </fieldset>
        </Options>
        <Panes>
          <TextPane
            label="Your text"
            value={text}
            onChange={setText}
            placeholder="Paste text with broken lines"
            actions={<InputActions hasText={!!text} onExample={() => setText(EXAMPLE)} onClear={() => setText('')} />}
          />
          <TextPane
            label="Cleaned"
            value={cleaned}
            actions={
              <>
                <CopyButton text={cleaned} />
                <DownloadButton text={cleaned} filename="cleaned-text.txt" />
              </>
            }
          />
        </Panes>
        <Stats
          items={[
            { label: 'Lines', value: `${countLines(text)} → ${countLines(cleaned)}` },
            { label: 'Characters', value: `${text.length} → ${cleaned.length}` },
          ]}
        />
      </Workspace>
    </ToolPage>
  );
}
