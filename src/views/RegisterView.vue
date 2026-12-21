<template>
  <div class="mx-auto max-w-md">
    <h1 class="mb-4 text-3xl font-bold">Create an account</h1>

    <p v-if="error" role="alert" class="mb-4 text-red-700">{{ error }}</p>
    <AccountForm :busy="busy" @submit-register="submit" />

    <p class="mt-4">
      Already have an account?
      <router-link to="/login" class="text-green-800 underline">
        Log in
      </router-link>
    </p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import AccountForm from "@/components/organisms/AccountForm.vue";
import { register, errorMessage } from "@/services/account";
const router = useRouter();
const busy = ref(false);
const error = ref("");
async function submit(data) {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  try {
    await register(data);
    await router.replace({ name: "login", query: { registered: "1" } });
  } catch (cause) {
    error.value = errorMessage(cause);
  } finally {
    busy.value = false;
  }
}
</script>
