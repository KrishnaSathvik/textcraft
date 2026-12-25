import { useDeferredValue, useMemo, useState } from 'react';
import { CopyButton, DownloadButton, InputActions } from '@/components/tool/actions';
import { ToolPage } from '@/components/tool/ToolPage';
import { Choice, Options, Panes, Stats, TextPane, Workspace } from '@/components/tool/Workspace';
import { getTool } from '@/config/tools';
import { toolHead } from '@/lib/head';
import {
  computeSimilarity,
  diffLines,
  diffWords,
  formatDiffAsText,
  formatWordDiffAsText,
  generateUnifiedDiff,
  type DiffResult,
} from '@/lib/text/diff';

const tool = getTool('diff-checker');
const head = toolHead(tool);
const EXAMPLE = {
  original: 'Our shipping policy covers domestic orders only.\nReturns are accepted within 30 days.\nContact support for help.',
  changed:
    'Our shipping policy covers domestic and international orders.\nReturns are accepted within 45 days with receipt.\nContact support for help.',
};

type View = 'lines' | 'words' | 'unified';
const VIEWS: { value: View; label: string }[] = [
  { value: 'lines', label: 'Line diff' },
  { value: 'words', label: 'Word diff' },
  { value: 'unified', label: 'Unified diff' },
];

const LineView = ({ diff }: { diff: DiffResult }) => (
  <div className="min-w-fit">
    {diff.chunks.map((chunk, i) => (
      <div
        key={i}
        className={`flex whitespace-pre-wrap [overflow-wrap:anywhere] ${
          chunk.type === 'insert'
            ? 'bg-added text-added-foreground'
            : chunk.type === 'delete'
              ? 'bg-removed text-removed-foreground'
              : 'text-muted'
        }`}
      >
        <span className="w-12 shrink-0 select-none pr-3 text-right tabular-nums" aria-hidden="true">
          {chunk.lineNumber}
        </span>
        <span className="w-5 shrink-0 select-none">
          {chunk.type === 'insert' ? '+' : chunk.type === 'delete' ? '-' : ''}
          {chunk.type !== 'equal' && <span className="sr-only">{chunk.type === 'insert' ? ' added' : ' removed'}</span>}
        </span>
        <span className="min-w-0 flex-1 pr-4">{chunk.content || ' '}</span>
      </div>
    ))}
  </div>
);

const WordView = ({ diff }: { diff: DiffResult }) => (
  <p className="whitespace-pre-wrap px-4 leading-loose [overflow-wrap:anywhere]">
    {diff.chunks.map((chunk, i) => {
      if (chunk.type === 'equal') return <span key={i}>{chunk.content}</span>;
      const words = chunk.content.trimEnd();
      const gap = chunk.content.slice(words.length);
      return (
        <span key={i}>
          {chunk.type === 'insert' ? (
            <ins className="rounded bg-added px-1 py-0.5 text-added-foreground underline-offset-4">{words}</ins>
          ) : (
            <del className="rounded bg-removed px-1 py-0.5 text-removed-foreground">{words}</del>
          )}
          {gap || ' '}
        </span>
      );
    })}
  </p>
);

export default function DiffCheckerPage() {
  const [original, setOriginal] = useState('');
  const [changed, setChanged] = useState('');
  const [view, setView] = useState<View>('lines');

  // Long texts take a moment to compare, so typing goes first.
  const a = useDeferredValue(original);
  const b = useDeferredValue(changed);
  const ready = a !== '' && b !== '';

  const diff = useMemo(() => (view === 'words' ? diffWords(a, b) : diffLines(a, b)), [a, b, view]);
  const similarity = useMemo(() => computeSimilarity(a, b), [a, b]);
  const output = useMemo(() => {
    if (view === 'unified') return generateUnifiedDiff(a, b);
    return view === 'words' ? formatWordDiffAsText(diff) : formatDiffAsText(diff);
  }, [a, b, diff, view]);
  const same = ready && a === b;

  return (
    <ToolPage tool={tool} head={head}>
      <Workspace>
        <Options>
          <Choice<View> legend="Show as" value={view} options={VIEWS} onChange={setView} />
          <button
            type="button"
            className="btn border border-control bg-background hover:bg-selected"
            disabled={!original && !changed}
            onClick={() => {
              setOriginal(changed);
              setChanged(original);
            }}
          >
            Swap sides
          </button>
        </Options>
        <Panes>
          <TextPane
            label="Original"
            value={original}
            onChange={setOriginal}
            placeholder="Paste the old version"
            className="sm:!min-h-56"
            actions={
              <InputActions
                hasText={!!original || !!changed}
                onExample={() => {
                  setOriginal(EXAMPLE.original);
                  setChanged(EXAMPLE.changed);
                }}
                onClear={() => {
                  setOriginal('');
                  setChanged('');
                }}
              />
            }
          />
          <TextPane
            label="New version"
            value={changed}
            onChange={setChanged}
            placeholder="Paste the new version"
            className="sm:!min-h-56"
          />
        </Panes>
        <Stats
          items={[
            { label: 'Added', value: ready ? diff.additions : 0 },
            { label: 'Removed', value: ready ? diff.deletions : 0 },
            { label: 'Similarity', value: ready ? `${similarity}%` : '-' },
          ]}
        />
        <section aria-label="Differences" className="bg-raised">
          <div className="flex min-h-12 items-center justify-between gap-2 border-b py-1 pl-4 pr-1.5">
            <h2 className="text-sm font-medium tracking-normal">Differences</h2>
            <div className="flex items-center">
              <CopyButton text={ready ? output : ''} />
              <DownloadButton text={ready ? output : ''} filename={view === 'unified' ? 'changes.patch' : 'changes.txt'} />
            </div>
          </div>
          {diff.approximate && ready && (
            <p className="border-b px-4 py-3 text-sm text-muted">
              These texts differ too much to match up piece by piece, so the changed part is shown as one block.
            </p>
          )}
          <div className="max-h-[32rem] min-h-28 overflow-auto py-4 font-mono text-sm leading-relaxed">
            {!ready ? (
              <p className="px-4 font-sans text-muted">Paste text on both sides to see what changed.</p>
            ) : same ? (
              <p className="px-4 font-sans">The two texts are identical.</p>
            ) : view === 'unified' ? (
              <pre className="px-4 font-mono">{output}</pre>
            ) : view === 'words' ? (
              <WordView diff={diff} />
            ) : (
              <LineView diff={diff} />
            )}
          </div>
        </section>
      </Workspace>
    </ToolPage>
  );
}
