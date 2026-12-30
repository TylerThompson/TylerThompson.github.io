---
slug: syncing-2fa-without-trusting-a-server
title: "Syncing Two-Factor Codes Without Trusting a Server"
authors: [tyler]
tags: [julian-suite, privacy, security, engineering]
---

Most two-factor authenticator apps push you into an uncomfortable trade.
Either your TOTP seeds stay locked on a single phone — which works great
until you drop it in a lake — or you sign into a cloud account and hand
your seeds to someone else's server so they can show up on your next
device.

Neither option feels right for the codes meant to protect every other
account you own. When I built Julian Auth, I wanted multi-device sync to
feel ordinary without ever letting a server see a plaintext seed — or
requiring a server at all if you would rather not use one.

<!-- truncate -->

## Local-first by default

Julian Auth starts with a local encrypted vault on your device. You do not
need an account to add a QR code, generate six- or eight-digit TOTP codes,
or organize accounts into folders. Every secret is encrypted on the device
with AES-GCM using a key derived from your vault password, and plaintext
secrets only live in memory while the vault is unlocked.

Treating the local vault as the source of truth keeps the blast radius
small. Even if you never turn on sync, you can export the entire vault as a
password-protected backup file and move it yourself whenever you change
devices.

## Storage-blind cloud sync

When you do want cloud sync across a phone, desktop, and browser, the
backend is designed to be storage-blind. Before anything leaves your
device, Julian Auth packs each account into a single encrypted bundle — not
just the TOTP secret, but the issuer, account name, algorithm parameters,
folder assignment, and display order.

The server only ever sees opaque ciphertext blobs, item IDs, and timestamps
for last-write-wins merging. There is no column in the database that can
hold a plaintext seed, and the server cannot even tell whether you have a
GitHub login or a bank account in your vault. It relays bytes it cannot
open, and nothing else.

## Peer-to-peer sync over your own network

Cloud sync is convenient, but plenty of people who care about 2FA do not
want an account or a relay server involved at all. So Julian Auth treats
local-network sync as a first-class path rather than an afterthought.

Two devices on the same network can pair by scanning a QR code or pasting a
pairing payload, then connect directly over a WebRTC DataChannel or a
native TCP socket. During the handshake, both sides exchange ephemeral
ECDH P-256 public keys and derive a session key bound to both devices'
nonces. Sync items are sealed under that session key on the wire, then
decrypted on the receiving device and re-encrypted under its own local
vault key.

That last detail solves an annoying real-world problem: two devices that
started with completely independent local vaults — different passwords,
different salts, different derived keys — can still merge cleanly without
either device having to re-key its database. Once paired, native builds
store the peer credentials sealed under the vault key so they can
auto-sync over the LAN without making you scan a QR code every time.

## Keeping sensitive codes on one device

Sync does not have to be all or nothing. Some two-factor tokens belong on
your phone and nowhere else — a root cloud account, a hardware recovery
backup, or a work login you only ever approve from one device.

Julian Auth lets you mark an individual account or an entire folder as
local-only. Anything with that flag is skipped during export for both
cloud sync and LAN sync. You get the convenience of syncing your everyday
logins across devices while drawing a hard line around the few codes that
should never leave one machine.

## The takeaway

Two-factor authentication exists so a single compromise is not enough to
take over your accounts. Syncing those codes should not quietly weaken the
very boundary they are there to enforce. By keeping the vault local-first,
encrypting the entire account bundle before it touches a sync server, and
supporting direct device-to-device LAN sync with no server in the middle,
Julian Auth lets you carry your codes across devices without giving up
custody of the seeds.
