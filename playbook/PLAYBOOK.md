# HVAC Launch Pack

> **Open Playbook Blueprint** (v1) · [Interactive Web View](https://growthautomations.com/strategies/hvac-launch-pack) · [Install in 1 Click on a Free Growth Hub Slot](https://growthautomations.com/start?pack=hvac-launch-pack)

Built for heating and cooling shops to separate urgent no-heat/no-AC calls from planned tune-ups, follow up system replacement quotes automatically, and fill slow shoulder months with repeat seasonal maintenance.

## The 4-Lane Playbook Map

### Customer Lane

- **Homeowner sends an urgent repair or tune-up request**
  - Why: Separates same-day breakdowns from planned tune-ups and replacement quotes upfront.
  - Uses: HVAC repair and replacement request, Seasonal tune-up callback
- **Homeowner books a diagnostic or replacement estimate**
  - Why: Lets non-emergency callers lock in a convenient visit window without phone tag.
  - Uses: HVAC diagnostic or replacement estimate

### Automatic Lane

- **Every new request opens under New**
  - Why: Nothing sits buried in missed calls, texts, or a messy inbox.
  - Uses: HVAC Jobs
- **Two polite quote follow-ups send automatically**
  - Why: Wins high-value system replacements and stops immediately when the homeowner replies.
  - Uses: HVAC replacement quote follow-up

### Owner & Team Lane

- **Share clear system options and move job to Quoted**
  - Why: Starts automatic replacement follow-ups while techs stay focused on service calls.
  - Uses: Moving a job to Quoted starts HVAC follow-up
- **Complete review ask and 5.5-month seasonal recall tasks**
  - Why: Turns emergency fixes into steady spring and fall tune-up revenue.
  - Uses: Moving a job to Done starts seasonal retention checklist, Post-service review and next-season tune-up
- **Share seasonal filter, airflow, and weather-prep tips weekly**
  - Why: Builds local visibility two weeks before heatwaves and cold snaps hit.
  - Uses: Weekly posting times

## Forms

### HVAC repair and replacement request

Separates urgent breakdowns from seasonal tune-ups and replacement quotes.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Email address | `email` | email | Yes |
| Town or ZIP code | `zip_or_town` | text | Yes |
| What does your system need? | `system_need` | select | Yes |
| How urgent is this visit? | `urgency` | select | Yes |
| Helpful details about your system | `message` | textarea | Yes |

### Seasonal tune-up callback

Fast form for homeowners booking spring AC or fall heating maintenance.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Town or ZIP code | `zip_or_town` | text | Yes |
| Maintenance visit | `season_service` | select | No |

## Booking Types

- **HVAC diagnostic or replacement estimate** (45 min) — A technician checks your heating or cooling system, explains what is going on in plain English, and gives clear upfront repair or replacement options.

## Pipelines & Stages

### HVAC Jobs

| Order | Stage | Probability |
|---|---|---|
| 1 | New | 10% |
| 2 | Diagnosed | 30% |
| 3 | Quoted | 50% |
| 4 | Scheduled | 85% |
| 5 | Done | 100% |

## Automated Follow-Up Emails

### HVAC replacement quote follow-up

Day 1 and Day 5 follow-up on repair and system quotes, stopping on reply.

#### Email 1 — Day 1
**Subject:** Checking in on your HVAC options — {{businessName}}

```text
Hi {{firstName|there}},

Just checking in to make sure the repair and replacement options we sent came through clearly. Happy to explain efficiency ratings, warranty coverage, or timing in plain English.

Reply here or call {{businessPhone}} anytime.

{{businessName}}
```

#### Email 2 — Day 5
**Subject:** Still comparing heating and cooling options?

```text
Hi {{firstName|there}},

One quick final check-in on the quote from {{businessName}}. If you already got taken care of, no worries at all — and if you want to adjust options or grab an install day, reply here or call {{businessPhone}}.

{{businessName}}
{{businessPhone}}
```

## Stage Automations

- **Moving a job to Quoted starts HVAC follow-up:** At stage **Quoted**, start **HVAC replacement quote follow-up**.
- **Moving a job to Done starts seasonal retention checklist:** At stage **Done**, start **Post-service review and next-season tune-up**.

## Team Checklists

### Post-service review and next-season tune-up

| Day | Task | Details |
|---|---|---|
| Day 1 | Send direct Google review link while indoor comfort is restored | Homeowners appreciate fast heating and cooling relief most on Day 1. |
| Day 7 | Quick check-in confirming steady temperature and quiet airflow | Confirms quality work and catches thermostat programming questions early. |
| Day 165 | Next-season tune-up invite 5.5 months after service | Fills spring and fall shoulder weeks with repeat maintenance bookings. |

## Weekly Social Posting Schedule

### Weekly posting times

| Day | Time | Networks |
|---|---|---|
| Tuesday | 08:00 | facebook, linkedin |
| Thursday | 11:30 | facebook, instagram |
| Saturday | 09:30 | facebook |

## Setup Details Needed Before Launch

- **What is your heating and cooling company called?** — Shown as the sender on your follow-up emails.
- **Best phone number for urgent no-heat or no-AC calls** — Printed in your emails so customers can call instead of replying.
- **Office or mailing address** — Emails to customers must show a postal address.
- **Primary town or service hub**
- **Standard dispatch and service hours** — For example: Mon to Fri, 7 to 5.

## Launch Checklist

- [ ] **Check your business name, phone, and mailing address** — These appear on every customer follow-up email the pack sends.
- [ ] **Set up the email address your messages come from** — Automatic follow-up emails stay paused until a sending address is verified.
- [ ] **Submit your own main request form once** — Confirm the submission lands cleanly in Contacts and opens a new tracked job.
- [ ] **Read the follow-up emails and tune them to sound like you** — Follow-ups arrive turned off so nothing goes out before you review them.
- [ ] **Turn the automatic follow-up on** — Once on, moving a job to the quoted stage starts the follow-up automatically.

---

[Install **HVAC Launch Pack** in 1 click on a free Growth Hub Slot](https://growthautomations.com/start?pack=hvac-launch-pack).
