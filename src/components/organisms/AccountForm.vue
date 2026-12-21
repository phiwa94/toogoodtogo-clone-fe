<template>
  <form novalidate @submit.prevent="submit">
    <fieldset :disabled="busy">
      <FormInput
        v-for="field in fields"
        :key="field.key"
        :id="field.key"
        v-model="form[field.key]"
        :label="field.label"
        :type="field.type || 'text'"
        :error="errors[field.key]"
        @blur="validateField(field.key)"
      />
      <BaseButton :disabled="busy" type="submit">{{ submitLabel }}</BaseButton>
    </fieldset>
  </form>
</template>

<script setup>
import { reactive, ref } from "vue";
import BaseButton from "@/components/atoms/BaseButton.vue";
import FormInput from "@/components/molecules/FormInput.vue";
import schema from "@/validation/registerSchema";

const props = defineProps({
  initial: { type: Object, default: () => ({}) },
  busy: Boolean,
  submitLabel: { type: String, default: "Register" },
});
const emit = defineEmits(["submit-register"]);
const fields = [
  { key: "firstName", label: "First name" },
  { key: "lastName", label: "Last name" },
  { key: "email", label: "Email", type: "email" },
  { key: "password", label: "Password", type: "password" },
  { key: "repeatPassword", label: "Repeat password", type: "password" },
];
const form = reactive(
  Object.fromEntries(fields.map(({ key }) => [key, props.initial[key] || ""]))
);
const errors = ref({});
async function validateField(field) {
  try {
    await schema.validateAt(field, form);
    delete errors.value[field];
  } catch (error) {
    errors.value[field] = error.message;
  }
}
async function submit() {
  errors.value = {};
  try {
    const { firstName, lastName, email, password } = await schema.validate(
      form,
      { abortEarly: false }
    );
    emit("submit-register", { firstName, lastName, email, password });
  } catch (error) {
    for (const issue of error.inner) {
      if (!errors.value[issue.path]) errors.value[issue.path] = issue.message;
    }
  }
}
</script>
