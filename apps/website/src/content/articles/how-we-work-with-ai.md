---
title: "How we work with AI: notes from a Cebu mapping lab"
description: Six people from Cebu’s tech community mapped how they really build software with AI. Here are their seven workflows and what they have in common.
author: Dorell James
date: 2026-12-29
shareImage: ../../assets/home/how-we-work-with-ai.jpg
---

> Our group chat at Reactions v2 is filled with nothing but people sharing their workflows, what’s new, what they’re trying, and so many more re AI. But there’s one thing that gets me curious about and that’s how others are using AI in their daily lives, work, etc.
>
> And this led me to create this online event.
>
> — Dorell James, JS Cebu lead

AI now has a place in every workflow people mapped, and in every finished one a person still has a say before the work ships. That is what stands out from “How we work with AI”, a Cebu community mapping lab where people drew how they really build software, step by step, on a shared Excalidraw board.

Six people put their names to seven workflows. They use different tools and work in different settings, from solo projects to teams with their own QA and DevOps.

![The main part of the Excalidraw board: instructions and blank templates on the left, completed workflows and skill notes on the right](../../assets/articles/how-we-work-with-ai/00-whole-board.png)

## How the lab worked

Everyone started from a template: solo builder, team workflow, or custom AI workflow. The board asked for five things:

1. Pick and duplicate a template.
2. Draw your real workflow.
3. Mark each step as human, AI or automation.
4. Circle the decision gates and the friction.
5. Share one surprise and one possible improvement.

One ground rule kept it safe to share: use generalized examples, with no company secrets, customer data or confidential implementation details.

![The board's five instructions and its colour legend](../../assets/articles/how-we-work-with-ai/01-instructions.png)

The legend explains the colours in the captures below: blue for human, purple for AI-assisted, green for automated and orange for an approval or decision. Several people left their cards uncoloured.

## Seven workflows, step by step

### Dorell: Cebby

![Dorell's Cebby workflow in seven steps, from GitHub issue to deploy](../../assets/articles/how-we-work-with-ai/02-dorell-cebby.png)

Work on Cebby starts as a GitHub issue. Dorell plans the details with Claude, then Claude builds using the superpowers skill while Dorell iterates. After local browser checks and tests, Codex reviews the pull request and Claude fixes what it finds, sometimes over several rounds.

Dorell then inspects the pull request and a live preview. Merging deploys the change to Cloudflare Pages.

### Dorell: JS Cebu

![Dorell's JS Cebu workflow, with Symphony at the implement step](../../assets/articles/how-we-work-with-ai/03-dorell-jscebu.png)

The JS Cebu workflow has the same shape with more automation in the middle. Planning happens locally with Claude or Codex, and Symphony handles the implementation. Codex reviews each pull request automatically once it is created. Dorell tests locally and makes the final call from the pull request and live preview.

### Ariel: a team with a junior developer agent

![Ariel's team workflow, from Asana request to DevOps release](../../assets/articles/how-we-work-with-ai/04-ariel.png)

Ariel, who uses Cursor and Claude Code, gets work from teammates or clients through Asana. Ariel decides the priorities, helped by a skill that sorts the tasks over MCP. Simple UI tasks automatically trigger a junior developer agent, and Ariel takes the complex ones.

A QA agent runs app, mobile and MCP tests after each cycle of bug fixing. A human QA person also tests and reviews, and the DevOps team handles the release.

### Safe: still learning, already started

![Safe's solo builder workflow, ending with a Netlify release](../../assets/articles/how-we-work-with-ai/05-safe.png)

Safe picks the bug or issue to fix, then uses AI to plan and to generate both frontend and backend code. The planning advice on the card is practical: identify the limits and be specific with the prompt. AI review helps identify bugs, manual review is a must, and Netlify handles the release.

Under pain point, Safe wrote “Still learning but started already”.

### Enso: brainstorm in ChatGPT, build in Cursor

![Enso's workflow using ChatGPT and Cursor, with manual review](../../assets/articles/how-we-work-with-ai/06-enso.png)

Enso starts from a brief, brainstorms solutions with ChatGPT, then plans and builds in Cursor. From there the work is by hand: Enso tests it, reviews it manually and pushes it with Git once it looks okay.

### Jov: one AI tool through the middle

![Jov's team workflow, with Kiro in four consecutive steps](../../assets/articles/how-we-work-with-ai/07-jov.png)

Jov’s team assigns work in Jira. Kiro’s command-line tool then covers four steps in a row: planning, implementing, verifying locally and AI review. Jov checks the draft pull request, and an approved pull request releases the work.

### Jesray: several models, one person deciding

![Jesray's workflow combining Claude, DeepSeek and sub-agents](../../assets/articles/how-we-work-with-ai/08-jesray.png)

Jesray, who signed the card “Homeless Claude”, brainstorms with the team, the client and AI. Planning uses Claude’s plan mode, Microsoft Planner and a “second brain”. Implementation combines Claude Code, the DeepSeek API, sub-agents and security skills.

DeepSeek helps with review, but manual review and monkey testing are still a must. Merging triggers CI and a Sitehost build. Jesray’s pain points are CI and design, specifically avoiding AI slop.

## What the workflows have in common

- **People keep the final say.** The tools differ, but all seven workflows include a human check before release.
- **AI reaches past writing code.** It helps plan in most of the workflows and helps review in most of them too. Ariel also uses it to sort tasks.
- **Mixing tools is normal.** Dorell has Codex review what Claude builds. Enso moves from ChatGPT to Cursor. Jesray pairs Claude with DeepSeek. Jov is the exception, with one tool across four steps.
- **The amount of automation varies widely.** Enso tests, reviews and pushes by hand, while Ariel’s simple tasks go to an agent automatically.

## Skills people recommended

The group also listed favourite skills: superpowers (including in ChatGPT), ponytail, rtk and Cloudflare’s security audit skill. Superpowers came with a caution that it leaves behind files someone has to maintain.

Three topics sit beside that list: design (“Talk with Karl”), security (“Talk with Jhury”) and project sharing.

![Loose notes on the board listing skills, topics and people to talk with](../../assets/articles/how-we-work-with-ai/09-skills.png)

## Still open

The board ends with a Community Synthesis section that nobody has filled in yet. It asks what is working, where we are stuck, which decisions stay human and what to try next. The cards also leave “Next automation to try” blank, which makes it a good first question for the next session.

![The empty Community Synthesis section with its four prompts](../../assets/articles/how-we-work-with-ai/10-synthesis.png)
