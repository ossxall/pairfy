<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import {
  Bookmark,
  CalendarClock,
  ChartNoAxesColumn,
  Clapperboard,
  Ellipsis,
  Heart,
  Image,
  List,
  MessageCircleMore,
  Repeat2,
  Share2,
  Sparkles,
  Sticker,
  UsersRound,
} from '@lucide/vue'
import { RouterLink, useRouter } from 'vue-router'
import { useFeedStore } from '../stores/feed'

const feed = useFeedStore()
const router = useRouter()
const isScrolled = ref(false)
const isHidden = ref(false)
let lastScrollY = 0
const visiblePosts = computed(() =>
  feed.activeTab === 'following' ? feed.posts.filter((post) => post.following) : feed.posts,
)

function updateScrollState() {
  const currentScrollY = window.scrollY
  const scrollDelta = currentScrollY - lastScrollY

  if (currentScrollY <= 24) {
    isScrolled.value = false
    isHidden.value = false
    lastScrollY = currentScrollY
  } else {
    isScrolled.value = true
    if (Math.abs(scrollDelta) > 2) {
      isHidden.value = scrollDelta > 0
      lastScrollY = currentScrollY
    }
  }
}

onMounted(() => {
  lastScrollY = window.scrollY
  isScrolled.value = lastScrollY > 24
  updateScrollState()
  window.addEventListener('scroll', updateScrollState, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollState)
})

function openPost(id: number) {
  router.push(`/post/${id}`)
}

function boundedReward(amount: number) {
  return Math.min(Math.max(Math.floor(amount), 0), 1000)
}

function boundedEarned(amount: number) {
  return (Number.isFinite(amount) ? Math.min(Math.max(amount, 0), 100) : 0).toFixed(1)
}

function sharePost() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href)
    feed.showToast('Link copied to clipboard')
  } else {
    feed.showToast('Share this post with your friends')
  }
}
</script>

<template>
  <header
    class="sticky top-0 z-20 bg-[#f4f4f5]/70 backdrop-blur-md transition-transform duration-200 ease-out motion-reduce:transition-none dark:bg-[#09090b]/70"
    :class="{ '-translate-y-full': isHidden }"
  >
    <div
      class="overflow-hidden transition-[height,opacity] duration-200 ease-out motion-reduce:transition-none"
      :class="isScrolled ? 'h-0 opacity-0' : 'h-fib-4 opacity-100'"
      :inert="isScrolled"
    >
      <div class="h-fib-4 px-fib-1"></div>
    </div>
    <div
      role="group"
      aria-label="Choose feed"
      class="grid grid-cols-2 border-b border-slate-200 transition-[margin] duration-200 ease-out motion-reduce:transition-none dark:border-white/10"
      :class="isScrolled ? 'mb-0' : 'mb-fib-3'"
    >
      <button
        type="button"
        :aria-pressed="feed.activeTab === 'for-you'"
        class="type-label relative flex items-center justify-center gap-fib-2 border-b-2 border-transparent px-fib-2 text-slate-500 transition-colors hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-neutral-500 dark:text-slate-400 dark:hover:text-white"
        :class="[
          isScrolled ? 'py-fib-2' : 'py-fib-3',
          feed.activeTab === 'for-you' ? 'border-neutral-900 text-neutral-900 dark:border-neutral-200 dark:text-neutral-100' : '',
        ]"
        @click="feed.activeTab = 'for-you'"
      >
        <Sparkles :size="17" :stroke-width="1.8" class="h-[17px] w-[17px]" aria-hidden="true" />
        For you
      </button>
      <button
        type="button"
        :aria-pressed="feed.activeTab === 'following'"
        class="type-label relative flex items-center justify-center gap-fib-2 border-b-2 border-transparent px-fib-2 text-slate-500 transition-colors hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-neutral-500 dark:text-slate-400 dark:hover:text-white"
        :class="[
          isScrolled ? 'py-fib-2' : 'py-fib-3',
          feed.activeTab === 'following' ? 'border-neutral-900 text-neutral-900 dark:border-neutral-200 dark:text-neutral-100' : '',
        ]"
        @click="feed.activeTab = 'following'"
      >
        <UsersRound :size="17" :stroke-width="1.8" class="h-[17px] w-[17px]" aria-hidden="true" />
        Following
      </button>
    </div>
  </header>

  <section aria-label="Create post" class="composer-card mb-fib-1 rounded-2xl border border-transparent p-fib-1 shadow-sm">
    <div class="flex gap-fib-3">
      <img
        src="https://i.pravatar.cc/96?img=33"
        alt="My demo profile avatar"
        class="h-fib-5 w-fib-5 shrink-0 rounded-full object-cover bg-neutral-200 dark:bg-neutral-700"
        loading="lazy"
        decoding="async"
      />
      <div class="min-w-0 flex-1">
        <p class="type-label mb-fib-2 text-slate-700 dark:text-slate-200">Share with your community</p>
        <textarea
          v-model="feed.draft"
          aria-label="Share something with your community"
          placeholder="What would you like to share?"
          rows="2"
          class="composer-input w-full resize-none rounded-xl bg-slate-100 px-fib-3 py-fib-3 outline-none ring-neutral-700/30 transition placeholder:text-slate-500 focus:ring-2 dark:bg-white/[0.06] dark:placeholder:text-slate-500"
        ></textarea>
        <div class="mt-fib-3 flex flex-wrap items-center justify-between gap-fib-2">
          <div class="flex flex-wrap items-center gap-fib-1 text-neutral-900 dark:text-neutral-300">
            <button type="button" aria-label="Add photo" class="shrink-0 rounded-lg p-fib-3 transition hover:bg-neutral-700/10"><Image :size="19" :stroke-width="1.8" class="h-[19px] w-[19px]" aria-hidden="true" /></button>
            <button type="button" aria-label="Add GIF" class="shrink-0 rounded-lg p-fib-3 transition hover:bg-neutral-700/10"><Clapperboard :size="19" :stroke-width="1.8" class="h-[19px] w-[19px]" aria-hidden="true" /></button>
            <button type="button" aria-label="Add poll" class="shrink-0 rounded-lg p-fib-3 transition hover:bg-neutral-700/10"><List :size="19" :stroke-width="1.8" class="h-[19px] w-[19px]" aria-hidden="true" /></button>
            <button type="button" aria-label="Add emoji" class="shrink-0 rounded-lg p-fib-3 transition hover:bg-neutral-700/10"><Sticker :size="19" :stroke-width="1.8" class="h-[19px] w-[19px]" aria-hidden="true" /></button>
            <button type="button" aria-label="Schedule post" class="shrink-0 rounded-lg p-fib-3 transition hover:bg-neutral-700/10"><CalendarClock :size="19" :stroke-width="1.8" class="h-[19px] w-[19px]" aria-hidden="true" /></button>
          </div>
          <button
            type="button"
            :disabled="!feed.draft.trim()"
            class="type-label ml-auto rounded-xl bg-neutral-900 px-fib-3 py-fib-2 text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-neutral-200 dark:text-neutral-950 dark:hover:bg-neutral-300"
            @click="feed.createPost()"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  </section>

  <div class="h-px bg-slate-200/70 dark:bg-white/[0.08]" aria-hidden="true"></div>

  <div v-if="feed.posts.length" class="feed-post-list flex flex-col">
    <template v-for="(post, index) in visiblePosts" :key="post.id">
      <div
        v-if="index > 0"
        class="h-px bg-slate-200/70 dark:bg-white/[0.08]"
        aria-hidden="true"
      ></div>
      <article
        tabindex="0"
        :aria-label="`Open post by ${post.name}`"
        class="feed-post group cursor-pointer rounded-2xl border border-transparent p-fib-1 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500"
        @click="openPost(post.id)"
        @keydown.enter.self="openPost(post.id)"
        @keydown.space.self.prevent="openPost(post.id)"
      >
      <div class="flex gap-fib-3">
        <img
          v-if="post.avatarUrl"
          :src="post.avatarUrl"
          :alt="`${post.name} avatar`"
          class="avatar-name-aligned type-label h-fib-5 w-fib-5 shrink-0 rounded-full object-cover"
          :class="post.avatarColor"
          loading="lazy"
          decoding="async"
        />
        <span
          v-else
          :aria-label="`${post.name} avatar`"
          role="img"
          class="avatar-name-aligned type-label flex h-fib-5 w-fib-5 shrink-0 items-center justify-center rounded-full"
          :class="post.avatarColor"
        >{{ post.avatarInitials }}</span>
        <div class="min-w-0 flex-1">
          <div class="flex min-w-0 flex-wrap items-center gap-fib-1">
            <span class="type-label truncate hover:underline">{{ post.name }}</span>
            <span class="type-caption truncate text-slate-500 dark:text-slate-500">{{ post.handle }}</span>
            <span class="type-caption shrink-0 text-slate-500 dark:text-slate-500">· {{ post.time }}</span>
            <button type="button" :aria-label="`More options for ${post.name}`" class="ml-auto -mr-fib-3 shrink-0 rounded-full p-fib-3 text-slate-500 transition hover:bg-neutral-900/10 hover:text-neutral-900" @click.stop>
              <Ellipsis :size="21" :stroke-width="1.8" class="h-fib-4 w-fib-4" aria-hidden="true" />
            </button>
          </div>
          <p class="type-body mt-fib-1 whitespace-pre-line">{{ post.text }}</p>
          <div v-if="post.image" class="mt-fib-3 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
            <img :src="post.image" :alt="post.imageAlt" class="feed-post-image w-full object-cover" />
          </div>
          <div class="type-caption tabular-nums -ml-fib-2 mt-fib-3 flex w-full flex-wrap items-center gap-x-fib-1 gap-y-fib-1 text-slate-500 dark:text-slate-500" @click.stop>
            <RouterLink :to="`/post/${post.id}`" :aria-label="`${post.replies} replies`" class="group/action flex items-center gap-fib-2 transition hover:text-neutral-900" @click.stop>
              <span class="rounded-full p-fib-3 transition group-hover/action:bg-neutral-900/10"><MessageCircleMore :size="21" :stroke-width="1.8" class="h-fib-4 w-fib-4" aria-hidden="true" /></span>
              <span>{{ post.replies }}</span>
            </RouterLink>
            <button type="button" :aria-label="`${post.reposts} reposts`" class="group/action flex items-center gap-fib-2 transition hover:text-neutral-700 dark:hover:text-neutral-200" @click="feed.toggleRepost(post.id)">
              <span class="rounded-full p-fib-3 transition group-hover/action:bg-neutral-500/10"><Repeat2 :size="21" :stroke-width="1.8" class="h-fib-4 w-fib-4" aria-hidden="true" /></span>
              <span>{{ post.reposts }}</span>
            </button>
            <button type="button" :aria-label="`${post.likes} likes`" class="group/action flex items-center gap-fib-2 transition" :class="post.liked ? 'text-neutral-950 dark:text-white' : 'hover:text-neutral-900 dark:hover:text-white'" @click="feed.toggleLike(post.id)">
              <span class="rounded-full p-fib-3 transition group-hover/action:bg-neutral-500/10"><Heart :size="21" :stroke-width="1.8" :fill="post.liked ? 'currentColor' : 'none'" class="h-fib-4 w-fib-4" aria-hidden="true" /></span>
              <span>{{ post.likes }}</span>
            </button>
            <button type="button" aria-label="View analytics" class="group/action rounded-full p-fib-3 transition hover:bg-neutral-900/10 hover:text-neutral-900"><ChartNoAxesColumn :size="21" :stroke-width="1.8" class="h-fib-4 w-fib-4" aria-hidden="true" /></button>
            <div class="ml-auto flex min-w-0 max-w-full flex-wrap items-center justify-end gap-fib-1">
              <button type="button" aria-label="Save post" class="group/action rounded-full p-fib-3 transition hover:bg-neutral-900/10 hover:text-neutral-900" :class="{ 'text-neutral-900': post.bookmarked }" @click="feed.toggleBookmark(post.id)"><Bookmark :size="21" :stroke-width="1.8" class="h-fib-4 w-fib-4" aria-hidden="true" /></button>
              <button type="button" aria-label="Share post" class="group/action rounded-full p-fib-3 transition hover:bg-neutral-900/10 hover:text-neutral-900" @click="sharePost"><Share2 :size="21" :stroke-width="1.8" class="h-fib-4 w-fib-4" aria-hidden="true" /></button>
              <button
                type="button"
                :aria-label="`Redeem ${boundedReward(post.adaReward)} ADA from ${post.name}'s post`"
                class="type-micro inline-flex shrink-0 items-center gap-fib-1 rounded-full bg-amber-300 px-fib-2 py-fib-1 font-semibold text-amber-950 shadow-sm ring-1 ring-amber-400/80 transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:bg-amber-300 dark:hover:bg-amber-200"
                @click="feed.showToast(`Redeem of ${boundedReward(post.adaReward)} ADA selected`)"
              >
                <Sparkles :size="13" :stroke-width="2.2" class="h-fib-3 w-fib-3" aria-hidden="true" />
                Redeem {{ boundedReward(post.adaReward) }} ADA
              </button>
            </div>
          </div>
        </div>
      </div>
      </article>
    </template>
  </div>
  <div v-else class="px-fib-4 py-fib-6 text-center">
    <h2 class="type-title-1">Your timeline is just getting started</h2>
    <p class="type-body mt-fib-2 text-slate-500 dark:text-slate-400">Follow a few accounts to see their posts here.</p>
    <button type="button" class="type-label mt-fib-4 rounded-xl bg-neutral-900 px-fib-4 py-fib-3 text-white dark:bg-neutral-200 dark:text-neutral-950" @click="feed.activeTab = 'for-you'">Explore posts</button>
  </div>
</template>
