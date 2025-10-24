<script lang="ts" setup>
import type { FormSubmitEvent } from '@nuxt/ui'
import { z } from 'zod/v4'

const schema = z.object({
    email: z.email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters long'),
})

type Schema = z.output<typeof schema>

const state = reactive({
    email: '',
    password: '',
})

const toast = useToast();
const loading = ref(false);
const session = useUserSession()

async function onLogin(event: FormSubmitEvent<Schema>) {
    try {
        const response = await $fetch('/api/auth/login', {
            method: "POST",
            body: {
                email: event.data.email,
                password: event.data.password
            }
        })

        if (!response.success) {
            throw new Error('Login failed')
        }

        await navigateTo('/')
    } catch {
        toast.add({
            color: 'error',
            title: 'Failed to login',
            description: 'Please check your email and password and try again.'
        })
    }
}

</script>

<template>
    <div class="max-w-[400px] mx-auto">
        <h1 class="text-2xl font-bold text-center my-4">Login</h1>
        <UForm class="space-y-3" :schema :state @submit="onLogin">
            <UFormField name="email" label="Email">
                <UInput v-model="state.email" class="w-full" type="email" placeholder="Enter your email" required/>
            </UFormField>
            <UFormField name="password" label="Password">
                <UInput v-model="state.password" class="w-full" type="password" placeholder="Enter your password" required />
            </UFormField>

            <UButton leading-icon="ph:github-logo-duotone" to="/oauth/github">
                Login with GitHub
            </UButton>

            <p>OR</p>

            <UButton type="submit">
                Login
            </UButton>
        </UForm>
    </div>
</template>