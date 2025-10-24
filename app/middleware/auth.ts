export default defineNuxtRouteMiddleware(async () => {
    const session = useUserSession()

    console.log('route auth: ', session.user)
    if(!session.loggedIn.value) {
        await session.fetch()

        if (!session.loggedIn.value) {
            return navigateTo('/auth/login')
        }
    }

    // set user in store etc.
    // const user = session.user
})