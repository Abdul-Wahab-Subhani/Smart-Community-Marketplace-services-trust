module.exports = {
  root: true,
  env: { browser: true, es2021: true },
  extends: ['eslint:recommended', 'plugin:react/recommended', 'plugin:react-hooks/recommended'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module', ecmaFeatures: { jsx: true } },
  settings: { react: { version: 'detect' } },
  rules: {
    'react/prop-types': 'off',
    'react/react-in-jsx-scope': 'off',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    // This rule targets React-Compiler-era concurrency concerns and flags the
    // standard "setLoading(true); fetchData().then(setData)" data-fetching
    // pattern used throughout this app, which is safe under classic React.
    'react-hooks/set-state-in-effect': 'off',
  },
};
