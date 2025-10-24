<script lang="ts" setup>
definePageMeta({
    middleware: ['auth']
})

const session = useUserSession()

</script>

<template>
    <div class="p-10">
        <h1 class="text-3xl text-center font-bold">
            Hello {{ session.user.value!.name }}
        </h1>
    </div>
</template>