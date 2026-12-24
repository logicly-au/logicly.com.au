<template>
  <div class="grid grid-cols-12 pt-6 -mb-16 border-t-2 border-b-2 border-logiclyorange text-logiclytextgrey project-page">

    <h3 class="hidden col-span-4 mb-4 text-xl font-semibold lg:block">
      <span class='capitalize'>{{ category }}</span>
      projects
    </h3>

    <!-- Project list mobile -->
    <div class="block col-span-12 mb-10 lg:hidden">

      <!-- A native select keeps project navigation accessible across devices. -->
      <select
              class="border p-2 w-full"
              placeholder="Select project"
              v-model="activeArticle"
              @change="onArticleSelect(activeArticle)">
        <option v-for="project in projects" :key="project.path" :value="project">
          {{ project.title }}
        </option>
      </select>
    </div>

    <!-- Project list desktop -->
    <div class="hidden col-span-12 lg:block projects-list">
      <ul class='articles'>
        <li v-for="(article, index) in projects" :key="article.path" :class="{ 'articles-active': activeArticle && article.slug == activeArticle.slug }">
          <div class="grid grid-cols-12 pb-2">
            <div class="col-span-1 ml-2 -mt-1 text-2xl font-light">
              >
            </div>
            <div @click="onArticleSelect(article)" class="col-span-11 col-start-2 cursor-pointer xl:col-span-10 hover:underline">
              <span class="font-semibold">{{ article.title }}</span></br>
              <span class="text-sm font-light xl:text-base">{{ article.description }}</span>
            </div>
          </div>
        </li>
      </ul>
    </div>

    <div class="col-span-12" id="article-section">
      <ContentRenderer v-if="activeArticle" :value="activeArticle" />
    </div>
  </div>
</template>


<script setup>
const route = useRoute()
const router = useRouter()
const { data: projects } = await useAsyncData(
  () => `projects-${route.params.slug}`,
  async () =>
    (await queryCollection('projects')
      .all())
      .filter((project) => project.meta?.category === route.params.slug)
      .map((project) => ({
        ...project,
        ...project.meta,
        slug: project.path.split('/').pop(),
      })),
)

const category = computed(() => String(route.params.slug || ''))
const capitalizedCategory = computed(
  () => category.value.charAt(0).toUpperCase() + category.value.slice(1),
)
const activeArticle = ref()

function viewArticle(article) {
  if (!article) return
  activeArticle.value = article
  if (route.hash !== `#${article.slug}`) {
    router.push({ path: route.path, hash: `#${article.slug}` })
  }
}

function onArticleSelect(article) {
  viewArticle(article)
  setTimeout(async () => {
    await nextTick()
    document.getElementById('article-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }, 100)
}

watch(
  projects,
  (items) => {
    if (!items.length) return
    const selectedSlug = decodeURIComponent(route.hash.replace(/^#/, ''))
    activeArticle.value = items.find((project) => project.slug === selectedSlug) || items[0]
  },
  { immediate: true },
)

useHead({ title: computed(() => `${capitalizedCategory.value} Projects · Logicly`) })
</script>

<style>
.articles-active {
  color: #E94E1B;
}

.icons-sidebar p {
  font-weight: 500;
  font-size: 0.85em;
}
</style>
