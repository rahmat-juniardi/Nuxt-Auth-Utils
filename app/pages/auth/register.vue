<script lang="ts" setup>
import type { FormSubmitEvent } from '@nuxt/ui'
import { z } from 'zod/v4'

const schema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters long'),
    passwordConfirm: z.string().check((data) => {
        if (data.value.password !== data.value.passwordConfirm) {
            data.issues.push({
                code: 'custom',
                path: ['passwordConfirm'],
                message: 'Password do not match',
                input: data.value.passwordConfirm
            })
        }
    })
})

type Schema = z.output<typeof schema>

const state = reactive({
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
})

const toast = useToast();
const loading = ref(false);
// const session = useUserSession();

async function onRegister(event: FormSubmitEvent<Schema>) {
    try {
        const response = await $fetch('/api/auth/register', {
            method: "POST",
            body: {
                name: event.data.name,
                email: event.data.email,
                password: event.data.password,
            }
        })

        if (!response.success) {
            throw new Error('Registration failed')
        }

        // await session.fetch();
        await navigateTo('/')
    } catch {
        toast.add({
            color: 'error',
            title: 'Failed to create account',
            description: 'Please check your details and try again'
        })
    } finally {
        loading.value = false
    }
}

</script>

<template>
    <div class="max-w-[400px] mx-auto">
        <h1 class="text-2xl font-bold text-center my-4">Register</h1>
        <UForm class="space-y-3" :schema :state @submit="onRegister">
            <UFormField name="name" label="Name">
                <UInput v-model="state.name" class="w-full" placeholder="Enter your name" required/>
            </UFormField>
            <UFormField name="email" label="Email">
                <UInput v-model="state.email" class="w-full" type="email" placeholder="Enter your email" required/>
            </UFormField>
            <UFormField name="password" label="Password">
                <UInput v-model="state.password" class="w-full" type="password" placeholder="Enter your password" required />
            </UFormField>
            <UFormField name="passwordConfirm" label="Confirm Password">
                <UInput v-model="state.passwordConfirm" class="w-full" type="password" placeholder="Confirm your password" required />
            </UFormField>

            <UButton type="submit" :loading>
                Login
            </UButton>
        </UForm>
    </div>
</template>