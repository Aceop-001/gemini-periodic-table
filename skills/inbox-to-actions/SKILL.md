---
name: inbox-to-actions
description: Turn a batch of notes or messages into a deduplicated task list.
---

# Inbox to actions

1. Read each provided item separately. Extract explicit actions, owners, due dates and a short source reference.
2. Merge duplicate actions and flag conflicting dates. Leave missing fields unassigned.
3. Return a table grouped by owner, followed by open questions. Keep source references and do not send messages or create calendar events.
