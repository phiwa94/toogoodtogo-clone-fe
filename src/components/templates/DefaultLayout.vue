<template>
  <div class="flex min-h-screen flex-col bg-gray-50 text-gray-900">
    <header class="bg-green-800 text-white">
      <NavBar />
    </header>

    <!-- page content -->
    <main class="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
      <slot />
    </main>

    <footer class="border-t border-gray-300 px-4 py-3 text-center text-sm">
      <p>TooGoodToGo Clone</p>

      <!-- links that should be reachable from every page -->
      <ul class="mt-1 flex justify-center gap-4">
        <li>
          <router-link to="/imprint" class="underline">Imprint</router-link>
        </li>
        <li>
          <router-link to="/help" class="underline">Help</router-link>
        </li>
      </ul>
    </footer>
  </div>
</template>

<script>
import NavBar from "@/components/organisms/NavBar.vue";

// layout for every page: navbar, content, footer
export default {
  name: "DefaultLayout",
  components: {
    NavBar,
  },
};
</script>
