# Notification texts — 10 bhasha (final copy)

Daily Rashifal ka **focus text** alag se likhne ki zaroorat nahi — woh
`/api/daily` table me 12 rashi × 10 bhasha pehle se poora hai.
Yahan sirf title, lucky-line, permission prompt aur Settings labels hain.

## Title — `{rashi}` = user ki bhasha me rashi ka naam
| Lang | Title |
|---|---|
| hi | 🌞 {rashi} राशिफल — आज का दिन |
| hinglish | 🌞 {rashi} Rashifal — Aaj Ka Din |
| en | 🌞 {rashi} Horoscope — Today |
| te | 🌞 {rashi} జాతకం — ఈరోజు |
| ta | 🌞 {rashi} ராசிபலன் — இன்று |
| kn | 🌞 {rashi} ರಾಶಿಫಲ — ಇಂದು |
| bn | 🌞 {rashi} রাশিফল — আজ |
| mr | 🌞 {rashi} राशीभविष्य — आज |
| gu | 🌞 {rashi} રાશિફળ — આજે |
| ml | 🌞 {rashi} രാശിഫലം — ഇന്ന് |

## Body — focus (max ~110 chars) + lucky line
| Lang | Lucky line |
|---|---|
| hi | 🍀 शुभ रंग: {colour} • शुभ अंक: {number} |
| hinglish | 🍀 Lucky Colour: {colour} • Lucky Number: {number} |
| en | 🍀 Lucky colour: {colour} • Lucky number: {number} |
| te | 🍀 అదృష్ట రంగు: {colour} • అదృష్ట సంఖ్య: {number} |
| ta | 🍀 அதிர்ஷ்ட நிறம்: {colour} • அதிர்ஷ்ட எண்: {number} |
| kn | 🍀 ಅದೃಷ್ಟದ ಬಣ್ಣ: {colour} • ಅದೃಷ್ಟದ ಸಂಖ್ಯೆ: {number} |
| bn | 🍀 শুভ রঙ: {colour} • শুভ সংখ্যা: {number} |
| mr | 🍀 शुभ रंग: {colour} • शुभ अंक: {number} |
| gu | 🍀 શુભ રંગ: {colour} • શુભ અંક: {number} |
| ml | 🍀 ഭാഗ്യ നിറം: {colour} • ഭാഗ്യ നമ്പർ: {number} |

## Permission prompt — pehli baar (fayda pehle, phir permission)
| Lang | Prompt |
|---|---|
| hi | सुबह 7 बजे आपका राशिफल — आपकी राशि, आपकी भाषा में। सिर्फ 1 नोटिफिकेशन, रोज़। |
| hinglish | Subah 7 baje aapka Rashifal — aapki rashi, aapki bhasha mein. Sirf 1 notification, roz. |
| en | Your horoscope at 7 in the morning — your sign, your language. Just 1 a day. |
| te | ప్రతిరోజూ ఉదయం 7 గంటలకు మీ జాతకం — మీ రాశి, మీ భాషలో. రోజుకు 1 మాత్రమే. |
| ta | காலை 7 மணிக்கு உங்கள் ராசிபலன் — உங்கள் ராசி, உங்கள் மொழியில். நாள் ஒன்றுக்கு 1 மட்டும். |
| kn | ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 7 ಗಂಟೆಗೆ ನಿಮ್ಮ ರಾಶಿಫಲ — ನಿಮ್ಮ ರಾಶಿ, ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ. ದಿನಕ್ಕೆ 1 ಮಾತ್ರ. |
| bn | প্রতিদিন সকাল ৭টায় আপনার রাশিফল — আপনার রাশি, আপনার ভাষায়। দিনে মাত্র ১টি। |
| mr | दररोज सकाळी 7 वाजता तुमचे राशीभविष्य — तुमची राशी, तुमच्या भाषेत. दिवसातून फक्त 1. |
| gu | દરરોજ સવારે 7 વાગ્યે તમારું રાશિફળ — તમારી રાશિ, તમારી ભાષામાં. દિવસમાં ફક્ત 1. |
| ml | എല്ലാ ദിവസവും രാവിലെ 7 മണിക്ക് നിങ്ങളുടെ രാശിഫലം — നിങ്ങളുടെ രാശി, നിങ്ങളുടെ ഭാഷയിൽ. ദിവസം 1 മാത്രം. |

Buttons: hi — [चालू करें] / [अभी नहीं] • en — [Turn on] / [Not now]

## Settings labels
Poori list `10-NotificationSettings.tsx` me hai (10 bhasha, code me).
