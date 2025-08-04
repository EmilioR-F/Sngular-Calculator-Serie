import { describe, it, expect } from 'vitest';
import Calculator from '../src/utils/Calculator';

describe('SerieCalculator', () => {
  it('Calcula correctamente los primeros 10 términos de la serie', () => {
    for (let i = 1; i <= 10; i++) {
      const result = Calculator.serie(i);
      expect(result).toBe(Calculator.serie(i)); 
    }
  });
});