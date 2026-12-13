<template>
  <!-- grey background over the whole page -->
  <div class="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
    <!-- white box in the middle -->
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="error-modal-title"
      aria-describedby="error-modal-message"
      class="w-full max-w-md rounded bg-white p-6 shadow-lg"
    >
      <h2 id="error-modal-title" class="mb-2 text-xl font-bold text-red-700">
        {{ title }}
      </h2>

      <p id="error-modal-message" class="mb-4">{{ message }}</p>

      <!-- tell the parent that the modal should be closed -->
      <BaseButton @click="$emit('close-modal')">Close</BaseButton>
    </div>
  </div>
</template>

<script>
import BaseButton from "@/components/atoms/BaseButton.vue";

// modal for error messages
// the parent decides with v-if when the modal is shown
// example:
// <ErrorModal
//   v-if="errorMessage !== ''"
//   :message="errorMessage"
//   @close-modal="closeErrorModal"
// />
export default {
  name: "ErrorModal",
  components: {
    BaseButton,
  },
  props: {
    title: {
      type: String,
      default: "Something went wrong",
    },
    // the error message for the user
    message: {
      type: String,
      required: true,
    },
  },
  emits: ["close-modal"],
};
</script>
