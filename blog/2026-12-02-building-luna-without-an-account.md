---
slug: building-luna-without-an-account
title: "Building Luna Without an Account"
authors: [tyler]
tags: [luna, privacy, product, engineering]
---

Luna is a private cycle and period tracker, live on iOS and Android. When
you open it for the first time, it doesn't ask you to sign up. There's no
email field, no password, and no profile waiting to be filled in. You tell
it a little about your cycle and start logging.

That wasn't a shortcut to get the app out the door faster. Logging,
symptoms, and predictions all live on your device, and leaving out the
account was the decision that made the rest of the product make sense.

<!-- truncate -->

## The most private data is the data you never collect

Cycle data is about as personal as health data gets. Most apps treat an
account as the default starting point and add privacy protections around
it afterward. For Luna, I started from the other end: what does the
product actually need to know about you, and where does it need to know
it?

The answer was that it needs your history, on your phone, and nowhere
else. Once that was clear, an account stopped being a feature and started
looking like a liability. A sign-in creates an identity. An identity
creates a place where someone's cycle history can be tied to a name or an
email address. Not having that place is a stronger guarantee than any
policy I could write about how carefully I'd protect it.

## Predictions have to run where the data lives

If your history never leaves the device, neither can the logic that
learns from it. Luna's cycle and fertility-window predictions are
calculated on the phone, from the entries you've logged.

That shapes how the prediction code gets built. It has to be small, fast,
and easy to explain: an approach that weights your recent cycles and is
honest about how irregular they've been, not a model that needs a server
and a pile of other people's data to be useful. I'd rather give someone a
prediction I can reason about, and that gets better as they log, than a
black box that only works if they hand everything over.

## No account means no "forgot password" and no restore button

The hardest part of this decision shows up when someone changes phones.
In most apps, you sign in on the new device and your data comes back.
With no account, there's nothing for the app to sign in to.

So moving your data has to be designed into the product instead of
quietly handled by a backend. Luna gives people a way to export and import
their own data, and the app has to be clear that this is their
responsibility rather than something that happens behind the scenes.
It's the same lesson I've been applying to the Julian Suite: when you
choose not to hold someone's data, you owe them an honest explanation of
what that means if they lose their phone.

## Shipping on two stores still takes real infrastructure

"No server for your data" doesn't mean "no engineering outside the app."
Luna still goes through App Store and Play Store review, still needs
repeatable builds for both platforms, and still needs releases I can push
without remembering a dozen manual steps.

I've automated as much of that as I can, from building to uploading to
test tracks. It's the same discipline I leaned on running Live From Wisco
as a solo engineer: if a release depends on my memory, it will eventually
go wrong. The difference with Luna is that the automation lives around the
app instead of around a backend holding user data.

## Fewer moving parts, fewer things to watch

Without user accounts and a database full of personal records, a whole
category of operational work disappears. There's no table of health
history to secure, no breach notification plan for data I don't have,
and no on-call worry about a server leaking something sensitive.

That frees up my attention for the things that actually matter in the
app: making logging quick, making the calendar easy to read at a glance,
and testing the prediction logic against the edge cases real cycles
produce, like skipped months, very short cycles, and long gaps between
entries.

## The takeaway

Leaving out the account wasn't about doing less. It moved work out of a
backend and into the app, turned data portability into a design problem,
and made Luna's privacy something you can see in how it works, not just
read in a policy. For a product that handles data this personal, the
feature I'm proudest of is the sign-up screen that isn't there.
