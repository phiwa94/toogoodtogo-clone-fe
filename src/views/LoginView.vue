<template>
  <div class="mx-auto max-w-md">
    <h1 class="mb-4 text-3xl font-bold">Log in</h1>

    <p v-if="error" role="alert" class="mb-4 text-red-700">{{ error }}</p>
    <p v-if="$route.query.registered === '1'" role="status" class="mb-4">
      Account created. Log in to view your profile.
    </p>
    <LoginForm :busy="busy" @submit-login="submit" />

    <p class="mt-4">
      No account yet?
      <router-link to="/register" class="text-green-800 underline">
        Register
      </router-link>
    </p>
  </div>
</template>

<script setup>
import errorMessage from "@/utils/errorMessages";
import { ref } from "vue";
import { useRouter } from "vue-router";
import LoginForm from "@/components/organisms/LoginForm.vue";
import { login } from "@/services/account";
const router = useRouter();
const busy = ref(false);
const error = ref("");
async function submit(data) {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  try {
    await login(data.email, data.password);
    await router.replace({ name: "profile" });
  } catch (cause) {
    error.value = errorMessage(cause);
  } finally {
    busy.value = false;
  }
}
</script>
