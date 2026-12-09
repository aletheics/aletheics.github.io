---
title: "Why sessions should be durable"
description: "Losing context is the most overlooked cost of a terminal agent."
date: 2026-12-02
tags: ["agents", "design"]
lang: en
translation: why-sessions-should-be-durable
---

Most terminal agents treat a session as a byproduct of the terminal process. The process ends, the session ends. That works in a demo. In a real project it keeps losing things.

What gets lost isn't the chat log. It's why you abandoned an approach yesterday, which possibilities a failing test ruled out, a guess you haven't verified yet. Too heavy to write into documentation, too valuable to throw away. These notes live in the gray space between a session and a document.

A durable session preserves that gray space. It doesn't need to be as formal as documentation, and it shouldn't be cleared like a cache. It's closer to a draft left open on the desk.

The same goes for checks in the repository. Versioning tool calls and verification results alongside the code means both the person and the agent can see what happened last time. Trust accumulates that way.

Durable sessions are what make thinking continuous.
