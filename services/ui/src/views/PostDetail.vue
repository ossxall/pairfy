<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ArrowLeft, Heart, MessageCircleMore, Send } from '@lucide/vue'
import { useFeedStore, type FeedComment } from '../stores/feed'

const route = useRoute()
const feed = useFeedStore()
const replyDraft = ref('')
const post = computed(() => {
  const id = Number(route.params.id)
  return Number.isInteger(id) ? feed.posts.find((item) => item.id === id) : undefined
})

function addComment() {
  const text = replyDraft.value.trim()
  if (!post.value || !text) return

  const comment: FeedComment = {
    id: Date.now(),
    name: 'My demo profile',
    handle: '@my_demo_profile',
    avatarInitials: 'MD',
    avatarColor: 'bg-neutral-200 text-neutral-800 dark:bg-neutral-700 dark:text-neutral-100',
    time: 'now',
    text,
  }

  post.value.comments.unshift(comment)
  const replies = Number(post.value.replies)
  if (Number.isFinite(replies)) post.value.replies = String(replies + 1)
  replyDraft.value = ''
}
</script>

<template>
  <div>
    <header class="sticky top-0 z-20 flex h-fib-7 items-center gap-fib-3 bg-[#f4f4f5]/85 px-fib-1 backdrop-blur-md dark:bg-[#09090b]/85">
      <RouterLink to="/" aria-label="Back to feed" class="rounded-full p-fib-3 transition hover:bg-neutral-900/10 dark:hover:bg-white/10">
        <ArrowLeft :size="20" :stroke-width="1.8" aria-hidden="true" />
      </RouterLink>
      <div>
        <p class="type-micro uppercase text-slate-500 dark:text-slate-400">PAIRFY · COMMUNITY</p>
        <h1 class="type-title-2">Post</h1>
      </div>
    </header>

    <template v-if="post">
      <article class="feed-post rounded-2xl border border-slate-200 p-fib-4 shadow-sm dark:border-white/10">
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
              <span class="type-label truncate">{{ post.name }}</span>
              <span class="type-caption truncate text-slate-500 dark:text-slate-400">{{ post.handle }}</span>
              <span class="type-caption shrink-0 text-slate-500 dark:text-slate-400">· {{ post.time }}</span>
            </div>
            <p class="type-body mt-fib-2 whitespace-pre-line">{{ post.text }}</p>
            <div v-if="post.image" class="mt-fib-3 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
              <img :src="post.image" :alt="post.imageAlt" class="feed-post-image w-full object-cover" />
            </div>
            <div class="type-caption mt-fib-4 flex flex-wrap items-center gap-fib-4 border-b border-slate-200 pb-fib-3 text-slate-500 dark:border-white/10 dark:text-slate-400">
              <span class="inline-flex items-center gap-fib-2">
                <MessageCircleMore :size="21" :stroke-width="1.8" class="h-fib-4 w-fib-4" aria-hidden="true" />
                {{ post.replies }} replies
              </span>
              <span class="inline-flex items-center gap-fib-2">
                <Heart :size="21" :stroke-width="1.8" class="h-fib-4 w-fib-4" aria-hidden="true" />
                {{ post.likes }} likes
              </span>
            </div>
          </div>
        </div>
      </article>

      <section aria-label="Reply to post" class="my-fib-3 rounded-2xl border border-slate-200 bg-white p-fib-3 shadow-sm dark:border-white/10 dark:bg-[#18181b]">
        <form @submit.prevent="addComment">
          <div class="mb-fib-3">
            <p class="type-label">Write a comment</p>
            <p class="type-caption mt-fib-1 text-slate-500 dark:text-slate-400">
              Replying to {{ post.handle }}
            </p>
          </div>
          <div class="flex items-start gap-fib-3">
            <img
              src="https://i.pravatar.cc/96?img=33"
              alt="My demo profile avatar"
              class="mt-fib-1 h-fib-5 w-fib-5 shrink-0 rounded-full bg-neutral-200 object-cover dark:bg-neutral-700"
              loading="lazy"
              decoding="async"
            />
            <label class="min-w-0 flex-1">
              <span class="sr-only">Write a comment</span>
              <textarea
                v-model="replyDraft"
                rows="3"
                placeholder="Share your thoughts..."
                class="input-control w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-fib-3 py-fib-3 outline-none transition placeholder:text-slate-500 focus:border-neutral-500 focus:ring-2 focus:ring-neutral-700/20 dark:border-white/10 dark:bg-white/[0.04] dark:focus:border-neutral-500 dark:focus:ring-white/10"
              ></textarea>
            </label>
          </div>
          <div class="mt-fib-3 flex flex-wrap items-center justify-between gap-fib-2 border-t border-slate-100 pt-fib-3 dark:border-white/[0.08]">
            <p class="type-caption text-slate-500 dark:text-slate-400">Join the conversation</p>
            <button type="submit" :disabled="!replyDraft.trim()" aria-label="Post reply" class="type-label inline-flex shrink-0 items-center gap-fib-2 rounded-xl bg-neutral-900 px-fib-3 py-fib-2 text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-neutral-200 dark:text-neutral-950 dark:hover:bg-neutral-300">
              <Send :size="18" :stroke-width="1.8" class="h-[18px] w-[18px]" aria-hidden="true" />
              Reply
            </button>
          </div>
        </form>
      </section>

      <section aria-labelledby="comments-heading" class="overflow-hidden rounded-2xl border border-slate-200 p-fib-4 dark:border-white/10">
        <div class="border-b border-slate-200 pb-fib-3 dark:border-white/10">
          <h2 id="comments-heading" class="type-title-2">Comments</h2>
        </div>
        <div v-if="post.comments.length" class="divide-y divide-slate-200 dark:divide-white/10">
          <article v-for="comment in post.comments" :key="comment.id" class="flex gap-fib-3 py-fib-3 last:pb-0">
            <img
              v-if="comment.avatarUrl"
              :src="comment.avatarUrl"
              :alt="`${comment.name} avatar`"
              class="avatar-name-aligned h-fib-5 w-fib-5 shrink-0 rounded-full object-cover"
              :class="comment.avatarColor"
              loading="lazy"
              decoding="async"
            />
            <span
              v-else
              :aria-label="`${comment.name} avatar`"
              role="img"
              class="avatar-name-aligned type-caption flex h-fib-5 w-fib-5 shrink-0 items-center justify-center rounded-full"
              :class="comment.avatarColor"
            >{{ comment.avatarInitials }}</span>
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-baseline gap-x-fib-2">
                <span class="type-label">{{ comment.name }}</span>
                <span class="type-caption text-slate-500 dark:text-slate-400">{{ comment.handle }}</span>
                <span class="type-caption text-slate-500 dark:text-slate-400">· {{ comment.time }}</span>
              </div>
              <p class="type-body mt-fib-1 whitespace-pre-line">{{ comment.text }}</p>
            </div>
          </article>
        </div>
        <p v-else class="type-body py-fib-3 text-slate-500 dark:text-slate-400">
          No comments yet. Be the first to reply!
        </p>
      </section>
    </template>

    <section v-else class="rounded-2xl border border-slate-200 px-fib-4 py-fib-5 text-center dark:border-white/10">
      <h2 class="type-title-2">We couldn't find this post</h2>
      <p class="type-body mt-fib-2 text-slate-500 dark:text-slate-400">It may have been deleted or the link may be invalid.</p>
      <RouterLink to="/" class="type-label mt-fib-3 inline-flex rounded-xl bg-neutral-900 px-fib-4 py-fib-3 text-white dark:bg-neutral-200 dark:text-neutral-950">
        Back to feed
      </RouterLink>
    </section>
  </div>
</template>
