# Publishing Geek to Me

The source of truth is `src/`, not the checked-in legacy `docs/` build. The **Publish verified Geek to Me** workflow runs the test suite, generates static output and deploys the exact artifact on main. It does not rewrite generated assets in git or commit using a bot token.

One-time setup: in [repository Settings → Pages](https://github.com/Svyable/geek-to-me/settings/pages), choose **GitHub Actions** as the publishing source. If this is not configured, deployment may fail but the existing public site is not overwritten. Once configured, manually run the workflow from main or push a verified merge to main. No custom domain or hosting provider change is required.

Review the deployment URL and environment in the workflow run. Build success alone is not proof that the site is live. For a rollback, revert the relevant source commit and let the workflow test and deploy it.

Official reference: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
