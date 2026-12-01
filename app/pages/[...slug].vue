<script setup lang="ts">
import { useNormalizedQuery } from '@preprio/toolkit/nuxt/live'
import { GetPageBySlugDocument } from '~/gql/graphql'

const route = useRoute()
// The home page has no slug in the URL; in Prepr its slug is '/'.
const slug = (route.params.slug as string[] | undefined)?.join('/') || '/'

const { data } = await usePrepr(`page-${slug}`, GetPageBySlugDocument, { slug })

if (!data.value?.Page) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found' })
}

// Live preview: inside Prepr's side-by-side preview, the page shows the
// editor's unsaved changes while they type. Outside the editor, or with
// preview off, the data is returned unchanged.
const livePage = useNormalizedQuery(GetPageBySlugDocument, data, {
  enabled: usePreprPreview().value,
  // The GraphQL URL is server-only, so on save reload the page to render the
  // stored content on the server.
  onSave: () => reloadNuxtApp({ force: true }),
})
const page = computed(() => livePage.value!.Page!)

// The tracking pixel reads this tag to record a View event for the page.
useHead({ meta: [{ property: 'prepr:id', content: () => page.value._id }] })
</script>

<template>
  <template v-for="(element, index) in page.content" :key="index">
    <HeroSection v-if="element.__typename === 'Hero'" :item="element" />
    <FeatureSection v-else-if="element.__typename === 'Feature'" :item="element" />
  </template>
</template>
