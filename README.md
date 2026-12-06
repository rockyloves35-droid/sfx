# "నా పని" యాప్ (రైడర్ ఫోన్ – Share) – ఒక్కసారి సెటప్

## A. Apps Script (ఓనర్, ఒక్కసారి)
1. Apps Script ఎడిటర్ → ఎడమ వైపు **Services (+)** → **Drive API** → Add. (స్క్రీన్‌షాట్ చదవడానికి)
2. కొత్త `Code.gs`, `Index.html` పేస్ట్ → సేవ్ → **setup** రన్ → అనుమతులు Allow (Docs, Maps కొత్తగా అడుగుతుంది).
3. Deploy → Manage deployments → ✏️ → Version: **New version** → Deploy. **Web app URL** (…/exec) కాపీ చేయండి.

## B. GitHub Pages (ఫ్రీ, ఒక్కసారి)
1. github.com లో అకౌంట్ (ఉంటే లాగిన్) → **New repository** → పేరు `sfx` → **Public** → Create.
2. ముందు `config.js` తెరిచి `PASTE_WEB_APP_URL_HERE` బదులు A-3 లో కాపీ చేసిన లింక్ పెట్టండి.
3. Repository లో **Add file → Upload files** → ఈ 7 ఫైల్స్ అన్నీ (index.html, sw.js, manifest.webmanifest, config.js, icon-192.png, icon-512.png, README.md) → **Commit**.
4. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save. 1–2 నిమిషాల్లో లింక్ వస్తుంది: `https://మీ-పేరు.github.io/sfx/`
   - ఈ పేజీలో డేటా ఏమీ ఉండదు; అసలు యాప్ PIN తోనే తెరుచుకుంటుంది.

## C. ప్రతి రైడర్ ఫోన్‌లో (ఒక్కసారి, 2 నిమిషాలు)
1. **Chrome** లో తెరవండి: `https://మీ-పేరు.github.io/sfx/?r=రైడర్ID` (ఉదా: `?r=27921017`)
2. Chrome మెనూ **⋮ → Install app** (లేదా "Add to Home screen") → Install.
3. హోమ్ స్క్రీన్‌లో **"నా పని"** ఐకాన్ నుంచి తెరిచి PIN వేయండి (ఒక్కసారి). లొకేషన్ అనుమతి **Allow**.
4. **Truecaller** ఇన్‌స్టాల్ (ఫ్రీ) – కాల్ స్క్రీన్‌లో నంబర్ కనిపించడానికి.

## D. రోజూ రైడర్ చేయాల్సింది
1. Shadowfax యాప్ నుంచి కాల్ కలవగానే (Truecaller పాప్-అప్ కనిపిస్తుండగా) **స్క్రీన్‌షాట్**.
2. కింద వచ్చే **Share** → **నా పని**.
3. యాప్‌లో కార్డ్ వస్తుంది → **NC / రీషెడ్యూల్ / క్యాన్సిల్ / డెలివర్డ్** ఒక్కటి నొక్కండి.
   - నంబర్ రాకపోతే: ఫోన్ యాప్ → Recents → నంబర్ లాంగ్-ప్రెస్ → Copy → 📋 పేస్ట్ (లేదా Recents స్క్రీన్‌షాట్ Share).

## సమస్యలు
- Share లిస్ట్‌లో "నా పని" రాకపోతే: Chrome లోనే Install చేశారా చూడండి (Samsung Internet కాదు).
- "లాగిన్ అవ్వండి" వస్తే: "నా పని" ఐకాన్ తెరిచి PIN వేసి, మళ్ళీ Share చేయండి.
- నెట్ లేకపోతే ఫోటో ఫోన్‌లోనే ఉంటుంది – యాప్ తెరిచినప్పుడు నెట్ ఉంటే పంపుతుంది.
- PWA పనిచేయకపోతే బ్యాకప్: పాత లింక్‌లో "📷 స్క్రీన్‌షాట్ పెట్టండి" బటన్.
