# Vendor A: Relay Queue

Last updated: 2026-11-03

Relay Queue is a hosted message queue for background jobs.

## Limits

- Maximum message size: 256 KB
- Default rate limit: 500 requests per second per project
- Message retention: 7 days

## Retries

Failed messages are retried up to 5 times with exponential backoff.
After the final attempt, the message moves to the dead-letter queue.

## Authentication

Every request must include an API key in the `Authorization` header.
Keys can be rotated at any time without downtime. Rotated keys stop
working after a 24-hour grace peroid.