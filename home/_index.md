---
title: "convex-objects: Access for Convex, any sign-in"
description: "Roles, memberships, invitations, time-limited grants and an audit trail for Convex, stored in your deployment, with any sign-in provider. Swap the provider, keep the user ids, and every role, membership and grant keeps working."
layout: hextra-home
toc: false
---

<div class="co-home">

<div class="co-hero">

{{< hextra/hero-badge link="/providers/" >}}
Adapters for Clerk, WorkOS and Convex Auth&nbsp;→
{{< /hextra/hero-badge >}}

{{< hextra/hero-headline >}}
Access for Convex, any sign-in.
{{< /hextra/hero-headline >}}

<div class="co-hero-lead">

{{< hextra/hero-subtitle >}}
Roles, memberships, invitations, time-limited grants and an audit trail for Convex, stored in your deployment, with **any sign-in provider**. Swap the provider, keep the user ids, and every role, membership and grant keeps working.
{{< /hextra/hero-subtitle >}}

</div>

<div class="co-install">

```sh
bun add @sayedhfatimi/convex-objects
```

</div>

<div class="co-ctas">

{{< hextra/hero-button text="Get started" link="/get-started/" >}}
{{< hextra/hero-button text="API reference" link="/reference/" >}}

</div>

</div>

<div class="co-section">

{{< hextra/hero-section >}}
What it does
{{< /hextra/hero-section >}}

<p class="co-section-lead">One client, built with <code>defineAccess</code> from the policy you write in code. No check takes a user id: the caller comes from <code>ctx.auth</code> through your sign-in adapter (or, for API keys and workers, from a credential your server verified), and anything your policy doesn't allow is denied.</p>

{{< hextra/feature-grid >}}
  {{< hextra/feature-card
    title="Scopes and ranked roles"
    subtitle="An org, a team, a project or the whole app: each is a scope, with ranked roles. A member holds one role per scope, and the ceiling caps which roles they may give."
    link="/scopes-and-roles/"
  >}}
  {{< hextra/feature-card
    title="Any sign-in"
    subtitle="Adapters for Clerk, WorkOS and Convex Auth read the caller from the sign-in token; write your own for any other provider. Each takes an `issuers` option, so several combine with `combine`."
    link="/providers/"
  >}}
  {{< hextra/feature-card
    title="Invitations"
    subtitle="`invite` returns a single-use token once and stores only its SHA-256 hash; your app sends it, with any mailer. Bind it to a verified email, to whoever holds the link, or to your own check."
    link="/invitations/"
  >}}
  {{< hextra/feature-card
    title="Time-limited grants"
    subtitle="A role in a scope for a while, with a reason and an expiry: support access and break-glass. Opening, closing and expiry are audited, and each grant kind sets what the owner sees."
    link="/grants/"
  >}}
  {{< hextra/feature-card
    title="Audit and erasure"
    subtitle="Every change writes one audit entry, in the same mutation. Purge old entries on your own schedule, and erase a person with `redactSubject`: a pseudonym keeps the trail's shape."
    link="/audit-and-erasure/"
  >}}
  {{< hextra/feature-card
    title="Record-level rules"
    subtitle="&quot;Only the author edits this post&quot;: rules about rows, over convex-helpers' row-level security. Deny by default, per table and per operation."
    link="/record-level/"
  >}}
{{< /hextra/feature-grid >}}

</div>

<div class="co-section">

{{< hextra/hero-section >}}
What you can build
{{< /hextra/hero-section >}}

<p class="co-section-lead">Each page shows the code. The component holds roles, memberships, grants and the audit trail, and never reads your app's own tables.</p>

{{< hextra/feature-grid >}}
  {{< use-case title="Support access and break-glass" link="/grants/" >}}
A customer opens support access for a named member of your staff by invitation, with a reason and an expiry. Your staff tooling opens break-glass through the system path; with `afterClose` visibility, the owner sees it once it is closed.
  {{< /use-case >}}
  {{< use-case title="A staff app across customer orgs" link="/staff-reach/" >}}
Your support staff read every org's members and projects without joining any of them. Reach is off unless a staff role declares it, permission by permission, and a change made through it is audited as staff.
  {{< /use-case >}}
  {{< use-case title="Team invitations" link="/invitations/" >}}
Invite by email, bound to the invitee's verified email address. Or hand out a short-lived invite link, or, with a hook, let anyone with a verified email at a domain join.
  {{< /use-case >}}
  {{< use-case title="Ownership transfer with step-up" link="/ownership/" >}}
Each scope of an owned kind has exactly one owner, who can't leave or be removed. Ownership moves only by transfer to another member, and `freshWithin` refuses it unless the owner signed in or re-verified recently, where your provider supplies that time.
  {{< /use-case >}}
  {{< use-case title="API keys and workers" link="/machine-callers/" >}}
Your app verifies the key, by a hash lookup, builds a caller with `verifiedCaller` and checks through `withCaller`. Keys get an issuer of your own and hold roles like any subject, issuer-locked.
  {{< /use-case >}}
  {{< use-case title="Moving from Clerk to WorkOS" link="/providers/moving-between-providers/" >}}
Key memberships by your own user id with `resolveSubject`, read both providers' tokens with `combine` during the move, then drop the old issuer. No stored row changes.
  {{< /use-case >}}
{{< /hextra/feature-grid >}}

</div>

<div class="co-docs-cta">

{{< hextra/hero-section heading="h3" >}}
Read the docs
{{< /hextra/hero-section >}}

<p>Start with <a href="/get-started/">Get started</a>: install and mount the component, write your policy, and guard your first query. Then <a href="/scopes-and-roles/">Scopes and roles</a>, the <a href="/security/">Security model</a> and the <a href="/reference/">API reference</a>.</p>

</div>

</div>
