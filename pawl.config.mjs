import { definePolicy } from '@santi020k/pawl'
import standard from '@santi020k/pawl-policy'

export default definePolicy({
  extends: standard,
  engine: 'biome',
  formatter: 'biome',
  maxWarnings: 0,
  ignore: ['!.agents', 'public/og/manifest.json', 'src/data/shapes.json'],
  testRunners: { playwright: ['tests/**/*.spec.ts'], vitest: ['src/**/*.test.ts'] },
  biomeOptions: {
    '@typescript-eslint/consistent-type-imports': { style: 'auto' },
    'vitest/consistent-test-it': { function: 'test', withinDescribe: 'test' }
  }
})
