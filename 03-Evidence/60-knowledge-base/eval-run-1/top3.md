# Top 3 per query (all-MiniLM-L6-v2, 40 tickets indexed)

## Q1: "my remote access keeps cutting out and I have to reconnect all the time" (relevant area: vpn)

| # | Ticket | Area | Score | Resolution |
|---|---|---|---|---|
| 1 | VPN disconnects every 30 minutes | vpn | 0.583 | Updated the VPN client to 5.2; the old version had a keep-alive bug. |
| 2 | Wireless drops when moving between floors | wifi | 0.345 | Updated the wireless adapter driver to fix roaming. |
| 3 | VPN login says password wrong | account | 0.318 | VPN used the old password from the keychain; updated the saved password. |

Automatic area check: top-1 yes, in top 3 yes. Latency 21.3 ms (embed;dur=18.1, search;dur=0.7, db;dur=0.8).

## Q2: "paper stuck in the copier again" (relevant area: printer)

| # | Ticket | Area | Score | Resolution |
|---|---|---|---|---|
| 1 | Printer on floor 2 jams constantly | printer | 0.608 | Replaced the worn pickup roller in tray 2. |
| 2 | Printer prints faded pages | printer | 0.508 | Replaced the toner cartridge and ran the cleaning cycle. |
| 3 | Print jobs stay in the queue | printer | 0.429 | Restarted the print spooler on the print server and cleared stuck jobs. |

Automatic area check: top-1 yes, in top 3 yes. Latency 21.2 ms (embed;dur=18.0, search;dur=0.6, db;dur=0.9).

## Q3: "I changed my password and now I am locked out" (relevant area: account)

| # | Ticket | Area | Score | Resolution |
|---|---|---|---|---|
| 1 | Account locked after password change | account | 0.827 | Old password was saved on the phone mail app; removed it and unlocked the account. |
| 2 | Forgot my Windows password | account | 0.616 | Verified identity and reset the password; user set a new one at first login. |
| 3 | Password expired message at login | account | 0.606 | Changed the expired password at the login screen with the user. |

Automatic area check: top-1 yes, in top 3 yes. Latency 21.0 ms (embed;dur=18.0, search;dur=0.6, db;dur=0.7).

## Q4: "switched to a new mobile and the two-factor app is empty" (relevant area: mfa)

| # | Ticket | Area | Score | Resolution |
|---|---|---|---|---|
| 1 | New phone, authenticator codes missing | mfa | 0.470 | Reset the MFA registration; user enrolled the new phone. |
| 2 | MFA push notifications do not arrive | mfa | 0.299 | Notifications were disabled for the authenticator app; enabled them. |
| 3 | Desk phone has no dial tone | facilities | 0.279 | Network cable was in the wrong port; moved it to the phone port. |

Automatic area check: top-1 yes, in top 3 yes. Latency 20.9 ms (embed;dur=18.0, search;dur=0.6, db;dur=0.7).

## Q5: "no new mails are coming into my inbox" (relevant area: email)

| # | Ticket | Area | Score | Resolution |
|---|---|---|---|---|
| 1 | Outlook not receiving new emails | email | 0.718 | Mailbox was over quota; archived old mail and enabled online archive. |
| 2 | Shared mailbox not visible in Outlook | email | 0.358 | Added the shared mailbox via automapping and restarted Outlook. |
| 3 | MFA push notifications do not arrive | mfa | 0.324 | Notifications were disabled for the authenticator app; enabled them. |

Automatic area check: top-1 yes, in top 3 yes. Latency 21.1 ms (embed;dur=18.0, search;dur=0.6, db;dur=0.7).

## Q6: "second screen stays dark when plugged into the dock" (relevant area: display)

| # | Ticket | Area | Score | Resolution |
|---|---|---|---|---|
| 1 | External monitor not detected | display | 0.764 | Updated the docking station firmware and the display driver. |
| 2 | Screen flickers on docking station | display | 0.562 | Replaced the damaged DisplayPort cable. |
| 3 | Meeting room screen does not turn on | facilities | 0.297 | Replaced the remote batteries and reset the room controller. |

Automatic area check: top-1 yes, in top 3 yes. Latency 20.9 ms (embed;dur=18.0, search;dur=0.6, db;dur=0.7).

## Q7: "people in the call cannot hear me speaking" (relevant area: meetings)

| # | Ticket | Area | Score | Resolution |
|---|---|---|---|---|
| 1 | Teams microphone not working | meetings | 0.635 | Teams used the wrong input device; selected the headset microphone and allowed mic access. |
| 2 | Echo during Teams calls | meetings | 0.561 | Laptop speakers and mic picked up each other; issued a headset. |
| 3 | Desk phone has no dial tone | facilities | 0.467 | Network cable was in the wrong port; moved it to the phone port. |

Automatic area check: top-1 yes, in top 3 yes. Latency 20.8 ms (embed;dur=17.9, search;dur=0.6, db;dur=0.7).

## Q8: "notebook battery empty very quickly" (relevant area: power)

| # | Ticket | Area | Score | Resolution |
|---|---|---|---|---|
| 1 | Laptop battery drains in an hour | power | 0.735 | Battery health was 41 %; replaced the battery under warranty. |
| 2 | Laptop does not charge | power | 0.480 | Faulty USB-C charger; replaced the power adapter. |
| 3 | Laptop will not turn on | power | 0.388 | Performed a hard reset (hold power 30 s with charger connected). |

Automatic area check: top-1 yes, in top 3 yes. Latency 21.0 ms (embed;dur=18.0, search;dur=0.6, db;dur=0.7).

## Q9: "permission denied when I open a folder on the network share" (relevant area: shared-drive)

| # | Ticket | Area | Score | Resolution |
|---|---|---|---|---|
| 1 | Access denied to finance share | shared-drive | 0.618 | Added the user to the Finance-RW group after manager approval. |
| 2 | Cannot save files to team folder | shared-drive | 0.524 | User only had read rights; granted modify permission on the team folder. |
| 3 | Network drive S: missing | shared-drive | 0.417 | Drive mapping script failed; remapped S: through group policy update. |

Automatic area check: top-1 yes, in top 3 yes. Latency 21.0 ms (embed;dur=18.0, search;dur=0.6, db;dur=0.7).

## Q10: "pc got really sluggish since the latest patch" (relevant area: performance)

| # | Ticket | Area | Score | Resolution |
|---|---|---|---|---|
| 1 | Computer very slow after update | performance | 0.629 | Update was still indexing; also removed two startup programs and rebooted. |
| 2 | Wi-Fi very slow in meeting room B | wifi | 0.308 | Access point in room B was faulty; facilities replaced it. |
| 3 | Screen flickers on docking station | display | 0.260 | Replaced the damaged DisplayPort cable. |

Automatic area check: top-1 yes, in top 3 yes. Latency 21.0 ms (embed;dur=18.0, search;dur=0.6, db;dur=0.7).
