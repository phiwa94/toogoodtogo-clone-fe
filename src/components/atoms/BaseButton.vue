<template>
  <!-- grey and not clickable while disabled -->
  <button
    :type="type"
    :disabled="disabled"
    class="rounded px-4 py-2 font-semibold text-white"
    :class="
      disabled
        ? 'cursor-not-allowed bg-gray-500'
        : 'bg-green-700 hover:bg-green-800'
    "
  >
    <!-- button text -->
    <slot />
  </button>
</template>

<script>
// simple button
export default {
  name: "BaseButton",
  props: {
    // "button" or "submit"
    type: {
      type: String,
      default: "button",
    },
    // true = button can not be clicked (e.g. while sending a form)
    disabled: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
