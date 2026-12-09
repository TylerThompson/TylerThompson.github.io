---
slug: why-julian-auth-asks-you-to-type-a-number
title: "Why Julian Auth Asks You to Type a Number Instead of Tapping Approve"
authors: [tyler]
tags: [julian-suite, security, product, engineering]
---

Most push-based sign-in approvals work the same way: your phone buzzes,
a prompt says "Is this you?", and you tap Approve. It's fast, and that's
exactly the problem. A prompt you can approve without thinking is a prompt
you can approve by accident.

Julian Auth, the two-factor authenticator in the Julian Suite, takes a
different approach for approving sign-ins. The screen you're signing in
to shows a two-digit number. You type that number into Julian Auth to
approve. One small extra step changes what an approval actually proves.

<!-- truncate -->

## A tap proves you're awake, not that you're signing in

The weakness of one-tap approval isn't the cryptography. It's people.
If someone has your password and starts a sign-in, the real user gets a
prompt they didn't ask for. Sometimes they deny it. Sometimes they're
busy, or it's late, or the prompt keeps coming back, and they tap Approve
just to make it stop.

Nothing in that flow connects the approval to the screen the user is
actually looking at. The app knows a device said yes. It doesn't know
whether the person holding that device was the one trying to sign in.

## The number is the connection

Number matching closes that gap with a simple rule: the number is shown
on the sign-in screen and never sent to the phone. Julian Auth only gets
the request, not the answer.

So the only way to enter the right number is to be looking at the real
sign-in screen. If someone else started the sign-in, the user has no
number to type, and the approval can't happen by reflex. A correct entry
is evidence that the person approving and the person signing in are the
same person, looking at the same screen.

## Small friction, placed on purpose

I spend a lot of time removing friction from products. Fewer taps, fewer
screens, fewer reasons to give up. This is one of the few places where I
add it back deliberately.

The difference is where the friction lands. Typing two digits costs a
legitimate user about a second, at the exact moment they're already
paying attention. For anyone trying to trick their way past the prompt,
it removes the easiest path entirely. Security friction is worth it when
it's cheap for the right person and expensive for the wrong one.

## Making it something other apps can use

Number matching is only useful if the apps people sign in to actually
support it. So alongside the authenticator, I'm building it as an API:
an app registers, links a user's Julian Auth by QR code, and creates a
challenge at sign-in. The app shows the number, the user enters it in
Julian Auth, and the app checks whether the challenge was approved.

Keeping that contract small was a priority. A few rules do most of the
work: only one challenge can be pending for a user at a time, challenges
expire after a couple of minutes, and approvals are signed by the device
the user enrolled. Each rule exists to make a stale, repeated, or forged
approval fail clearly instead of succeeding quietly.

## It still has to follow the Julian rules

Julian Auth is built to the same standard as the rest of the suite:
two-factor secrets are encrypted on the device, and anything that leaves
it does so as ciphertext. Adding sign-in approvals didn't change that.
The approval flow deals in challenges and signatures, not in the secrets
that generate your codes.

That's the boundary I keep coming back to across the Julian Suite. A new
feature is welcome as long as it doesn't ask the server to know more than
it needs to.

## The takeaway

The best security features don't ask users to be more careful. They make
the careless path stop working. Asking for a number instead of a tap is a
small design choice, but it turns an approval from "a device said yes"
into "the right person, looking at the right screen, said yes."
