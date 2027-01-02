# NAIQORA — સેટઅપ

## 1. માલિકનું Admin પેજ ચાલુ કરવું (એક જ વાર)
1. dash.cloudflare.com → **Workers & Pages** → **naiqora** → **Settings** → **Variables and Secrets** → **Add**.
2. Type: **Secret**. Name: `ADMIN_KEY`. Value: ઓછામાં ઓછા 12 અક્ષર, અટપટો (જેમ કે ચાર-પાંચ અજાણ્યા શબ્દ અને અંક). **Deploy** દબાવો.
3. ખોલો: `https://naiqora.aiwords007.workers.dev/admin.html`

⚠ ADMIN_KEY કોઈને ન આપો, ચેટ કે screenshot માં ન મોકલો. કાગળ પર લખીને ઘરે સાચવો.
5 વાર ખોટી ચાવી નાખો તો 15 મિનિટ તાળું લાગે.

Admin પેજ પર લૉગિન, ફીડબેક, વપરાશ **આ અપડેટ મૂક્યા પછીનાં** દેખાશે. જૂનાં લૉગિન ફક્ત Telegram માં છે (યુઝરની યાદીમાં જૂના યુઝર દેખાશે).

## 2. બધી સેટિંગ (Cloudflare → Variables and Secrets)
| નામ | પ્રકાર | કામ | ન મૂકો તો |
|---|---|---|---|
| ADMIN_KEY | Secret | માલિકની ચાવી | Admin પેજ બંધ |
| VIEW_KEY | Secret | ફક્ત જોવા માટે ચાવી | નથી |
| GEMINI_KEY | Secret | મુખ્ય AI, ફોટો સમજવા | Groq / Cloudflare થી ચેટ; ફોટાના પ્રશ્ન બંધ |
| GROQ_KEY | Secret | ઝડપી અને બેકઅપ AI | નથી |
| TAVILY_KEY | Secret | વેબ શોધ | ઓછાં પરિણામ |
| TG_TOKEN, TG_CHAT | Secret | Telegram સંદેશ | સંદેશ નહીં (Admin પેજ પર દેખાય) |
| VT_KEY | Secret | લિંક તપાસ (ફક્ત બિન-વ્યાપારી) | સાદી તપાસ |
| BLOCKED_EMAILS | Secret | બ્લૉક ઈમેલ (Admin માંથી પણ થાય) | નથી |
| TRIAL_DAYS | Text | ફ્રી ટ્રાયલ દિવસ | 7 |
| SIGNUPS_PER_DAY | Text | એક નેટવર્ક પરથી રોજ નવાં ઈમેલ-એકાઉન્ટ | 20 |
| CHAT_PER_DAY, IMG_PER_DAY | Text | ફ્રી રોજની લિમિટ | 200, 25 |
| PRO_CHAT_PER_DAY, PRO_IMG_PER_DAY | Text | Pro / ટ્રાયલ લિમિટ | 3 ગણી, 2 ગણી |
| COMMERCIAL | Text `1` | પૈસા લેતા પહેલાં ચાલુ કરો | બંધ |
| BILLING_GSTIN, GST_RATE | Text | ટેક્સ બિલ | સાદી પહોંચ, 18 |
| PRICE_IN, PRICE_OUT | Text | ₹ દર 10 લાખ token | 0 |
| PRICE_IMG | Text | ₹ દર ફોટો | 0 |
| BACKUP_MODEL | Text | Cloudflare બેકઅપ મોડલ | Gemma 4 |

⚠ નાની લિમિટ રાખો તો મફત ક્વોટા જલદી ખૂટે નહીં: Pro/ટ્રાયલની ડિફોલ્ટ લિમિટ મોટી છે.

## 3. કંપનીનું નામ અને લોગો
`config.json` માં ઉમેરો અને અપલોડ કરો:
```json
"brand": { "name": "Acme", "ai": "Acme AI", "creator": "Acme", "url": "https://example.com/", "logo": "https://example.com/logo.png", "accent": "#0a7cff" }
```
સૌથી સહેલું: પોતાનો લોગો `logo.png`, `icon-192.png`, `icon-512.png` નામથી અપલોડ કરો.

## 4. નવા માલિક માટે (વેચાણ પછી)
1. Repo ની નકલ પોતાના GitHub માં લો.
2. Cloudflare માં D1 database બનાવો; તેનો ID `wrangler.jsonc` માં મૂકો. ટેબલ એપ જાતે બનાવે છે.
3. Cloudflare → Workers → Create → GitHub repo જોડો.
4. ઉપરની Secret મૂકો (પોતાની નવી ચાવીઓ. જૂના માલિકની ચાવી ન વાપરો).
5. Google Cloud માં OAuth Client ID બનાવો; `wrangler.jsonc` અને `config.json` માં Client ID અને Worker નું સરનામું બદલો. `worker.js`, `index.html` અને `version.json` માં જૂનું સરનામું શોધીને બદલો.
6. `OLD_ORIGIN` કાઢો.

જૂના યુઝરનો ડેટા નવા માલિકને આપતાં પહેલાં યુઝરને જણાવો અને સંમતિ લો.

## 5. બેકઅપ અને પાછું મૂકવું
Admin → 💾 બેકઅપ → પાસવર્ડ લખો → **બેકઅપ બનાવો** → એ જ ફાઇલ પસંદ કરીને **ચકાસો**.
**પાછું મૂકો** ફક્ત ખૂટતી લીટી ઉમેરે છે, હાલનું બદલતું નથી.
મહિને એક વાર બેકઅપ લો. ડેટા બહુ વધે તો Cloudflare D1 ની પોતાની export વાપરો.

## 6. ટેસ્ટ
કમ્પ્યુટર પર Node 22 હોય તો: `node tests.mjs`
