---
slug: why-julian-vault-never-saves-your-key-to-disk
title: "Why Julian Vault Never Saves Your Vault Key to Disk"
authors: [tyler]
tags: [julian-suite, privacy, security, engineering]
---

When you close Julian Vault and reopen it, you land on the lock screen.
There is no "keep me unlocked forever" toggle, and no silent restore of
your session after a restart. That can feel slightly less convenient than
apps that stay open across reboots, and it is completely deliberate.

A password manager holds the keys to everything else you care about. The
moment it writes an unwrapped vault key to disk to save you a few seconds
of typing, the security model changes from "encrypted at rest" to
"obfuscated until someone reads the right file." In Julian Vault, the
unwrapped vault key never touches disk at all.

<!-- truncate -->

## The master password is not the vault key

Before talking about where the key lives, it helps to separate two things
that are easy to conflate. Your master password does not directly encrypt
your logins, notes, and cards.

Instead, Julian Vault generates a random AES-256 vault key for your data.
That vault key is wrapped with an asymmetric key pair, and the private key
is wrapped with a key derived from your master password. The payoff is
practical: changing your master password means re-wrapping one key instead
of decrypting and re-encrypting every item in your vault, and the server
only ever sees wrapped ciphertext it cannot open.

## Memory-only means locking on restart

Once you unlock Julian Vault, the unwrapped vault key lives strictly in
memory. It is never written to `localStorage`, app preferences, or a local
file. When the app exits or the browser closes, the operating system
reclaims that memory and the key is gone.

Everything that does sit at rest on your device — your vault items and the
wrapped key bundle — is ciphertext. If someone copies files off a machine
or inspects a browser profile after the fact, there is no raw key sitting
next to the encrypted database waiting to be picked up.

## Making a locked vault livable without cheating

Strict security rules fail if they push people into bad habits, like
picking a weak master password because they are tired of typing it. So the
goal is not to make unlocking painful; it is to build convenience paths
that preserve the same boundary.

On mobile, biometric unlock leans on the operating system's hardware-backed
enclave rather than mirroring secrets into web storage. For people who want
a faster unlock without biometrics, Julian Vault supports a PIN — and the
PIN itself is never stored or hashed anywhere. Entering a PIN derives a
temporary key-encryption key that wraps the vault key using authenticated
encryption. On unlock, the authentication tag verifies whether the PIN was
right, and five wrong guesses destroy the wrapped copy so the vault falls
back to your master password.

## Browser extensions have their own rules

Browser extensions are where "memory-only" gets tested the hardest. A
Manifest V3 extension popup closes the instant you click away from it, and
background service workers recycle constantly. Asking someone to re-type
their master password every time they reopen the popup to copy a login
would make autofill unusable.

The answer is still not disk storage. While the browser is running, the
extension mirrors the unlocked key in `chrome.storage.session` — a
memory-only store that survives popup closes and service-worker restarts
but disappears completely when the browser quits. You get smooth autofill
during a session, and the same clean slate the moment the browser shuts
down.

## Storage-blind all the way through

Keeping the key off disk pairs with how Julian Vault handles storage and
sync. Your device is the primary store, so the entire vault works offline
without needing a server at all. When you turn on cloud sync, every item is
encrypted on your device before it leaves, and the backend schema has no
column that can even hold plaintext credentials.

That way, both halves of the promise hold together: the server cannot read
your vault because it never gets plaintext or keys, and a cold disk on your
own device cannot hand over your vault because the unwrapped key was never
written there in the first place.

## The takeaway

Convenience features are easy to bolt on when you are willing to leave a
secret on disk and hope nobody looks. Building Julian Vault around a
memory-only vault key — with hardware enclaves, self-destructing PIN wraps,
and session-only extension storage carrying the ergonomics — takes more
up-front care, but it keeps the lock screen honest. When the vault says it
is locked, it actually is.
