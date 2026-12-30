// lib/monthly-sections.ts — Dated monthly rashifal ke 5 vistarit section:
// Career, Finance, Love, Health, Upay. Sab 10 bhashaon me poora usi
// bhasha me (te/ta/kn/bn/mr/gu/ml ka data lib/weekly-monthly-local.ts
// me hai, English fallback nahi). Koi pakka daava, darr ya keemat nahi;
// har section shant, ummeed bhara margdarshan hai.
import { LOCAL, isLocalLang, type LocalLang } from "./weekly-monthly-local";

export type MonthlySection = { heading: string; body: string };

type SectionLang = "en" | "hi" | "hinglish" | LocalLang;

const HEADINGS: Record<"en" | "hi" | "hinglish", string[]> = {
  en: ["Career & Business", "Finance & Money", "Love & Marriage", "Health", "Simple Remedy for the Month"],
  hi: ["नौकरी और व्यापार", "आर्थिक स्थिति और धन", "प्रेम और वैवाहिक जीवन", "स्वास्थ्य और ऊर्जा", "महीने का सरल उपाय"],
  hinglish: ["Naukri aur Vyapaar", "Paisa aur Aamdani", "Prem aur Shaadi", "Sehat aur Urja", "Mahine ka Saral Upay"],
};

// {sign} = rashi ka naam usi bhasha me, {month} = mahine ka naam.
const BODIES: Record<"en" | "hi" | "hinglish", string[]> = {
  en: [
    "For {sign} in {month}, work moves best with one clear priority. Choose the task that matters most, give it your first hour each day, and finish it before starting the next. If you are looking for a job, apply steadily and prepare one skill at a time; if you run a business, serve existing customers well before chasing new ones. Avoid hurried decisions about money or partnership in the first days of the month. A calm word with a senior or partner can clear a pending matter. Steady effort, done daily, brings more than one big push.",
    "Money for {sign} in {month} stays steadier when you write it down. Note income and expenses on one page, clear one small due, and save a little before spending on wishes. Avoid lending or investing in a hurry because someone promises quick returns; simple, safe choices protect the month. A small extra income can come from a skill you already have, so offer it kindly to people who need it. Keep one day each week to check your budget. Saving slowly and regularly builds real comfort for the family.",
    "In love and marriage, {sign} in {month} benefits from gentle honesty. Say what you feel early and kindly, and listen fully before replying. If you are single, a new connection grows best through shared interests and unhurried conversation, not pressure. Married couples can clear an old small misunderstanding by choosing a calm evening and speaking without blame. One shared meal, one walk together, or one sincere thank-you can warm the whole month. Respect and patience keep relationships strong far longer than big gestures or costly gifts ever can.",
    "Health for {sign} in {month} follows routine more than medicine. Sleep on time, eat simple home food, drink enough water, and walk a little every day. Rest your eyes from the phone in the evening and keep one hour for yourself without hurry. If stress builds, slow breathing and fresh morning air help the mind settle. Do not ignore a continuing problem — for any serious or lasting symptom, please see a doctor in time. Small daily care keeps energy steady through the whole month.",
    "A simple remedy for {sign} in {month}: begin the day with gratitude. Light a small diya or sit quietly for two minutes, remember one good thing, and choose one kind action for the day. Keep your workspace and one corner of your home clean, as a clear space calms the mind. Help one person in a small way each week without expecting anything back. These gentle habits, done regularly, support the month's work, money, relationships and health together.",
  ],
  hi: [
    "{month} में {sign} राशि के लिए काम एक साफ प्राथमिकता के साथ सबसे अच्छा चलता है। सबसे ज़रूरी काम चुनें, हर दिन का पहला घंटा उसे दें, और अगला काम शुरू करने से पहले उसे पूरा करें। नौकरी खोज रहे हैं तो नियमित रूप से आवेदन करें और एक-एक करके हुनर सुधारें; व्यापार है तो नए ग्राहकों के पीछे भागने से पहले पुराने ग्राहकों की अच्छी सेवा करें। महीने के शुरुआती दिनों में पैसे या साझेदारी का फैसला जल्दबाज़ी में न लें। वरिष्ठ या साथी से शांत बातचीत रुका हुआ मामला सुलझा सकती है। रोज़ का स्थिर प्रयास एक बड़े धक्के से ज़्यादा फल देता है।",
    "{month} में {sign} राशि के लिए पैसा तब स्थिर रहता है जब हिसाब लिखकर रखा जाए। आमदनी और खर्च एक पेज पर लिखें, एक छोटा बकाया चुकाएँ, और इच्छाओं पर खर्च से पहले थोड़ा बचाएँ। जल्दी मुनाफे के वादे पर उधार देने या निवेश करने की जल्दबाज़ी न करें; सरल और सुरक्षित चुनाव महीने को बचाते हैं। आपके पास पहले से मौजूद हुनर से छोटी अतिरिक्त आमदनी आ सकती है, इसलिए ज़रूरतमंद लोगों को वह सेवा प्रेम से दें। हफ्ते का एक दिन बजट जाँचने के लिए रखें। धीरे-धीरे और नियमित बचत परिवार के लिए असली सुकून बनाती है।",
    "प्रेम और वैवाहिक जीवन में {month} में {sign} राशि को नरम ईमानदारी से लाभ मिलता है। जो महसूस करें वह जल्दी और प्रेम से कहें, और जवाब देने से पहले पूरी बात सुनें। अविवाहित हैं तो नया रिश्ता दबाव से नहीं, साझा रुचियों और बिना जल्दबाज़ी की बातचीत से सबसे अच्छा बढ़ता है। विवाहित जोड़े शांत शाम चुनकर, बिना दोष दिए बात करके पुरानी छोटी गलतफहमी दूर कर सकते हैं। साथ का एक खाना, एक सैर, या सच्चा धन्यवाद पूरे महीने को गर्मजोशी दे सकता है। सम्मान और धैर्य रिश्तों को बड़े इशारों से कहीं ज़्यादा समय तक मज़बूत रखते हैं।",
    "{month} में {sign} राशि की सेहत दवा से ज़्यादा दिनचर्या के पीछे चलती है। समय पर सोएँ, साधारण घर का खाना खाएँ, पर्याप्त पानी पिएँ, और रोज़ थोड़ा चलें। शाम को फोन से आँखों को आराम दें और अपने लिए बिना जल्दबाज़ी का एक घंटा रखें। तनाव बढ़े तो धीमी साँस और सुबह की ताज़ा हवा मन को शांत करती है। लगातार चल रही समस्या को नज़रअंदाज़ न करें — किसी गंभीर या लंबे लक्षण के लिए समय पर डॉक्टर को दिखाएँ। रोज़ की छोटी देखभाल पूरे महीने ऊर्जा स्थिर रखती है।",
    "{month} में {sign} राशि के लिए सरल उपाय: दिन की शुरुआत कृतज्ञता से करें। छोटा दीया जलाएँ या दो मिनट शांत बैठें, एक अच्छी बात याद करें, और दिन के लिए एक दयालु काम चुनें। कार्यस्थल और घर का एक कोना साफ रखें, क्योंकि साफ जगह मन को शांत करती है। हर हफ्ते एक व्यक्ति की छोटी मदद बिना बदले की उम्मीद के करें। ये नरम आदतें नियमित रूप से करने पर महीने के काम, पैसे, रिश्तों और सेहत — चारों को साथ सहारा देती हैं।",
  ],
  hinglish: [
    "{month} me {sign} Rashi ke liye kaam ek saaf priority ke saath sabse achha chalta hai. Sabse zaroori kaam chunein, har din ka pehla ghanta use dein, aur agla kaam shuru karne se pehle use pura karein. Naukri dhoondh rahe hain to roz apply karein aur ek-ek karke apna hunar sudharein; vyapaar hai to naye grahakon ke peeche bhaagne se pehle purane grahakon ki achhi seva karein. Mahine ke shuruaati dinon me paise ya saajhedaari ka faisla jaldbaazi me na lein. Senior ya saathi se shant baatcheet ruka hua mamla suljha sakti hai. Roz ka sthir prayas ek bade dhakke se zyada phal deta hai.",
    "{month} me {sign} Rashi ke liye paisa tab sthir rehta hai jab hisab likhkar rakha jaye. Aamdani aur kharch ek page par likhein, ek chhota bakaya chukayein, aur ichhaon par kharch se pehle thoda bachayein. Jaldi munafe ke vaade par udhaar dene ya nivesh karne ki jaldbaazi na karein; saral aur surakshit chunav mahine ko bachate hain. Aapke paas pehle se maujood hunar se chhoti extra aamdani aa sakti hai, isliye zarooratmand logon ko woh seva prem se dein. Hafte ka ek din budget jaanchne ke liye rakhein. Dheere-dheere aur roz ki bachat parivaar ke liye asli sukoon banati hai.",
    "Prem aur shaadi me {month} me {sign} Rashi ko naram imaandari se laabh milta hai. Jo mehsoos karein woh jaldi aur prem se kahein, aur jawab dene se pehle poori baat sunein. Avivaahit hain to naya rishta dabav se nahi, saajha ruchi aur bina jaldbaazi ki baatcheet se sabse achha badhta hai. Vivaahit jode shant shaam chunein aur bina dosh diye baat karke purani chhoti galatfahmi door kar sakte hain. Saath ka ek khana, ek sair, ya sachha dhanyavaad poore mahine ko garmjoshi de sakta hai. Samman aur dhairya rishton ko bade ishaaron se kahin zyada samay tak majboot rakhte hain.",
    "{month} me {sign} Rashi ki sehat dawa se zyada dincharya ke peeche chalti hai. Samay par soyein, sadhaaran ghar ka khana khayein, paryaapt paani piyein, aur roz thoda chalein. Shaam ko phone se aankhon ko aaram dein aur apne liye bina jaldbaazi ka ek ghanta rakhein. Tanaav badhe to dheemi saans aur subah ki taaza hawa man ko shant karti hai. Lagataar chal rahi samasya ko nazarandaaz na karein — kisi gambheer ya lambe lakshan ke liye samay par doctor ko dikhayein. Roz ki chhoti dekhbhaal poore mahine urja sthir rakhti hai.",
    "{month} me {sign} Rashi ke liye saral upay: din ki shuruaat kritagyata se karein. Chhota diya jalayein ya do minute shant baithein, ek achhi baat yaad karein, aur din ke liye ek dayalu kaam chunein. Kaam ki jagah aur ghar ka ek kona saaf rakhein, kyunki saaf jagah man ko shant karti hai. Har hafte ek vyakti ki chhoti madad bina badle ki ummeed ke karein. Ye naram aadatein roz karne par mahine ke kaam, paise, rishton aur sehat — chaaron ko saath sahaara deti hain.",
  ],
};

/**
 * 5 section banao — sab 10 bhashaon me usi bhasha me.
 * signName/monthLabel usi bhasha ke naam hone chahiye jo page dikhata hai.
 */
export function monthlyDatedSections(
  lang: string,
  signName: string,
  monthLabel: string,
): MonthlySection[] {
  if (isLocalLang(lang)) {
    const d = LOCAL[lang];
    return d.sectionHeadings.map((heading, i) => ({
      heading,
      body: d.sectionBodies[i].replaceAll("{sign}", signName).replaceAll("{month}", monthLabel),
    }));
  }
  const cl = lang === "hi" ? "hi" : lang === "hinglish" ? "hinglish" : "en";
  return HEADINGS[cl].map((heading, i) => ({
    heading,
    body: BODIES[cl][i].replaceAll("{sign}", signName).replaceAll("{month}", monthLabel),
  }));
}
