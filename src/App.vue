<script setup lang="ts">
import { ref } from 'vue'
import { nightPrayers, obligatoryPrayers, sunnahPrayers, ramadanPrayers } from './prayers'
import type { Prayer } from './types/Prayer'

const inPrayer = ref(false)
const currentPrayer = ref<Prayer>({
  name: '',
  isObligatory: false,
  rakaat: 0,
})

const currentRakaat = ref(0)

function resetPrayer() {
  currentPrayer.value = {
    name: '',
    isObligatory: false,
    rakaat: 0,
  }
  currentRakaat.value = 0
  inPrayer.value = false
}

function startPrayer(prayer: Prayer) {
  currentPrayer.value = prayer
  currentRakaat.value = 0
  inPrayer.value = true
}

function incrementRakaat() {
  if (currentRakaat.value < Number(currentPrayer.value.rakaat)) {
    currentRakaat.value += 1
  }
}
</script>

<template>
  <div>
    <div class="md:w-1/5 md:mx-auto mx-3" v-if="!inPrayer">
      <h1 class="text-3xl font-bold text-center my-10">MemoriSolat</h1>
      <p class="text-center my-3">
        <strong>What is this?</strong>
        MemoriSolat is a simple helper for forgetful/distracted Muslims. This app doesn't remind you
        prayer time but help you with counting rakaat.
      </p>
      <h3 class="text-center my-3 text-xl">Obligatory Prayers</h3>
      <div class="flex flex-col sm:flex-row justify-center gap-3">
        <template v-for="(prayer, idx) in obligatoryPrayers" :key="idx">
          <button class="btn btn-primary" @click="startPrayer(prayer)">{{ prayer.name }}</button>
        </template>
      </div>
      <h3 class="text-center my-3 text-xl">Night Sunnah Prayers</h3>
      <div class="flex flex-col sm:flex-row justify-center gap-3">
        <template v-for="(prayer, idx) in nightPrayers" :key="idx">
          <button class="btn btn-secondary btn-outline" @click="startPrayer(prayer)">
            {{ prayer.name }}
          </button>
        </template>
      </div>
      <h3 class="text-center my-3 text-xl">Other Sunnah Prayers</h3>
      <div class="flex flex-col sm:flex-row justify-center gap-3">
        <template v-for="(prayer, idx) in sunnahPrayers" :key="idx">
          <button class="btn btn-secondary btn-outline" @click="startPrayer(prayer)">
            {{ prayer.name }}
          </button>
        </template>
      </div>
      <h3 class="text-center my-3 text-xl">Ramadan Prayers</h3>
      <div class="flex flex-col sm:flex-row justify-center gap-3">
        <template v-for="(prayer, idx) in ramadanPrayers" :key="idx">
          <button class="btn btn-secondary btn-outline" @click="startPrayer(prayer)">
            {{ prayer.name }}
          </button>
        </template>
      </div>
    </div>

    <!-- Prayer -->
    <div class="flex justify-center items-start min-h-screen pt-10" v-else>
      <div class="md:w-1/5 my-6" @click="incrementRakaat">
        <div class="text-center text-2xl">{{ currentPrayer.name }}</div>
        <div class="text-center flex flex-row justify-center items-center gap-3">
          <div class="text-5xl font-bold my-5">{{ currentRakaat }}</div>
          <div>of</div>
          <div class="text-5xl font-bold my-5">{{ currentPrayer.rakaat }}</div>
        </div>
        <div>
          <progress
            class="progress progress-primary w-full"
            :value="currentRakaat"
            :max="currentPrayer.rakaat.toString()"
          ></progress>
        </div>
        <div
          class="text-success text-center my-3"
          v-if="currentRakaat >= Number(currentPrayer.rakaat)"
        >
          You completed {{ currentPrayer.name }} prayer.
        </div>
        <div class="flex flex-row justify-center gap-3 mt-10">
          <button class="btn btn-link" @click="resetPrayer">End Prayer</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
