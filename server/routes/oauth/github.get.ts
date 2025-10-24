export default defineOAuthGitHubEventHandler({
    config: {
      emailRequired: true
    },
    async onSuccess(event, { user }) {

      console.log('this.from user: ', user);
      

        // set the user to set in db
        await setUserSession(event, {
            user: {
                id: user.id,
                name: user.name,
            }
        })
      return sendRedirect(event, '/')
    },
    // Optional, will return a json error and 401 status code by default
    onError(event, error) {
      console.error('GitHub OAuth error:', error)
      return sendRedirect(event, '/')
    },
  })
  