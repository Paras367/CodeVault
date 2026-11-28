<!-- CVX-SVELTE-003 | src/routes/contact/+page.svelte (Svelte 5) -->
<script lang="ts">
  import { enhance } from '$app/forms';
  let { form } = $props();
</script>

<form method="POST" use:enhance>
  <label>Name <input name="name" value={form?.values?.name ?? ''} /></label>
  {#if form?.errors?.name}<p role="alert">{form.errors.name[0]}</p>{/if}
  <label>Email <input name="email" type="email" value={form?.values?.email ?? ''} /></label>
  {#if form?.errors?.email}<p role="alert">{form.errors.email[0]}</p>{/if}
  <label>Message <textarea name="message"></textarea></label>
  {#if form?.errors?.message}<p role="alert">{form.errors.message[0]}</p>{/if}
  <button>Send</button>
  {#if form?.success}<p role="status">Thanks, got it!</p>{/if}
</form>
