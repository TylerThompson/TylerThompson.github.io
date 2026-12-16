---
slug: why-julian-meetings-keeps-video-off-the-server
title: "Why Julian Meetings Keeps Video Off the Server"
authors: [tyler]
tags: [julian-suite, architecture, privacy, engineering]
---

Most video meeting tools work the same way: your camera and microphone
stream up to a central server, and that server forwards your video to
everyone else on the call. It makes large meetings possible, and it also
puts a third party right in the middle of every conversation.

Julian Meetings, the video app in the Julian Suite, takes a different
route. Video and audio flow directly between participants' browsers over
WebRTC, encrypted peer to peer, without ever passing through a media
server. Choosing that architecture simplifies some hard problems and
forces honest answers to a few others.

<!-- truncate -->

## The server only introduces the room

"Peer-to-peer" doesn't mean there is no server at all. Two browsers still
need a way to find each other, check who is allowed in the room, and
exchange the network details required to establish a direct connection.

In Julian Meetings, the backend's job stops right there. It handles
authentication, checks meeting passwords or guest links, tells a joining
participant who is already in the room, and relays the WebRTC handshake
messages — offers, answers, and ICE candidates — over a WebSocket. Once
the browsers connect, the server steps out of the media path entirely. It
never sees a frame of video or a second of audio.

## Keeping media off the server changes what you operate

Running a centralized video server is one of the more expensive, finicky
workloads you can take on. Media routing eats bandwidth, demands low
latency across regions, and scales directly with how many people are
talking at once.

When the server only handles signaling, its footprint stays tiny. Passing
small JSON messages during join and leave events is boring web
infrastructure — the kind a solo engineer can run, monitor, and debug
without a dedicated media-infrastructure team. It also lines up with the
rest of the Julian Suite: a server that never touches your call can't
record it, log it, or leak it.

## Guests shouldn't need an account to join a call

A private meeting tool only works if the people you want to talk to will
actually join. Asking a client or a collaborator to create an account and
verify an email just to hop on a fifteen-minute call is enough friction to
send everyone back to whatever link they already use.

Julian Meetings lets the host authenticate and create the room, then share
a guest link — with an optional meeting password when the call needs an
extra check. Guests enter a display name and join directly from the
browser. The host still controls the room and can end the meeting for
everyone, without turning every invitee into a registered user.

## Mesh networking has a real ceiling

Direct peer-to-peer connections use a mesh topology: every participant
sends their audio and video stream to every other participant on the call.
For a one-on-one or a four-person check-in, that works great. Each browser
handles a handful of connections, latency stays low, and the setup is
simple to reason about.

It does not scale to a fifty-person all-hands. Bandwidth and CPU usage on
each participant's device grow with every person who joins, and past a
small group the experience degrades fast. That is why large conferencing
platforms put a Selective Forwarding Unit in the middle. For Julian
Meetings, I'm comfortable with that ceiling. The product is built for
small, private conversations, not webinars — and designing for the actual
use case instead of a hypothetical hundred-person room keeps the system
clean.

## Firewalls are where peer-to-peer gets honest

On most home and mobile networks, STUN is enough for two browsers to
discover their public addresses and connect directly. Strict corporate
firewalls and symmetric NATs are another story. Sometimes a direct
connection simply cannot be punched through, and the only fallback is a
TURN relay that forwards encrypted packets between peers.

That is the real operational edge of WebRTC. You don't need a media server
that decodes video, even in the fallback case, because the media remains
encrypted end to end between participants. Still, deciding when to rely on
direct connections and when to run relay infrastructure is a concrete
engineering tradeoff you have to plan for rather than wish away.

## The takeaway

Keeping video off the server isn't a free lunch. You give up cloud
recordings, server-side features, and giant rooms, and you accept the
realities of peer-to-peer networking. What you get in return is a meeting
tool that is dramatically simpler to operate and private by construction —
because the server doesn't have to promise not to watch your call when it
never receives the stream in the first place.
