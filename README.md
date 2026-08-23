# QBR Generator

A small internal tool for a Customer Success Manager: pick an account from
the book of business in the sidebar, and it renders a Quarterly Business
Review — health score, adoption, ROI estimate, risk callout, and
suggested next steps — generated from the account's usage data.

All data in `src/data/accounts.js` is synthetic (fake companies, fake
metrics) built for demo purposes.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Project structure

```
src/
  data/accounts.js     mock account dataset
  lib/metrics.js        pure functions: health score, ROI estimate, risk tier
  components/           Sidebar, HealthPulse, RiskBadge, MetricCard, QBR
  App.jsx                wires the sidebar selection to the report view
```

## Push to GitHub + review with CodeRabbit

```bash
git init
git add .
git commit -m "Initial QBR generator"
gh repo create qbr-generator --public --source=. --push
# or: create a repo on github.com, then
#   git remote add origin <your-repo-url>
#   git branch -M main
#   git push -u origin main
```

Then install the CodeRabbit GitHub app on the repo (from
[coderabbit.ai](https://coderabbit.ai) → connect GitHub → select the repo),
open a PR (e.g. push a small follow-up change on a branch), and CodeRabbit
will leave an automated review on the PR.
