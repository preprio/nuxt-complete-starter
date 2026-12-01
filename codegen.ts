import 'dotenv/config'
import type { CodegenConfig } from '@graphql-codegen/cli'
import { preprIds } from '@preprio/toolkit/codegen'

const config: CodegenConfig = {
  overwrite: true,
  schema: process.env.NUXT_PREPR_GRAPHQL_URL,
  documents: ['app/queries/**/*.graphql'],
  generates: {
    'app/gql/': {
      preset: 'client',
      // Selects `_id` wherever the schema has one, so live preview and
      // click-to-edit find every item without hand-written `_id`s.
      documentTransforms: [preprIds],
      presetConfig: { fragmentMasking: false },
      // Nuxt's tsconfig enables verbatimModuleSyntax.
      config: { useTypeImports: true },
    },
    './graphql.schema.json': { plugins: ['introspection'] },
  },
}

export default config
