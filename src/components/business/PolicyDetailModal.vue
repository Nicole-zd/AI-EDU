<script setup lang="ts">
import { computed, onBeforeUnmount, watch } from 'vue'
import { Building2, CalendarDays, FileText, GraduationCap, ShieldCheck, X } from '@lucide/vue'
import { getCollegeById } from '@/data/colleges'
import { getMajorById } from '@/data/majors'
import type { AdmissionPolicy } from '@/types/admission'

const props = defineProps<{ policy: AdmissionPolicy | null }>()
const emit = defineEmits<{ close: [] }>()

const relatedMajors = computed(() =>
  (props.policy?.related_major_ids ?? [])
    .map((id) => getMajorById(id))
    .filter((major): major is NonNullable<typeof major> => Boolean(major)),
)
const relatedColleges = computed(() =>
  (props.policy?.related_college_ids ?? [])
    .map((id) => getCollegeById(id))
    .filter((college): college is NonNullable<typeof college> => Boolean(college)),
)

function close() {
  emit('close')
}

watch(
  () => props.policy,
  (policy) => {
    document.body.style.overflow = policy ? 'hidden' : ''
  },
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="policy"
      class="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 p-0 sm:items-center sm:p-5"
      @click.self="close"
    >
      <div class="flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div class="flex items-start justify-between gap-3 border-b border-slate-100 p-4">
          <div class="min-w-0">
            <span class="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-medium text-primary">
              {{ policy.category }}
            </span>
            <h2 class="mt-2 text-base font-semibold text-slate-900">{{ policy.title }}</h2>
            <p class="mt-1 text-[10px] text-slate-400">
              {{ policy.academic_year }}.适用 · {{ policy.status }}
            </p>
          </div>
          <button
            type="button"
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500"
            aria-label="关闭政策详情"
            @click="close"
          >
            <X :size="16" />
          </button>
        </div>

        <div class="min-h-0 flex-1 overflow-y-auto p-4">
          <div class="rounded-xl bg-amber-50 px-3 py-2 text-[10px] leading-4 text-amber-700">
            政策正文为虚构演示内容，不代表真实高校或教育主管部门发布的正式文件。
          </div>

          <p class="mt-3 text-xs leading-6 text-slate-600">{{ policy.summary }}</p>
          <p class="mt-3 text-xs leading-6 text-slate-700">{{ policy.content }}</p>

          <div class="mt-4 grid gap-2 grid-cols-2">
            <div class="rounded-xl bg-slate-50 p-3">
              <p class="flex items-center gap-1 text-[10px] font-medium text-slate-500">
                <ShieldCheck :size="12" />
                适用范围
              </p>
              <p class="mt-1 text-[11px] text-slate-700">{{ policy.applicable_scope }}</p>
            </div>
            <div class="rounded-xl bg-slate-50 p-3">
              <p class="flex items-center gap-1 text-[10px] font-medium text-slate-500">
                <CalendarDays :size="12" />
                生效时间
              </p>
              <p class="mt-1 text-[11px] text-slate-700">{{ policy.effective_date }}</p>
            </div>
            <div class="rounded-xl bg-slate-50 p-3">
              <p class="flex items-center gap-1 text-[10px] font-medium text-slate-500">
                <CalendarDays :size="12" />
                失效时间
              </p>
              <p class="mt-1 text-[11px] text-slate-700">{{ policy.expiry_date }}</p>
            </div>
            <div class="rounded-xl bg-slate-50 p-3">
              <p class="flex items-center gap-1 text-[10px] font-medium text-slate-500">
                <FileText :size="12" />
                来源说明
              </p>
              <p class="mt-1 text-[11px] leading-4 text-slate-700">{{ policy.source }}</p>
            </div>
          </div>

          <div v-if="relatedMajors.length || relatedColleges.length" class="mt-4">
            <h3 class="text-xs font-semibold text-slate-800">相关入口</h3>
            <div class="mt-2 flex flex-wrap gap-1.5">
              <RouterLink
                v-for="major in relatedMajors"
                :key="major.id"
                :to="`/majors/${major.id}`"
                class="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[10px] text-primary"
              >
                <GraduationCap :size="11" />
                {{ major.name }}
              </RouterLink>
              <RouterLink
                v-for="college in relatedColleges"
                :key="college.id"
                :to="`/colleges/${college.id}`"
                class="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] text-secondary"
              >
                <Building2 :size="11" />
                {{ college.name }}
              </RouterLink>
            </div>
          </div>
        </div>

        <div class="border-t border-slate-100 p-4">
          <button
            type="button"
            class="w-full rounded-xl bg-primary py-2.5 text-xs font-medium text-white"
            @click="close"
          >
            关闭详情
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
