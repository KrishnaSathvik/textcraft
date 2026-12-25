import { describe, it, expect } from 'vitest'
import { 
  toCamelCase, 
  toSnakeCase, 
  toKebabCase, 
  toUpper, 
  toTitleCase, 
  toSentenceCase,
  capitalizeWords,
  transformCase
} from '../case'
import { sampleTexts } from '../../../test/testData'

describe('Case Conversion', () => {
  const testString = 'hello world test'

  describe('toCamelCase', () => {
    it('converts to camelCase correctly', () => {
      expect(toCamelCase(testString)).toBe('helloWorldTest')
      expect(toCamelCase('hello')).toBe('hello')
      expect(toCamelCase('HELLO WORLD')).toBe('helloWorld')
    })

    it('handles empty string', () => {
      expect(toCamelCase('')).toBe('')
    })

    it('handles single word', () => {
      expect(toCamelCase('hello')).toBe('hello')
    })

    it('handles special characters', () => {
      expect(toCamelCase('hello-world_test')).toBe('helloWorldTest')
    })
  })

  describe('capitalizeWords', () => {
    it('converts to Capitalize Words correctly', () => {
      expect(capitalizeWords(testString)).toBe('Hello World Test')
      expect(capitalizeWords('hello')).toBe('Hello')
      expect(capitalizeWords('HELLO WORLD')).toBe('HELLO WORLD')
    })

    it('handles empty string', () => {
      expect(capitalizeWords('')).toBe('')
    })
  })

  describe('toSnakeCase', () => {
    it('converts to snake_case correctly', () => {
      expect(toSnakeCase(testString)).toBe('hello_world_test')
      expect(toSnakeCase('hello')).toBe('hello')
      expect(toSnakeCase('HELLO WORLD')).toBe('hello_world')
    })

    it('handles empty string', () => {
      expect(toSnakeCase('')).toBe('')
    })

    it('handles special characters', () => {
      expect(toSnakeCase('hello-world_test')).toBe('hello_world_test')
    })
  })

  describe('toKebabCase', () => {
    it('converts to kebab-case correctly', () => {
      expect(toKebabCase(testString)).toBe('hello-world-test')
      expect(toKebabCase('hello')).toBe('hello')
      expect(toKebabCase('HELLO WORLD')).toBe('hello-world')
    })

    it('handles empty string', () => {
      expect(toKebabCase('')).toBe('')
    })

    it('handles special characters', () => {
      expect(toKebabCase('hello_world-test')).toBe('hello-world-test')
    })
  })

  describe('toUpper', () => {
    it('converts to UPPERCASE correctly', () => {
      expect(toUpper(testString)).toBe('HELLO WORLD TEST')
      expect(toUpper('hello')).toBe('HELLO')
      expect(toUpper('hello world')).toBe('HELLO WORLD')
    })

    it('handles empty string', () => {
      expect(toUpper('')).toBe('')
    })
  })

  describe('toTitleCase', () => {
    it('converts to Title Case correctly', () => {
      expect(toTitleCase(testString)).toBe('Hello World Test')
      expect(toTitleCase('hello')).toBe('Hello')
      expect(toTitleCase('HELLO WORLD')).toBe('Hello World')
    })

    it('handles empty string', () => {
      expect(toTitleCase('')).toBe('')
    })

    it('handles special characters', () => {
      expect(toTitleCase('hello-world_test')).toBe('Hello-World_Test')
    })
  })

  describe('toSentenceCase', () => {
    it('converts to sentence case correctly', () => {
      expect(toSentenceCase(testString)).toBe('Hello world test')
      expect(toSentenceCase('hello')).toBe('Hello')
      expect(toSentenceCase('HELLO WORLD')).toBe('Hello world')
    })

    it('handles empty string', () => {
      expect(toSentenceCase('')).toBe('')
    })

    it('handles special characters', () => {
      expect(toSentenceCase('hello-world_test')).toBe('Hello-world_test')
    })
  })

  describe('Edge cases', () => {
    it('handles numbers in text', () => {
      expect(toCamelCase('hello 123 world')).toBe('hello123World')
      expect(toSnakeCase('hello 123 world')).toBe('hello_123_world')
    })

    it('handles multiple spaces', () => {
      expect(toCamelCase('hello    world')).toBe('helloWorld')
      expect(toSnakeCase('hello    world')).toBe('hello_world')
    })

    it('handles leading/trailing spaces', () => {
      expect(toCamelCase('  hello world  ')).toBe('helloWorld')
      expect(toSnakeCase('  hello world  ')).toBe('hello_world')
    })

    it('handles unicode characters', () => {
      expect(toCamelCase('hello 世界 world')).toBe('hello世界World')
      expect(toSnakeCase('hello 世界 world')).toBe('hello_世界_world')
    })
  })
})

describe('identifier cases strip prose punctuation', () => {
  const prose = "The lazy dog. A Tale of Two Cities! Don't stop believing in NASA's API"
  it('camelCase', () => {
    expect(toCamelCase(prose)).toBe('theLazyDogATaleOfTwoCitiesDontStopBelievingInNasasApi')
  })
  it('snake_case and kebab-case', () => {
    expect(toSnakeCase('Hello, world! Foo.')).toBe('hello_world_foo')
    expect(toKebabCase('Hello, world! Foo.')).toBe('hello-world-foo')
  })
  it('splits identifier-style input', () => {
    expect(toSnakeCase('hello_world-foo barBaz XMLHttpRequest')).toBe('hello_world_foo_bar_baz_xml_http_request')
    expect(toCamelCase('hello_world-foo barBaz')).toBe('helloWorldFooBarBaz')
  })
})

describe('capitalizeWords apostrophes', () => {
  it("does not capitalize after an apostrophe", () => {
    expect(capitalizeWords("baz's don't")).toBe("Baz's Don't")
    expect(capitalizeWords('éclair über')).toBe('Éclair Über')
  })
})

describe('developer cases', () => {
  it('converts to PascalCase and CONSTANT_CASE', () => {
    expect(transformCase('user profile id', 'pascal')).toBe('UserProfileId')
    expect(transformCase('userProfileId', 'constant')).toBe('USER_PROFILE_ID')
    expect(transformCase('parseHTTPResponse', 'snake')).toBe('parse_http_response')
  })

  it('converts each line on its own', () => {
    expect(transformCase('user_id\ncreated_at', 'pascal')).toBe('UserId\nCreatedAt')
  })

  it('keeps accents and vowel signs that are separate characters', () => {
    expect(transformCase('nai\u0308veUser', 'snake')).toBe('naïve_user'.normalize('NFC'))
    expect(transformCase('नमस्तेUser', 'snake')).toBe('नमस्ते_user')
  })
})

describe('sentence case', () => {
  it('starts every line and sentence with a capital', () => {
    expect(transformCase('TEAM AGENDA\nNEXT STEPS', 'sentence')).toBe('Team agenda\nNext steps')
    expect(transformCase('ONE. TWO? éCLAIR', 'sentence')).toBe('One. Two? Éclair')
  })
})
