# Course Video Playback: What Is Protected

**Project:** Selva Infotech HTML & CSS Masterclass  
**Date:** 10 December 2026

## What changed

- The five Cloudinary videos were changed from public delivery to authenticated delivery. The old public MP4 links now return 404.
- Cloudinary asset IDs, signed Cloudinary URLs, and Cloudinary API credentials stay on the server. The API secret is not sent to the browser.
- When a lesson is selected, the page asks the server for a playback session. The server returns a temporary app URL, and the video element uses that URL instead of a Cloudinary URL.
- Playback requests include an HttpOnly session cookie. The session link expires after six hours.
- The server checks the session signature, requests the video from Cloudinary, and relays byte-range responses so playback and seeking work.
- Opening the app playback URL as a normal web page returns 404. It is intended for same-origin video playback requests.
- The player has custom controls and no browser download control.

## What appears in DevTools

The Cloudinary URL is not in the page’s video element. During playback, the browser still makes requests to the app’s `/api/course-video` endpoint. Those requests and their video responses are visible in the Network tab. The browser must receive video data to play it, so a determined viewer can inspect or capture data during an active session.

Pasting the temporary URL into the address bar is rejected. That check blocks ordinary page navigation; it does not make the video data secret from the person playing it.

## Access limitations

The course page does not currently require a student login. Anyone who can open the page can request their own playback session. The session cookie and six-hour expiry limit sharing of a copied URL, but they do not identify an enrolled student.

To restrict playback to enrolled students, the site needs authentication and an enrollment check before the server creates a session. To make copying video data substantially harder, use a DRM-protected streaming setup, such as Widevine, with an appropriate license service. Browser delivery alone cannot prevent screen recording.

## Verification performed

- The old public MP4 URLs returned 404 after the Cloudinary delivery change.
- Authenticated Cloudinary byte-range requests succeeded for all five videos.
- App playback requests returned HTTP 206 (Partial Content) for all five videos.
- Opening the temporary app URL as a regular page returned HTTP 404.
- TypeScript and the production build passed.
