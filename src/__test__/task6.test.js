import { describe, test, expect } from 'vitest'
import { ageClassification } from '../main'

describe('ageClassification function tests', () => {
  test('returns correct age classification', () => {
    expect(ageClassification(-1)).toBeNull()
    expect(ageClassification(0)).toBe('Детство')
    expect(ageClassification(24)).toBe('Детство')
    expect(ageClassification(24.1)).toBe('Молодость')
    expect(ageClassification(25)).toBe('Молодость')
    expect(ageClassification(44)).toBe('Молодость')
    expect(ageClassification(44.1)).toBe('Зрелость')
    expect(ageClassification(45)).toBe('Зрелость')
    expect(ageClassification(65)).toBe('Зрелость')
    expect(ageClassification(65.1)).toBe('Старость')
    expect(ageClassification(66)).toBe('Старость')
    expect(ageClassification(75)).toBe('Старость')
    expect(ageClassification(75.1)).toBe('Долголетие')
    expect(ageClassification(76)).toBe('Долголетие')
    expect(ageClassification(90)).toBe('Долголетие')
    expect(ageClassification(90.1)).toBe('Рекорд')
    expect(ageClassification(91)).toBe('Рекорд')
    expect(ageClassification(122)).toBe('Рекорд')
    expect(ageClassification(122.1)).toBeNull()
    expect(ageClassification(123)).toBeNull()
  })

  test('does not use if or switch statements', () => {
    const functionAsString = ageClassification.toString()
    expect(functionAsString).not.toMatch(/\bif\b/)
    expect(functionAsString).not.toMatch(/\bswitch\b/)
  })
})
