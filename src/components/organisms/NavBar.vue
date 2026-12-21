<template>
  <nav class="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
    <router-link to="/" class="text-xl font-bold">
      TooGoodToGo Clone
    </router-link>

    <ul class="flex gap-4">
      <!-- link of the current page is underlined -->
      <li>
        <router-link to="/" exact-active-class="underline">Home</router-link>
      </li>
      <li v-if="!session">
        <router-link to="/register" exact-active-class="underline">
          Register
        </router-link>
      </li>
      <li v-if="!session">
        <router-link to="/login" exact-active-class="underline">
          Login
        </router-link>
      </li>
      <li v-if="session">
        <router-link to="/profile" exact-active-class="underline"
          >My profile</router-link
        >
      </li>
      <li v-if="session?.role === 'ROLE_ADMIN'">
        <router-link to="/users" exact-active-class="underline"
          >Users</router-link
        >
      </li>
      <li v-if="session"><button @click="logout">Log out</button></li>
      <li>
        <router-link to="/help" exact-active-class="underline">
          Help
        </router-link>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { session, logout } from "@/services/account";
</script>
