<template>
  <section>
    <h1 class="mb-4 text-3xl font-bold">Users</h1>
    <p v-if="error" role="alert" class="text-red-700">{{ error }}</p>
    <p v-else-if="!users" role="status">Loading users…</p>
    <p v-else-if="!users.length">No users found.</p>
    <ul v-else class="divide-y">
      <li v-for="user in users" :key="user.id" class="py-2">
        <strong>{{ user.firstName }} {{ user.lastName }}</strong> ·
        {{ user.email }}
      </li>
    </ul>
  </section>
</template>
<script setup>
import errorMessage from "@/utils/errorMessages";
import { ref, onMounted } from "vue";
import { accountRequest } from "@/services/account";
const users = ref(null);
const error = ref("");
onMounted(async () => {
  try {
    users.value = await accountRequest("get", "/users");
  } catch (cause) {
    error.value = errorMessage(cause);
  }
});
</script>
