const directiveOrLicence =
  /oxlint-|eslint-|@ts-|@vite|@vitest|<reference|sourceMappingURL|@license|copyright|@type\b|__PURE__/i;
const linkToTheBugBehindIt = /https?:\/\//;

export const mayStay = (words) =>
  directiveOrLicence.test(words) || linkToTheBugBehindIt.test(words);

const noComments = {
  meta: {
    type: 'suggestion',
    docs: { description: 'Names and tests explain the code.' },
    messages: {
      explain:
        'Say it with a name, a smaller function or a test. A comment stays only with a link to the bug behind it.',
    },
  },
  create: ({ report, sourceCode }) => ({
    Program: () =>
      sourceCode
        .getAllComments()
        .filter(({ value }) => !mayStay(value))
        .forEach(({ loc }) => report({ loc, messageId: 'explain' })),
  }),
};

export default { meta: { name: 'house' }, rules: { 'no-comments': noComments } };
