import { useMemo, useState } from 'react';
import { CopyButton, DownloadButton, InputActions } from '@/components/tool/actions';
import { ToolPage } from '@/components/tool/ToolPage';
import { Choice, Options, Panes, TextPane, Workspace } from '@/components/tool/Workspace';
import { getTool } from '@/config/tools';
import { toolHead } from '@/lib/head';
import { caseOptions, transformCase, type CaseType } from '@/lib/text/case';

const tool = getTool('case-converter');
const head = toolHead(tool);
const EXAMPLE = 'user profile id\ncreated_at\nparseHTTPResponse\nOrder Line Items';

export default function CaseConverterPage() {
  const [text, setText] = useState('');
  const [caseType, setCaseType] = useState<CaseType>('camel');
  const converted = useMemo(() => transformCase(text, caseType), [text, caseType]);

  return (
    <ToolPage tool={tool} head={head}>
      <Workspace>
        <Options>
          <Choice<CaseType> legend="Convert to" value={caseType} options={caseOptions} onChange={setCaseType} mono />
        </Options>
        <Panes>
          <TextPane
            label="Your text"
            value={text}
            onChange={setText}
            placeholder="Paste text or names, one per line"
            actions={<InputActions hasText={!!text} onExample={() => setText(EXAMPLE)} onClear={() => setText('')} />}
          />
          <TextPane
            label="Converted"
            value={converted}
            actions={
              <>
                <CopyButton text={converted} />
                <DownloadButton text={converted} filename="converted-text.txt" />
              </>
            }
          />
        </Panes>
      </Workspace>
    </ToolPage>
  );
}
