export const sourceCode = `#include <stdio.h>
int main()
{
    int i = 1;
    do
    {
        printf("Value: %d\\n", i);
        i++;
    } while(i <= 5);
    printf("Done");
    return 0;
}
`

const keywords = new Set(['int', 'return', 'do', 'while'])

export function tokenize(code) {
  const tokens = []
  let tokenId = 0
  const lines = code.split('\n')

  lines.forEach((line, index) => {
    const trimmed = line.trim()
    if (trimmed.startsWith('#include')) {
      tokens.push({
        id: `${index}-include`,
        type: 'keyword',
        value: '#include <stdio.h>',
        line: index + 1,
      })
      return
    }

    const regex = /"[^"]*"|<=|>=|==|!=|\+\+|--|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[<>{}();,=+\-*/]/g
    const matches = [...line.matchAll(regex)]
    matches.forEach((match) => {
      const raw = match[0]
      let type = 'identifier'

      if (/^"[^"]*"$/.test(raw) || /^\d+$/.test(raw)) {
        type = 'literal'
      } else if (keywords.has(raw)) {
        type = 'keyword'
      } else if (/^(<=|>=|==|!=|\+\+|--|=|\+|-|\*|\/|<|>)$/.test(raw)) {
        type = 'operator'
      } else if (/^[(){};,]$/.test(raw)) {
        type = 'delimiter'
      } else if (raw === 'printf') {
        type = 'identifier'
      }

      tokens.push({
        id: `${index}-${tokenId++}`,
        type,
        value: raw,
        line: index + 1,
      })
    })
  })

  return tokens
}

export function generateAST() {
  return {
    id: 'root',
    name: 'Program',
    lines: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    children: [
      {
        id: 'include',
        name: 'IncludeDirective',
        lines: [1],
        children: [
          {
            id: 'include-keyword',
            name: 'Keyword',
            value: '#include',
            lines: [1],
          },
          {
            id: 'include-header',
            name: 'HeaderName',
            value: 'stdio.h',
            lines: [1],
          },
        ],
      },
      {
        id: 'function',
        name: 'FunctionDeclaration',
        lines: [2, 3, 4, 5, 6, 7, 8, 9],
        children: [
          {
            id: 'function-return',
            name: 'ReturnType',
            value: 'int',
            lines: [2],
          },
          {
            id: 'function-name',
            name: 'FunctionName',
            value: 'main',
            lines: [2],
          },
          {
            id: 'parameter-list',
            name: 'ParameterList',
            lines: [2],
            children: [
              {
                id: 'param-empty',
                name: 'Empty',
                value: '(no parameters)',
                lines: [2],
              },
            ],
          },
          {
            id: 'body',
            name: 'Body',
            lines: [3, 4, 5, 6, 7, 8, 9],
            children: [
              {
                id: 'declaration',
                name: 'DeclarationStatement',
                lines: [3],
                children: [
                  {
                    id: 'decl-specifiers',
                    name: 'DeclarationSpecifiers',
                    lines: [3],
                    children: [
                      {
                        id: 'type-specifier',
                        name: 'TypeSpecifier',
                        value: 'int',
                        lines: [3],
                      },
                    ],
                  },
                  {
                    id: 'init-declarator',
                    name: 'InitDeclarator',
                    lines: [3],
                    children: [
                      {
                        id: 'declarator-identifier',
                        name: 'Identifier',
                        value: 'i',
                        lines: [3],
                      },
                      {
                        id: 'initializer',
                        name: 'Initializer',
                        lines: [3],
                        children: [
                          {
                            id: 'init-literal',
                            name: 'Literal',
                            value: '1',
                            lines: [3],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                id: 'loop',
                name: 'DoWhileStatement',
                lines: [4, 5, 6, 7],
                children: [
                  {
                    id: 'loop-body',
                    name: 'Body',
                    lines: [5, 6],
                    children: [
                      {
                        id: 'printf-call',
                        name: 'ExpressionStatement',
                        lines: [5],
                        children: [
                          {
                            id: 'printf-call-expr',
                            name: 'FunctionCallExpression',
                            lines: [5],
                            children: [
                              {
                                id: 'printf-name',
                                name: 'FunctionName',
                                value: 'printf',
                                lines: [5],
                              },
                              {
                                id: 'printf-args',
                                name: 'ArgumentList',
                                lines: [5],
                                children: [
                                  {
                                    id: 'fmt-literal',
                                    name: 'Literal',
                                    value: '"Value: %d\\n"',
                                    lines: [5],
                                  },
                                  {
                                    id: 'fmt-arg',
                                    name: 'Identifier',
                                    value: 'i',
                                    lines: [5],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                      {
                        id: 'increment',
                        name: 'ExpressionStatement',
                        lines: [6],
                        children: [
                          {
                            id: 'postfix',
                            name: 'PostfixExpression',
                            lines: [6],
                            children: [
                              {
                                id: 'operand',
                                name: 'Operand',
                                value: 'i',
                                lines: [6],
                              },
                              {
                                id: 'operator',
                                name: 'Operator',
                                value: '++',
                                lines: [6],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    id: 'condition',
                    name: 'Condition',
                    lines: [7],
                    children: [
                      {
                        id: 'relational-expression',
                        name: 'RelationalExpression',
                        lines: [7],
                        children: [
                          {
                            id: 'condition-left',
                            name: 'LeftOperand',
                            value: 'i',
                            lines: [7],
                          },
                          {
                            id: 'condition-operator',
                            name: 'Operator',
                            value: '<=',
                            lines: [7],
                          },
                          {
                            id: 'condition-right',
                            name: 'RightOperand',
                            value: '5',
                            lines: [7],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                id: 'print-done',
                name: 'ExpressionStatement',
                lines: [8],
                children: [
                  {
                    id: 'printf-done-expr',
                    name: 'FunctionCallExpression',
                    lines: [8],
                    children: [
                      {
                        id: 'printf-done-name',
                        name: 'FunctionName',
                        value: 'printf',
                        lines: [8],
                      },
                      {
                        id: 'printf-done-args',
                        name: 'ArgumentList',
                        lines: [8],
                        children: [
                          {
                            id: 'done-literal',
                            name: 'Literal',
                            value: '"Done"',
                            lines: [8],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                id: 'return',
                name: 'ReturnStatement',
                lines: [9],
                children: [
                  {
                    id: 'return-keyword',
                    name: 'Keyword',
                    value: 'return',
                    lines: [9],
                  },
                  {
                    id: 'return-value',
                    name: 'Expression',
                    lines: [9],
                    children: [
                      {
                        id: 'return-literal',
                        name: 'Literal',
                        value: '0',
                        lines: [9],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  }
}

export function semanticAnalysis() {
  return {
    symbolTable: [
      {
        name: 'i',
        type: 'int',
        declared: 'yes',
        initialized: 'yes',
        scope: 'main',
        line: 3,
      },
    ],
    checks: [
      { id: 'declared', label: 'Variable `i` is declared before use', passed: true },
      { id: 'type', label: 'Types are consistent for assignment and condition', passed: true },
      { id: 'condition', label: 'Loop condition is valid for numeric comparison', passed: true },
    ],
  }
}

export function generateIR() {
  return [
    'i = 1',
    'L1:',
    't0 = "Value: %d\\n"',
    'print t0, i',
    'i = i + 1',
    'if i <= 5 goto L1',
    'print "Done"',
  ]
}

export function optimizeIR(ir) {
  const before = ir
  const after = ir.map((line) => {
    if (line === 'print t0, i') {
      return 'print "Value: %d\\n", i'
    }
    return line
  })

  const diff = after.map((line, index) => {
    const beforeLine = before[index]
    if (beforeLine !== line) {
      return { text: line, status: 'improved' }
    }
    if (line.startsWith('t0')) {
      return { text: line, status: 'removed' }
    }
    return { text: line, status: 'same' }
  })

  return { before, after, diff }
}

export function generateAssembly(ir) {
  return [
    'MOV i, 1',
    'L1:',
    'PRINT "Value: %d\\n", i',
    'ADD i, 1',
    'CMP i, 5',
    'JLE L1',
    'PRINT "Done"',
  ]
}
