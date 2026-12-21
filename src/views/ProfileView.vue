<template>
  <section class="mx-auto max-w-md">
    <h1 class="mb-4 text-3xl font-bold">My profile</h1>
    <p v-if="error" role="alert" class="mb-4 text-red-700">{{ error }}</p>
    <p v-if="notice" role="status" class="mb-4 text-green-800">{{ notice }}</p>
    <p v-if="!profile && busy" role="status">Loading profile…</p>
    <BaseButton v-else-if="!profile" @click="load">Try again</BaseButton>
    <template v-else-if="editing">
      <p class="mb-4">
        Enter the password you want to use after saving your profile.
      </p>
      <AccountForm
        :initial="profile"
        :busy="busy"
        submit-label="Save changes"
        @submit-register="save"
      />
      <button class="mt-4 underline" :disabled="busy" @click="editing = false">
        Cancel
      </button>
    </template>
    <template v-else>
      <dl class="mb-6">
        <dt class="font-semibold">Name</dt>
        <dd>{{ profile.firstName }} {{ profile.lastName }}</dd>
        <dt class="mt-3 font-semibold">Email</dt>
        <dd>{{ profile.email }}</dd>
      </dl>
      <BaseButton
        :disabled="busy"
        @click="
          editing = true;
          notice = '';
          error = '';
        "
        >Edit profile</BaseButton
      >
      <button
        class="ml-4 text-red-700 underline"
        :disabled="busy"
        @click="remove"
      >
        Delete account
      </button>
    </template>
  </section>
</template>
<script setup>
import errorMessage from "@/utils/errorMessages";
import { ref, onMounted } from "vue";

import BaseButton from "@/components/atoms/BaseButton.vue";
import AccountForm from "@/components/organisms/AccountForm.vue";
import { accountRequest, logout, session } from "@/services/account";

const path = "/users/" + encodeURIComponent(session.value.userId);
const profile = ref(null);
const editing = ref(false);
const busy = ref(false);
const error = ref("");
const notice = ref("");
async function run(action) {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  notice.value = "";
  try {
    await action();
  } catch (cause) {
    error.value = errorMessage(cause);
  } finally {
    busy.value = false;
  }
}
function load() {
  return run(async () => {
    profile.value = await accountRequest("get", path);
  });
}
function save(data) {
  return run(async () => {
    profile.value = await accountRequest("put", path, data);
    editing.value = false;
    notice.value = "Profile updated.";
  });
}
function remove() {
  if (!window.confirm("Permanently delete your account and its reservations?"))
    return;
  return run(async () => {
    await accountRequest("delete", path);
    logout();
  });
}
onMounted(load);
</script>
