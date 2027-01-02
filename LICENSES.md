# NAIQORA — outside libraries, services and their terms

Checked: 1 January 2027. This is a working list, not legal advice. Check each link again before charging money.

## Code libraries (loaded in the browser from public CDNs; none are copied into this repo)
| Library | Version | Licence | Used for |
|---|---|---|---|
| pdf.js (Mozilla) | 3.11.174 | Apache 2.0 | reading PDFs |
| satellite.js | 4.1.4 | MIT | satellite positions |
| tesseract.js | 5.1.1 | Apache 2.0 | reading text in photos |
| Pyodide (numpy, sympy, matplotlib and others) | 0.26.4 | MPL 2.0; each package has its own open licence | Python lab |
| MediaPipe Tasks Vision and its segmenter / face models | 0.10.14 | Apache 2.0 | video and photo effects |
| Google Identity Services | live | Google terms | "Continue with Google" |
| Puter.js | v2 | Puter terms (only if the user connects an account) | optional picture service |

## AI models and services
| Service | Terms that matter | Before taking money |
|---|---|---|
| Google Gemini API (free tier) | Users must be 18+. Not for apps likely to be used by under-18s. Google may use free-tier content to improve products. Paid tier required for users in the EEA, Switzerland, UK. [Terms](https://ai.google.dev/gemini-api/terms) | Use the paid tier; decide the age rule |
| Groq | Account holder 18+; the app owner is responsible for apps that reach minors. [Agreement](https://console.groq.com/docs/legal/services-agreement) | Check price and limits |
| Cloudflare Workers AI (FLUX, Gemma) | Cloudflare says customer content is not used for training. [Privacy](https://developers.cloudflare.com/workers-ai/platform/privacy/) | Check model licences below |
| FLUX.2 klein 4B | Apache 2.0 | allowed |
| FLUX.2 klein 9B | FLUX non-commercial licence | **not allowed**: set `COMMERCIAL=1` |
| Gemma 4 (backup chat model) | Apache 2.0 | allowed |
| OpenRouter free models (optional) | each model has its own terms | check before use |
| Tavily (web search) | its own terms and plan limits | check plan |
| Pollinations, AI Horde (picture fallback) | community services, no service promise | check or remove |
| VirusTotal free key | must not be used in commercial products ([source](https://docs.virustotal.com/reference/public-vs-premium-api)) | off when `COMMERCIAL=1` |

## Data sources
| Source | Terms that matter | In `COMMERCIAL=1` |
|---|---|---|
| Bing RSS search | meant for personal feed reading | not called for chat |
| Google News RSS (diagnostic page only) | personal, non-commercial ([terms](https://www.google.com/intl/en_us/terms_google_news.html)) | remove before sale if unsure |
| DuckDuckGo HTML page (diagnostic page only) | automated reading is not a supported API | remove before sale if unsure |
| OpenSky Network | research and non-commercial only ([docs](https://openskynetwork.github.io/opensky-api)) | not called |
| airplanes.live, adsb.fi | community data, non-commercial conditions | server does not call them |
| adsb.lol | ODbL open data, credit needed | used |
| adsbdb.com | free community database | check |
| CelesTrak, NASA, Where The ISS At, The Space Devs | free with fair-use limits; NASA `DEMO_KEY` is very limited | get your own NASA key |
| Wikipedia / Wikimedia photos | each file has its own licence, mostly CC BY-SA; the app names the source | keep the credit line |

## Pictures in this repo: **rights not yet confirmed**
- `logo.png`, `icon-192.png`, `icon-512.png`: confirm who made them and with which tool.
- `blackhole.jpg`: confirm the source, or replace it.
- Earth texture loaded from the three.js examples folder: the original picture's source should be confirmed.

## The name
"NAIQORA" has not been checked for trademarks. Search before selling it as a brand.
