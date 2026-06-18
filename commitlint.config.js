export default {
  extends: ['@commitlint/config-conventional'],
  plugins: [
    {
      rules: {
        'taiga-key-in-scope': (parsed) => {
          const { scope } = parsed;
          const taigaRegex = /^\d+$/;
          if (!scope) {
            return [
              false,
              'Commit must have Taiga Key in scope (VD: feat(123): ...)',
            ];
          }
          if (!taigaRegex.test(scope)) {
            return [
              false,
              `Scope "${scope}" is invalid format. There must be a Taiga Key (VD: 123)`,
            ];
          }

          return [true];
        },
      },
    },
  ],

  rules: {
    'scope-case': [0],
    'scope-empty': [2, 'never'],
    'taiga-key-in-scope': [2, 'always'],
  },
};
