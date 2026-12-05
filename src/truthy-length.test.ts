import { RuleTester } from 'oxlint/plugins-dev'
import { describe, test } from 'vitest'

import truthyLength from './truthy-length.ts'

RuleTester.describe = describe
RuleTester.it = test

describe('truthy-length', () => {
  new RuleTester().run('truthy-length', truthyLength, {
    valid: [
      'if (list.length) run()',
      'if (!list.length) run()',
      'if (list.length > 1) run()',
      'if (list.length === 2) run()',
      // a number would change the value outside a condition
      'const hasItems = list.length > 0',
      'const items = list.length > 0 && list[0]',
      'const count = list.length ?? 0',
      'if (list?.length > 0) run()',
      'if (list[length] > 0) run()',
    ],
    invalid: [
      {
        code: 'if (list.length > 0) run()',
        output: 'if (list.length) run()',
        errors: [{ messageId: 'notEmpty' }],
      },
      {
        code: 'if (list.length !== 0) run()',
        output: 'if (list.length) run()',
        errors: [{ messageId: 'notEmpty' }],
      },
      {
        code: 'while (list.length != 0) list.pop()',
        output: 'while (list.length) list.pop()',
        errors: [{ messageId: 'notEmpty' }],
      },
      {
        code: 'const text = list.length >= 1 ? "some" : "none"',
        output: 'const text = list.length ? "some" : "none"',
        errors: [{ messageId: 'notEmpty' }],
      },
      {
        code: 'if (0 < list.length) run()',
        output: 'if (list.length) run()',
        errors: [{ messageId: 'notEmpty' }],
      },
      {
        code: 'if (ready && list.length > 0) run()',
        output: 'if (ready && list.length) run()',
        errors: [{ messageId: 'notEmpty' }],
      },
      {
        code: 'const hasItems = Boolean(list.length > 0)',
        output: 'const hasItems = Boolean(list.length)',
        errors: [{ messageId: 'notEmpty' }],
      },
      {
        code: 'const isEmpty = list.length === 0',
        output: 'const isEmpty = !list.length',
        errors: [{ messageId: 'empty' }],
      },
      {
        code: 'const isEmpty = list.length == 0',
        output: 'const isEmpty = !list.length',
        errors: [{ messageId: 'empty' }],
      },
      {
        code: 'const isEmpty = list.length < 1',
        output: 'const isEmpty = !list.length',
        errors: [{ messageId: 'empty' }],
      },
      {
        code: 'const isEmpty = 0 === user.items.length',
        output: 'const isEmpty = !user.items.length',
        errors: [{ messageId: 'empty' }],
      },
    ],
  })
})
