// 50 Bharatiya sheher — city-wise Panchang ke liye asal lat/lng.
export type PanchangCity = { slug: string; name: string; nameHi: string; lat: number; lng: number };
export const PANCHANG_CITIES: PanchangCity[] = [
  ["delhi","Delhi","दिल्ली",28.6139,77.209],["mumbai","Mumbai","मुंबई",19.076,72.8777],
  ["patna","Patna","पटना",25.5941,85.1376],["jaipur","Jaipur","जयपुर",26.9124,75.7873],
  ["lucknow","Lucknow","लखनऊ",26.8467,80.9462],["varanasi","Varanasi","वाराणसी",25.3176,82.9739],
  ["kolkata","Kolkata","कोलकाता",22.5726,88.3639],["bengaluru","Bengaluru","बेंगलुरु",12.9716,77.5946],
  ["pune","Pune","पुणे",18.5204,73.8567],["ahmedabad","Ahmedabad","अहमदाबाद",23.0225,72.5714],
  ["hyderabad","Hyderabad","हैदराबाद",17.385,78.4867],["chennai","Chennai","चेन्नई",13.0827,80.2707],
  ["indore","Indore","इंदौर",22.7196,75.8577],["bhopal","Bhopal","भोपाल",23.2599,77.4126],
  ["surat","Surat","सूरत",21.1702,72.8311],["nagpur","Nagpur","नागपुर",21.1458,79.0882],
  ["kanpur","Kanpur","कानपुर",26.4499,80.3319],["agra","Agra","आगरा",27.1767,78.0081],
  ["allahabad","Prayagraj","प्रयागराज",25.4358,81.8463],["ranchi","Ranchi","रांची",23.3441,85.3096],
  ["guwahati","Guwahati","गुवाहाटी",26.1445,91.7362],["bhubaneswar","Bhubaneswar","भुवनेश्वर",20.2961,85.8245],
  ["chandigarh","Chandigarh","चंडीगढ़",30.7333,76.7794],["dehradun","Dehradun","देहरादून",30.3165,78.0322],
  ["haridwar","Haridwar","हरिद्वार",29.9457,78.1642],["ujjain","Ujjain","उज्जैन",23.1765,75.7885],
  ["ayodhya","Ayodhya","अयोध्या",26.7922,82.1998],["mathura","Mathura","मथुरा",27.4924,77.6737],
  ["vrindavan","Vrindavan","वृंदावन",27.565,77.6593],["gaya","Gaya","गया",24.7914,85.0002],
  ["muzaffarpur","Muzaffarpur","मुजफ्फरपुर",26.1209,85.3647],["darbhanga","Darbhanga","दरभंगा",26.1542,85.8918],
  ["hajipur","Hajipur","हाजीपुर",25.6873,85.2096],["gorakhpur","Gorakhpur","गोरखपुर",26.7606,83.3732],
  ["meerut","Meerut","मेरठ",28.9845,77.7064],["ghaziabad","Ghaziabad","गाजियाबाद",28.6692,77.4538],
  ["noida","Noida","नोएडा",28.5355,77.391],["gurugram","Gurugram","गुरुग्राम",28.4595,77.0266],
  ["ludhiana","Ludhiana","लुधियाना",30.9009,75.8573],["amritsar","Amritsar","अमृतसर",31.634,74.8723],
  ["jodhpur","Jodhpur","जोधपुर",26.2389,73.0243],["udaipur","Udaipur","उदयपुर",24.5854,73.7125],
  ["rajkot","Rajkot","राजकोट",22.3039,70.8022],["vadodara","Vadodara","वडोदरा",22.3072,73.1812],
  ["coimbatore","Coimbatore","कोयंबटूर",11.0168,76.9558],["kochi","Kochi","कोच्चि",9.9312,76.2673],
  ["thiruvananthapuram","Thiruvananthapuram","तिरुवनंतपुरम",8.5241,76.9366],["mysuru","Mysuru","मैसूरु",12.2958,76.6394],
  ["raipur","Raipur","रायपुर",21.2514,81.6296],["jabalpur","Jabalpur","जबलपुर",23.1815,79.9864],
].map(([slug,name,nameHi,lat,lng])=>({slug:slug as string,name:name as string,nameHi:nameHi as string,lat:lat as number,lng:lng as number}));

export const cityBySlug = (slug: string) => PANCHANG_CITIES.find((c) => c.slug === slug);

// Din ki Chaughadiya: suryoday se suryast tak 8 barabar bhaag.
const CYCLE = ["Amrit","Kaal","Shubh","Rog","Udveg","Char","Labh"] as const;
const START: Record<number, number> = { 0:4, 1:0, 2:3, 3:6, 4:2, 5:5, 6:1 };
export const CHOGHADIYA_HI: Record<string,string> = { Amrit:"अमृत", Kaal:"काल", Shubh:"शुभ", Rog:"रोग", Udveg:"उद्वेग", Char:"चर", Labh:"लाभ" };

export function dayChoghadiya(weekday: number, sunrise: string | null, sunset: string | null) {
  if (!sunrise || !sunset) return [];
  const toMin = (s: string) => { const [h,m] = s.split(":").map(Number); return h*60+m; };
  const fmt = (min: number) => `${String(Math.floor(min/60)%24).padStart(2,"0")}:${String(Math.round(min%60)).padStart(2,"0")}`;
  const start = toMin(sunrise), span = (toMin(sunset)-start)/8;
  return Array.from({length:8},(_,i)=>({
    name: CYCLE[(START[weekday]+i)%7],
    from: fmt(start+span*i), to: fmt(start+span*(i+1)),
  }));
}
