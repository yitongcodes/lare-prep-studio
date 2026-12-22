# LARE Prep Studio

Bilingual landscape architecture study app. The 16-week calendar includes reading, timed practice, weekly recall and notes. The guest version has 600 exercises and uses browser storage. Select the personal study room to sign in and use the owner's private cloud data and progress.

The AI Builders container serves the application, the guest library and the versioned application script used by the authenticated study room. A separate private service handles identity, personal material and persistent storage. No personal questions, study records or service credentials are required in this repository. The owner-only service verifies the script version before use.

Serve the docs directory locally with Python's http.server. GitHub Pages serves main from /docs. The Docker image listens on PORT, with 8000 as the default. Use /health to check the deployment.

This independent study tool has no affiliation with CLARB or ASLA.
