# Mercury screen registry — initial static baseline

Baseline: 4b03753fa43d290b0d9f03f62e054e7546fe997a. This is a provisional inventory, not an exhaustive audit. 49 entries include page families, workspace tabs, fallback, and auth transition; demo scope and nested variants require review. Each entry has pending evidence fields in `screen-registry.json`.

| ID | Route | Source | Intended roles (provisional) | Verification |
|---|---|---|---|---|
| home | / | public/app.js; public/home.js | guest, athlete | Pending |
| explore | /explore | public/live.js; public/explore.js | guest, athlete | Pending |
| listing | /listing/:id | public/live.js; public/event-detail.js | guest, athlete | Pending |
| event | /event/:id | public/live.js; public/event-detail.js | guest, athlete | Pending |
| register | /register/:id | public/live.js | athlete | Pending |
| booking | /booking/:id | public/live.js; public/my-games.js | athlete | Pending |
| my-games | /my-games | public/live.js; public/my-games.js | athlete | Pending |
| account | /account | public/live.js; public/service-ui.js | athlete, organizer | Pending |
| account-delete | /account/delete | app/account/delete/page.tsx | guest, athlete | Pending |
| community-rules | /community-rules | app/community-rules/page.tsx | guest | Pending |
| signin | /signin | app/signin/page.tsx | guest | Pending |
| signout | /signout | app/signout/page.tsx | athlete, organizer | Pending |
| auth-callback | /auth/callback | app/auth/callback/route.ts | auth transition | Pending |
| about | /about | public/app.js; public/in-play.js | guest | Pending |
| how-it-works | /how-it-works | public/live.js; public/organizer-public.js | guest | Pending |
| for-organizers | /for-organizers | public/live.js; public/organizer-public.js | guest | Pending |
| list-event | /list-event | public/live.js; public/organizer-public.js | guest | Pending |
| support | /support | public/live.js; public/service-ui.js | guest, athlete | Pending |
| privacy | /privacy | public/live.js; public/service-ui.js | guest | Pending |
| terms | /terms | public/live.js; public/service-ui.js | guest | Pending |
| admin | /admin | public/live.js; public/service-ui.js | owner | Pending |
| host | /host | public/live.js; public/organizer-workspace.js | organizer | Pending |
| host-new | /host/new | public/live.js | organizer | Pending |
| host-settings | /host/settings | public/live.js | organizer | Pending |
| host-events | /host/events | public/live.js; public/organizer-workspace.js | organizer | Pending |
| host-services | /host/services | public/live.js; public/organizer-services.js | organizer | Pending |
| host-requests | /host/requests | public/live.js; public/organizer-workspace.js | organizer | Pending |
| host-event | /host/event/:id | public/live.js; public/organizer-workspace.js | organizer | Pending |
| host-legacy | /host/:id | public/live.js | organizer | Pending |
| roster | /roster/:id | public/live.js | organizer | Pending |
| samples | /samples | public/app.js | demo; release scope pending | Pending |
| demo-booking | /demo-booking/:id | public/app.js | demo; release scope pending | Pending |
| demo-games | /demo-games | public/app.js | demo; release scope pending | Pending |
| demo-host | /demo-host | public/app.js | demo; release scope pending | Pending |
| organizer | /organizer/:id | public/app.js | legacy/demo; release scope pending | Pending |
| not-found | /* unmatched | public/app.js | guest | Pending |
| host-tab-overview | /host/event/:id?tab=overview | public/organizer-workspace.js | organizer | Pending |
| host-tab-promote | /host/event/:id?tab=promote | public/organizer-workspace.js | organizer | Pending |
| host-tab-creative | /host/event/:id?tab=creative | public/organizer-workspace.js | organizer | Pending |
| host-tab-competition | /host/event/:id?tab=competition | public/organizer-workspace.js | organizer | Pending |
| host-tab-finance | /host/event/:id?tab=finance | public/organizer-workspace.js | organizer | Pending |
| host-tab-insights | /host/event/:id?tab=insights | public/organizer-workspace.js | organizer | Pending |
| host-tab-sponsors | /host/event/:id?tab=sponsors | public/organizer-workspace.js | organizer | Pending |
| roster-eventday | /roster/:id?tab=eventday | public/organizer-workspace.js; public/live.js | organizer | Pending |
| location-dialog | interaction:#location-button | app/shell.ts; public/app.js | guest, athlete | Pending |
| action-sheet | interaction:#action-sheet | app/shell.ts; public/app.js; public/live.js | athlete, organizer | Pending |
| website-menu | interaction:.website-menu | app/shell.ts; public/app.js | guest, athlete | Pending |
| organizer-profile | interaction:.ow-profile | public/organizer-workspace.js | organizer | Pending |
| organizer-more | interaction:.ow-more | public/organizer-workspace.js | organizer | Pending |

Next: enumerate each conditional branch, modal, form, permission and transition from the source; compare direct URL and SPA navigation; assign state applicability and screenshot/test evidence. Never equate static discovery with verification.
