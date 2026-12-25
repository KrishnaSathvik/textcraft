import { useMemo, useState } from 'react';
import { CopyButton, DownloadButton, InputActions } from '@/components/tool/actions';
import { ToolPage } from '@/components/tool/ToolPage';
import { Stats, TextPane, Workspace } from '@/components/tool/Workspace';
import { getTool } from '@/config/tools';
import { toolHead } from '@/lib/head';
import { countStats, formatDuration } from '@/lib/text/counters';

const tool = getTool('word-counter');
const head = toolHead(tool);
const EXAMPLE =
  'Paste a draft here to see how long it is. The counts change while you type, so you can cut a paragraph and watch the reading time drop.\n\nNothing you paste leaves this page.';

const average = (total: number, parts: number) => (parts ? Math.round(total / parts) : 0);

export default function WordCounterPage() {
  const [text, setText] = useState('');
  const stats = useMemo(() => countStats(text), [text]);

  const main = [
    { label: 'Words', value: stats.words.toLocaleString('en-US') },
    { label: 'Characters', value: stats.chars.toLocaleString('en-US') },
    { label: 'Reading time', value: formatDuration(stats.readingTimeSec) },
    { label: 'Speaking time', value: formatDuration(stats.speakingTimeSec) },
  ];

  return (
    <ToolPage tool={tool} head={head}>
      <Workspace>
        <dl className="grid grid-cols-2 bg-raised sm:grid-cols-4 sm:divide-x">
          {main.map((item) => (
            <div key={item.label} className="flex flex-col-reverse px-4 py-3">
              <dt className="text-sm text-muted">{item.label}</dt>
              <dd className="text-2xl font-semibold tabular-nums tracking-tight sm:text-3xl">{item.value}</dd>
            </div>
          ))}
        </dl>
        <TextPane
          label="Your text"
          value={text}
          onChange={setText}
          placeholder="Paste or type your text"
          actions={
            <>
              <InputActions hasText={!!text} onExample={() => setText(EXAMPLE)} onClear={() => setText('')} />
              <CopyButton text={text} />
              <span className="hidden sm:block">
                <DownloadButton text={text} filename="text.txt" />
              </span>
            </>
          }
        />
        <Stats
          items={[
            { label: 'No spaces', value: stats.charsNoSpaces.toLocaleString('en-US') },
            { label: 'Sentences', value: stats.sentences },
            { label: 'Paragraphs', value: stats.paragraphs },
            { label: 'Lines', value: stats.lines },
            { label: 'Words per sentence', value: average(stats.words, stats.sentences) },
            { label: 'Words per paragraph', value: average(stats.words, stats.paragraphs) },
          ]}
        />
      </Workspace>
    </ToolPage>
  );
}
