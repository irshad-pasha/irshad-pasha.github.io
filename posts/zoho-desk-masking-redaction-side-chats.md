---
title: Zoho Desk: limiting who sees sensitive information in a ticket
date: 2027-01-02
summary: How content masking, redaction and side chats in Zoho Desk restrict access to sensitive details, and the limits to understand before enabling them.
draft: no
---

Customers often put more into a support request than is strictly needed. A message about a failed payment may include an account number, and a request for a refund may include card details. The person handling the ticket may need that information. Others who can open the same ticket may not.

In November 2026, Zoho listed two additions to Zoho Desk that address this problem: **content masking and redaction**, and **side chats**. Both are listed from the Professional edition onwards, in all data centres.

## Masking and redaction

The two actions look similar but have different results.

- **Masking** hides selected text in a ticket thread or comment. The information remains stored, and users with the right permission can view it temporarily. It is hidden again when the ticket is refreshed or reopened.
- **Redaction** permanently erases the selected text from Zoho Desk. The ticket and the rest of the conversation remain, but the erased text cannot be recovered.

Masking therefore suits information that is still needed, such as account details during an investigation. Redaction suits information that no longer has a purpose once the matter is closed.

Masked text also stays hidden in quoted replies and forwarded messages. The audit log records who masked, viewed, unmasked or redacted content, and when.

## Side chats

A side chat is a private discussion attached to a ticket. Only invited participants can read or search it. Other agents with access to the ticket cannot open it, and customers cannot see that it exists.

This could help where a support agent needs advice from finance or engineering, but the discussion should not be visible to everyone who can open the ticket. Zoho states a limit of 25 side chats for each ticket and 25 participants in each chat.

## Limits to understand

- **Nothing is detected automatically.** A person must find the sensitive text and select it.
- **Each action covers one thread or comment.** If the same account number appears in an earlier reply or another ticket, it must be handled separately there.
- **Masking has size limits.** Each selection must contain between 3 and 150 characters, with no more than five selections at a time.
- **Side chat messages are not kept in the ticket history.** The history records only that a chat was created or deleted. An administrator of the chat can delete it permanently.

## Who may benefit

These features are most relevant to support teams that handle payments, accounts or personal information, particularly where several departments work on the same tickets. A small team in which everyone is authorised to see every detail may gain less from them.

## Before enabling them

1. Decide which departments need masking, redaction or both. Each is configured separately, department by department.
2. Review user profiles. Masking, unmasking and viewing masked content are separate permissions.
3. Give the redaction permission to few people, because the action cannot be reversed.
4. Agree when information may be erased. Some records may have to be kept, so confirm retention requirements with a qualified adviser.
5. Set a rule for side chats. A decision that affects the customer's case should also be recorded in the ticket itself.
6. Make someone responsible for checking tickets, since the software will not identify sensitive text through these features.

The controls reduce unnecessary access, but they depend on consistent use. A clear working practice matters as much as the setting.

---

*Sources, viewed on 2 January 2027: Zoho's [release notes for Zoho Desk](https://www.zoho.com/desk/release-notes.html), and its help articles on [masking and redaction](https://help.zoho.com/portal/en/kb/desk/data-administration/security-settings/articles/understanding-manual-content-masking-and-redaction-in-zoho-desk), [common questions about both](https://help.zoho.com/portal/en/kb/desk/faqs/security/articles/faqs-content-masking-and-content-redaction) and [side chats](https://help.zoho.com/portal/en/kb/desk/ticket-management/ticket-replies/articles/collaborate-privately-with-side-chats-within-a-ticket). Features, editions and availability may change. I work at V-Align Technologies, which implements Zoho products. The views expressed are my own.*
