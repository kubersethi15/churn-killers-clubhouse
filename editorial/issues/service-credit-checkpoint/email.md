# Subscriber email release

Approved by Kuber on 30 November 2026 for Tuesday 1 December at 18:00 Australia/Sydney (07:00 UTC), after the public website and the independent email gates pass.

**Subject** Would you tell a customer they might be owed a credit?

**Preheader** The outage is over. The customer may still have a filing deadline.

The body is the complete approved article in `content.md`, rendered by the existing `send-latest-newsletter` template. Use the primary subject variant, the canonical article and the one-page playbook.

- Article https://churnisdead.com/newsletter/service-credit-checkpoint
- Playbook https://churnisdead.com/pdfs/Service_Credit_Checkpoint_ChurnIsDead.pdf

Verify the live initial HTML, self-canonical, sitemap, RSS and PDF. Verify the production-equivalent preview, signed unsubscribe, footer, provider health, signed webhooks, suppressions and prior original-cohort completion. The unresolved 24 November distribution and production sender access must be assessed through the existing release controls.

Target this issue once through the existing per-recipient ledger. Open the production send switch only after the checks pass. Restore it to false immediately after the send window, including on error. Reconcile accepted recipients before any retry. Record counts only.
