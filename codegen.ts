import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'http://localhost:4103/',
  documents: "src/**/*.graphql",
  generates: {
    "src/generated/": {
      preset: "client",
      config: {
        documentMode: 'graphQLTag',
        noGraphQLTag: true,
        useTypeImports: true,
        avoidOptionals: true,
        withHooks: true
      },
    },
  },
};

export default config;
