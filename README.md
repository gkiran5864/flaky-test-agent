# Flaky Test Agent (starter)

A demo shop (login, products with + and - quantity, cart, checkout, confirmation), a Playwright framework and a LangGraph agent that explains failing tests.

## Setup (Node.js 22 or newer)

    npm install -D @playwright/test tsx typescript @types/node
    npm install @langchain/langgraph @langchain/core @langchain/google zod
    npx playwright install chromium

## Run

    npm run app        # open http://localhost:3000 (demo / demo123)
    npm test           # healthy tests
    npm run collect    # all tests 10 times; some failures are expected
    npm run baseline   # rules only, no AI

For the agent, copy .env.example to .env, add your key and model, then:

    npm run agent
    npm run score

Run `npm run collect` first. The HTML report and results.json are overwritten by each run.

## Limitations

The demo failures are simulated and few. The scores say nothing about real projects.
