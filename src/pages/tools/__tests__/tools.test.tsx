import { describe, it, expect, vi, beforeEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import { fireEvent, render, screen } from '../../../test/utils'
import CaseConverterPage from '../CaseConverter'
import DiffCheckerPage from '../DiffChecker'
import LineBreaksPage from '../LineBreaks'
import LoremIpsumPage from '../LoremIpsum'
import TextSorterPage from '../TextSorter'
import WordCounterPage from '../WordCounter'

const fill = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } })
const box = (label: string) => screen.getByLabelText(label) as HTMLTextAreaElement

describe('Word Counter', () => {
  it('counts while typing and clears', async () => {
    const user = userEvent.setup()
    render(<WordCounterPage />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Word Counter')

    await user.type(box('Your text'), 'Hello big world')
    expect(screen.getAllByText('Words')[0].nextSibling).toHaveTextContent('3')

    await user.click(screen.getByRole('button', { name: 'Clear' }))
    expect(box('Your text')).toHaveValue('')
    expect(screen.getAllByText('Words')[0].nextSibling).toHaveTextContent('0')
  })
})

describe('Text Sorter', () => {
  it('sorts and removes duplicates', async () => {
    const user = userEvent.setup()
    render(<TextSorterPage />)
    fill('Your list', 'pear\napple\n\npear')
    expect(box('Sorted')).toHaveValue('apple\npear\npear')
    await user.click(screen.getByLabelText('Also remove duplicate lines'))
    expect(box('Sorted')).toHaveValue('apple\npear')
    await user.click(screen.getByLabelText('Alphabetical (Z-A)'))
    expect(box('Sorted')).toHaveValue('pear\napple')
  })
})

describe('Case Converter', () => {
  it('starts with camelCase and switches', async () => {
    const user = userEvent.setup()
    render(<CaseConverterPage />)
    fill('Your text', 'user profile id')
    expect(box('Converted')).toHaveValue('userProfileId')
    await user.click(screen.getByLabelText('CONSTANT_CASE'))
    expect(box('Converted')).toHaveValue('USER_PROFILE_ID')
  })
})

describe('Line Breaks Remover', () => {
  it('joins lines, keeps paragraphs, and can drop them', async () => {
    const user = userEvent.setup()
    render(<LineBreaksPage />)
    fill('Your text', 'one\ntwo\n\n\nthree  four')
    expect(box('Cleaned')).toHaveValue('one two\n\nthree four')
    await user.click(screen.getByLabelText('Keep paragraph breaks'))
    expect(box('Cleaned')).toHaveValue('one two three four')
  })
})

describe('Text Diff Checker', () => {
  it('waits for both sides, then shows changed words', async () => {
    const user = userEvent.setup()
    const { container } = render(<DiffCheckerPage />)
    fill('Original', 'within 30 days')
    expect(screen.getByText(/Paste text on both sides/)).toBeInTheDocument()
    fill('New version', 'within 45 days')
    await user.click(screen.getByLabelText('Word diff'))
    expect(container.querySelector('del')).toHaveTextContent('30')
    expect(container.querySelector('ins')).toHaveTextContent('45')
    expect(screen.getByText('67%')).toBeInTheDocument()
  })

  it('says so when both texts are the same', () => {
    render(<DiffCheckerPage />)
    fill('Original', 'same')
    fill('New version', 'same')
    expect(screen.getByText('The two texts are identical.')).toBeInTheDocument()
  })
})

describe('Lorem Ipsum Generator', () => {
  it('starts with the same text every time, so the built page matches the browser', () => {
    const first = render(<LoremIpsumPage />)
    const text = box('Placeholder text').value
    first.unmount()
    render(<LoremIpsumPage />)
    expect(box('Placeholder text').value).toBe(text)
    expect(text.startsWith('Lorem ipsum')).toBe(true)
    expect(text.split('\n\n')).toHaveLength(3)
  })

  it('makes new text and exact word counts', async () => {
    const user = userEvent.setup()
    render(<LoremIpsumPage />)
    const before = box('Placeholder text').value
    await user.click(screen.getByRole('button', { name: 'Generate' }))
    expect(box('Placeholder text').value).not.toBe(before)
    await user.click(screen.getByLabelText('Words'))
    expect(box('Placeholder text').value.split(' ')).toHaveLength(50)
  })
})

describe('Copy and download', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('copies the result', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    render(<TextSorterPage />)
    fill('Your list', 'b\na')
    await user.click(screen.getByRole('button', { name: 'Copy' }))
    expect(writeText).toHaveBeenCalledWith('a\nb')
    expect(await screen.findByText('Copied')).toBeInTheDocument()
  })

  it('downloads the result', async () => {
    const user = userEvent.setup()
    const createObjectURL = vi.fn().mockReturnValue('blob:test')
    Object.defineProperty(URL, 'createObjectURL', { value: createObjectURL, configurable: true })
    Object.defineProperty(URL, 'revokeObjectURL', { value: vi.fn(), configurable: true })
    render(<TextSorterPage />)
    fill('Your list', 'b\na')
    await user.click(screen.getByRole('button', { name: 'Download' }))
    expect(createObjectURL).toHaveBeenCalledOnce()
  })
})
