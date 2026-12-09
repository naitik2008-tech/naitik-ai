// NAIQORA live patch file: small fixes are added here without touching index.html.
(function () {
  try { window.NQ_PATCH = 2; } catch (e) {}
  // Winter / warm clothes and Roman-Gujarati ("thandi", "kapda", "swetar"...) -> treat as a clothes edit (keeps the real face)
  try {
    const base = window.editRegion;
    if (typeof base === 'function') {
      window.editRegion = function (t) {
        const s = String(t || '').toLowerCase();
        const r = base(t);
        if (r !== 'any') return r;
        if (/(thandi|thandu|thand\b|shiyal|shial|winter|warm|sweater|swetar|sweter|muffler|shawl|shaal|woolen|woollen|ઠંડી|શિયાળ|સ્વેટર|શાલ|ગરમ કપડ|ऊनी|स्वेटर|शॉल|सर्दी|ठंड|kapda|kapdaa|kapdan|paherav|pehrav|jaket|jacket|hoodie|shirt|kurta|kurto|saree|sadi|dress|suit|કપડ|પહેરાવ)/.test(s)) return 'body';
        return r;
      };
    }
  } catch (e) {}
})();
