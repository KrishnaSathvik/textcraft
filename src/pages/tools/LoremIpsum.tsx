import { useMemo, useState } from 'react';
import { CopyButton, DownloadButton } from '@/components/tool/actions';
import { ToolPage } from '@/components/tool/ToolPage';
import { Check, Choice, Options, Stats, TextPane, Workspace } from '@/components/tool/Workspace';
import { getTool } from '@/config/tools';
import { toolHead } from '@/lib/head';
import {
  applyLoremStart,
  genParagraphs,
  genSentences,
  genWords,
  loremTypes,
  seededRandom,
  type LoremOptions,
  type LoremType,
} from '@/lib/text/lorem';

const tool = getTool('lorem-ipsum');
const head = toolHead(tool);

type Format = LoremOptions['format'];
const FORMATS: { value: Format; label: string }[] = [
  { value: 'paragraphs', label: 'Paragraphs' },
  { value: 'sentences', label: 'Sentences' },
  { value: 'words', label: 'Words' },
];
const LIMITS: Record<Format, { start: number; max: number }> = {
  paragraphs: { start: 3, max: 20 },
  sentences: { start: 5, max: 50 },
  words: { start: 50, max: 500 },
};
const GENERATORS = { paragraphs: genParagraphs, sentences: genSentences, words: genWords };

const randomSeed = () => Math.floor(Math.random() * 2 ** 32);

export default function LoremIpsumPage() {
  const [type, setType] = useState<LoremType>('classic');
  const [format, setFormat] = useState<Format>('paragraphs');
  const [count, setCount] = useState(LIMITS.paragraphs.start);
  const [startWithLorem, setStartWithLorem] = useState(true);
  const [asHtml, setAsHtml] = useState(false);
  // A fixed first seed: the text in the built page and in the browser must be the same.
  const [seed, setSeed] = useState(1);

  const html = asHtml && format !== 'words';
  const text = useMemo(() => {
    const generated = GENERATORS[format](count, type, seededRandom(seed));
    const started = startWithLorem && type === 'classic' ? applyLoremStart(generated, format) : generated;
    return html
      ? started
          .split('\n\n')
          .map((paragraph) => `<p>${paragraph}</p>`)
          .join('\n\n')
      : started;
  }, [type, format, count, startWithLorem, html, seed]);

  const changeFormat = (next: Format) => {
    setFormat(next);
    setCount(LIMITS[next].start);
  };

  return (
    <ToolPage tool={tool} head={head}>
      <Workspace>
        <Options>
          <Choice<LoremType> legend="Words from" value={type} options={loremTypes} onChange={setType} />
          <Choice<Format> legend="Generate" value={format} options={FORMATS} onChange={changeFormat} />
          <label className="w-full text-sm sm:w-56">
            <span className="mb-2 flex justify-between text-muted">
              How many
              <output className="font-mono font-medium tabular-nums text-foreground">{count}</output>
            </span>
            <input
              type="range"
              min={1}
              max={LIMITS[format].max}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="block h-9 w-full"
            />
          </label>
          <div className="flex w-full flex-wrap items-center gap-x-8 gap-y-2">
            <Check
              label="Start with “Lorem ipsum”"
              checked={startWithLorem && type === 'classic'}
              disabled={type !== 'classic'}
              onChange={setStartWithLorem}
            />
            <Check label="Wrap in HTML <p> tags" checked={html} disabled={format === 'words'} onChange={setAsHtml} />
            <button type="button" className="btn btn-primary sm:ml-auto" onClick={() => setSeed(randomSeed())}>
              Generate
            </button>
          </div>
        </Options>
        <TextPane
          label="Placeholder text"
          value={text}
          actions={
            <>
              <CopyButton text={text} />
              <DownloadButton
                text={text}
                filename={html ? 'lorem-ipsum.html' : 'lorem-ipsum.txt'}
                type={html ? 'text/html' : 'text/plain'}
              />
            </>
          }
        />
        <Stats
          items={[
            { label: 'Words', value: text.replace(/<\/?p>/g, '').split(/\s+/).filter(Boolean).length },
            { label: 'Characters', value: text.length },
          ]}
        />
      </Workspace>
    </ToolPage>
  );
}
