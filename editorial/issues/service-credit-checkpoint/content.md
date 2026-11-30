A customer opens a support ticket on 30 November. The problem gets fixed. The CSM puts the outage on the agenda for the 16 December account review.

Good follow-up. A day late.

That’s a hypothetical, but the dates come from a real process. Atlassian’s published support guide for eligible production apps on Premium and Enterprise calls for a technical request during the incident and a separate compensation request by the 15th of the following month. A customer could do everything Support asks to get the service back and still miss the second step. Whether the outage qualifies for a credit is a separate question. [Atlassian’s support guide](https://support.atlassian.com/subscriptions-and-billing/docs/service-level-agreement-for-atlassian-cloud-products/) and [published service level agreement](https://www.atlassian.com/legal/sla)

Now put yourself on the vendor side. You know there’s a separate process. The customer thinks their ticket took care of it. There’s no renewal negotiation in progress and nobody has asked for money.

Would you tell them?

## Would we chase this deadline as hard as a price increase?

A price change gets a date, an owner and a reminder. If the account owner forgets, somebody from Finance asks what happened. Give a customer a deadline that could reduce their next invoice and see whether it gets the same treatment.

I’d make that a test of how a CS team operates. **When a customer may have a time-limited route to a service credit, the vendor’s CSM should make sure the right customer contact knows how to use it while they still can.** If the customer has to ask whether there’s a form or wait for a QBR to hear about it, the vendor has made silence part of the process.

Part of the discomfort here is that CS is often asked to protect the number. Reminding someone about a deadline can prompt a claim that otherwise wouldn’t have been filed. The eventual credit can be a real cost. Slack disclosed that it provided around US$8.2 million in credits to paid customers in connection with availability issues affecting certain organisations during the quarter ended 31 July 2019. That’s one company’s historical disclosure, and it tells us nothing about how those claims were initiated. It does make the dollars behind the policy a little less abstract. [Slack’s SEC filing](https://www.sec.gov/Archives/edgar/data/1764925/000176492519000482/a10311910-q.htm)

That’s exactly why I’d want a written rule. Otherwise the CSM who says something has to defend a decision the CSM who says nothing never has to make out loud.

## Give the customer the route while the facts are being checked

Finance has a fair objection. An outage notice can go out before anyone knows whether this account, product or period qualifies. The official measurement may use a monthly window. A reseller may own part of the process. A well-meaning CSM who says “you’re owed a credit” can create a second problem before the first one is understood.

Agree the wording with Billing and whoever interprets the contract. Then give CS a way to share the verified filing route and cutoff before the decision on eligibility comes back. If you need a final root-cause report to do the calculation, ask what the customer can submit in the meantime. Let the contract owner verify any required evidence or prerequisites. If the route itself is unclear, escalate it that day and set the next check with enough time for the customer to act.

Different contracts can give the vendor different jobs. AWS’s published EC2 terms have a customer submission route with an outer deadline at the end of the second billing cycle after the incident. Vorboss’s January 2024 service guarantee describes a provider-led effort to identify qualifying outages and issue credits, alongside a separate customer claims route. Check the terms that govern this account, including the plan, product and purchase channel, before you put a date in front of anybody. [Amazon Compute SLA](https://aws.amazon.com/compute/sla/) and [Vorboss’s January 2024 service guarantee](https://vorboss.com/legal/service-guarantee-0124)

Once the route and filing requirements are confirmed, a CSM can use wording the company has agreed.

> A quick follow-up on [incident reference]. Your [authorised role] can request a service credit review through [verified route]. The deadline is [verified cutoff, including the time zone if specified]. Use [ticket number] and include [required details]. The review will determine whether a credit applies. If someone else on your team owns billing for this service, I can send them the details directly.

The person who spent Monday on the incident bridge might have no permission to submit a claim. Find the person who does. Put the link and the deadline in the same message. A postmortem to the technical team can be excellent and still leave the billing admin with nothing they can act on.

## Put one checkpoint into the incident handoff

Start with one recent incident and one potentially affected account. Put this on the existing handoff, where the incident lead and account owner can both see it.

1. **Work from the affected-account list.** Ask Support for the incident ID, the affected service and timeframe, and the account impact it can confirm. Check for any notice or filing requirement that starts during the incident. Don’t wait for restoration to find out whether there was something someone needed to do before it.
2. **Ask the person who owns the terms for a route and a cutoff.** Record whether the customer files, the provider handles it or a reseller is involved. Get the applicable cutoff and any prerequisites from the owner. If the terms are unclear, get the review moving and give it a time, even if the final amount is weeks away.
3. **Give CS a named person to notify.** Where the customer needs to act, send the approved note to the contact who can actually file. Record who was told and when. Apply the same rule to accounts in the same position. A bigger renewal or a louder escalation shouldn’t decide who gets the reminder.
4. **Keep a next date until the review has somewhere to go.** Record that the customer was notified, or that a named provider-side owner is taking the next step. If contract review determines no route applies, record who confirmed that and why. Once a review is underway, Billing owns the decision and any invoice adjustment. CS can make sure the update reaches the customer.

Restoring service and answering the credit question are both part of recovery. They can have different owners and finish on different days. The incident can close on the engineering side while the commercial follow-up stays open. The customer can also decide to do nothing after you tell them. That’s their decision to make.

## What I’d measure

For the next incident, ask **how many accounts that needed to act received a usable notice before the cutoff?** A usable notice reaches the authorised contact and gives them a route, a deadline and the details they need to file. Use the verified affected-account list and the applicable terms to decide which accounts belong in that count. Keep unresolved cases visible with their next check, and review late notices with the incident owner. Count the notices even when no one files and when a claim is later declined.

That measure gives CS something it can own. Counting the dollars in credits would tell a different story. So would counting how many clients complained. Both can go down while the team gets worse at making sure people know what to do.

Take one recent incident where a credit question could still be open. Hand the record to an account owner who wasn’t in the incident channel. Can they tell who needs to act, where they go and how much time they have? If they have to chase three people to answer it, you’ve found next week’s work.

[Download the one-page Service Credit Checkpoint](https://churnisdead.com/pdfs/Service_Credit_Checkpoint_ChurnIsDead.pdf) and run that one incident through it.

## Sources and methodology

- [Atlassian’s customer instructions](https://support.atlassian.com/subscriptions-and-billing/docs/service-level-agreement-for-atlassian-cloud-products/) describe separate support and compensation requests, qualifying roles and plan limits. [Section 2 of Atlassian’s published SLA](https://www.atlassian.com/legal/sla) states the claim window, validation and credit terms. The opening applies those published dates in a fictional example.
- [Amazon Compute SLA](https://aws.amazon.com/compute/sla/) gives a different EC2 claims deadline. [Vorboss’s January 2024 service guarantee](https://vorboss.com/legal/service-guarantee-0124), section 4, describes provider-led identification and a separate customer claims process. Both illustrate how responsibility and timing can vary.
- [Slack’s Form 10-Q filed in 2019](https://www.sec.gov/Archives/edgar/data/1764925/000176492519000482/a10311910-q.htm) discloses historical credits for availability issues. The figure describes credits provided, with no inference about claim behaviour or likely amounts elsewhere.

The checkpoint is a proposed CS operating practice. Eligibility, timing and authority come from the terms that apply to the specific customer and the people responsible for interpreting them.
