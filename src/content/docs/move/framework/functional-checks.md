---
title: Functional Checks
description: Run cross-package tests for metadata, audio, and Party links.
---

Run `sui move test -e testnet --warnings-are-errors` in the Framework’s `functional_checks` directory with Sui 1.84.1. These are local tests. This package has no production modules or package ID.

Check that all 25 Party link formats retain their order and data, metadata edits preserve independent fields, track covers follow release order, and PCM duration rounds down to milliseconds. Follow a purchased Record through both inboxes and Player storage to check that it keeps its ID. If a check fails, compare the dependency revisions before changing your integration.

[Read the tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/functional_checks/tests)
