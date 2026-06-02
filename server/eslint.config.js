import js from '@eslint/js'; export default [js.configs.recommended,{ignores:['node_modules'],languageOptions:{globals:{process:'readonly',console:'readonly',Buffer:'readonly'}}}];
