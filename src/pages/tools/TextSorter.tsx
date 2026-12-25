import { useMemo, useState } from 'react';
import { CopyButton, DownloadButton, InputActions } from '@/components/tool/actions';
import { ToolPage } from '@/components/tool/ToolPage';
import { Check, Choice, Options, Panes, Stats, TextPane, Workspace } from '@/components/tool/Workspace';
import { getTool } from '@/config/tools';
import { toolHead } from '@/lib/head';
import { sortOptions, sortText, type SortOption } from '@/lib/text/sorter';

const tool = getTool('text-sorter');
const head = toolHead(tool);
const EXAMPLE = 'Zoe Martinez\nAaron Kim\nMia Patel\nBrian Okafor\nAaron Kim\nLena Singh';

export default function TextSorterPage() {
  const [text, setText] = useState('');
  const [option, setOption] = useState<SortOption>('alphabetical-asc');
  const [removeDuplicates, setRemoveDuplicates] = useState(false);
  const result = useMemo(() => sortText(text, option, { removeDuplicates }), [text, option, removeDuplicates]);

  return (
    <ToolPage tool={tool} head={head}>
      <Workspace>
        <Options>
          <Choice<SortOption> legend="Sort by" value={option} options={sortOptions} onChange={setOption} />
          <Check
            label="Also remove duplicate lines"
            checked={removeDuplicates || option === 'remove-duplicates'}
            disabled={option === 'remove-duplicates'}
            onChange={setRemoveDuplicates}
          />
        </Options>
        <Panes>
          <TextPane
            label="Your list"
            value={text}
            onChange={setText}
            placeholder="Paste a list, one item per line"
            actions={<InputActions hasText={!!text} onExample={() => setText(EXAMPLE)} onClear={() => setText('')} />}
          />
          <TextPane
            label="Sorted"
            value={result.sortedText}
            actions={
              <>
                <CopyButton text={result.sortedText} />
                <DownloadButton text={result.sortedText} filename="sorted-text.txt" />
              </>
            }
          />
        </Panes>
        <Stats
          items={[
            { label: 'Lines in', value: result.originalLineCount },
            { label: 'Lines out', value: result.processedLineCount },
            { label: 'Duplicates removed', value: result.duplicatesRemoved },
            { label: 'Blank lines removed', value: result.blankLinesRemoved },
          ]}
        />
      </Workspace>
    </ToolPage>
  );
}
