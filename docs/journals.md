# Journaling Flow

TrailPulse keeps a lightweight journal that notes the date, what inspired the latest idea, and a cue for future runs. The `journalKeeper` module exports helpers in case I want to build a small UI around these entries later.

- `getLatestJournal()` returns the freshest note for quick reference.
- `listJournals()` gives a trimmed list ready to be dropped into a personal dashboard.
