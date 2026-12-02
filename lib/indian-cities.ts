/**
 * Indian cities fallback for birth-place lookup.
 *
 * WHY THIS FILE EXISTS (chat onboarding step 6 was a dead end):
 * - The chat onboarding birthplace field had NO suggestions at all, and
 * - saving the details calls POST /api/kundli, whose resolvePlace()
 *   depends entirely on the Open-Meteo geocoding API. If that API is
 *   unreachable, slow, or returns no match, the save fails with
 *   "place_not_found" and the user is stuck on step 6 forever.
 *
 * This list is ONLY a fallback: resolvePlace() still tries Open-Meteo
 * first and uses this list only when the API fails or finds nothing.
 * Coordinates are the well-known city centres (2 decimal places, good
 * to ~10 km — plenty for a birth-place lookup; the exact chart is
 * still computed from these same coordinates).
 * All cities are in the Asia/Kolkata timezone.
 */

export type IndianCity = {
  /** Lowercase match name, e.g. "delhi". */
  name: string;
  /** Display name, e.g. "Delhi". */
  display: string;
  lat: number;
  lng: number;
  timeZone: string;
};

const KOLKATA_TZ = "Asia/Kolkata";

const CITIES: IndianCity[] = [
  { name: "delhi", display: "Delhi", lat: 28.61, lng: 77.21, timeZone: KOLKATA_TZ },
  { name: "mumbai", display: "Mumbai", lat: 19.08, lng: 72.88, timeZone: KOLKATA_TZ },
  { name: "kolkata", display: "Kolkata", lat: 22.57, lng: 88.36, timeZone: KOLKATA_TZ },
  { name: "chennai", display: "Chennai", lat: 13.08, lng: 80.27, timeZone: KOLKATA_TZ },
  { name: "bengaluru", display: "Bengaluru", lat: 12.97, lng: 77.59, timeZone: KOLKATA_TZ },
  { name: "hyderabad", display: "Hyderabad", lat: 17.39, lng: 78.49, timeZone: KOLKATA_TZ },
  { name: "pune", display: "Pune", lat: 18.52, lng: 73.86, timeZone: KOLKATA_TZ },
  { name: "ahmedabad", display: "Ahmedabad", lat: 23.02, lng: 72.57, timeZone: KOLKATA_TZ },
  { name: "jaipur", display: "Jaipur", lat: 26.91, lng: 75.79, timeZone: KOLKATA_TZ },
  { name: "lucknow", display: "Lucknow", lat: 26.85, lng: 80.95, timeZone: KOLKATA_TZ },
  { name: "patna", display: "Patna", lat: 25.59, lng: 85.14, timeZone: KOLKATA_TZ },
  { name: "bhopal", display: "Bhopal", lat: 23.26, lng: 77.41, timeZone: KOLKATA_TZ },
  { name: "indore", display: "Indore", lat: 22.72, lng: 75.86, timeZone: KOLKATA_TZ },
  { name: "nagpur", display: "Nagpur", lat: 21.15, lng: 79.09, timeZone: KOLKATA_TZ },
  { name: "kanpur", display: "Kanpur", lat: 26.45, lng: 80.33, timeZone: KOLKATA_TZ },
  { name: "varanasi", display: "Varanasi", lat: 25.32, lng: 82.99, timeZone: KOLKATA_TZ },
  { name: "surat", display: "Surat", lat: 21.17, lng: 72.83, timeZone: KOLKATA_TZ },
  { name: "agra", display: "Agra", lat: 27.18, lng: 78.01, timeZone: KOLKATA_TZ },
  { name: "meerut", display: "Meerut", lat: 28.98, lng: 77.71, timeZone: KOLKATA_TZ },
  { name: "nashik", display: "Nashik", lat: 19.99, lng: 73.79, timeZone: KOLKATA_TZ },
  { name: "aurangabad", display: "Aurangabad", lat: 19.88, lng: 75.34, timeZone: KOLKATA_TZ },
  { name: "amritsar", display: "Amritsar", lat: 31.63, lng: 74.87, timeZone: KOLKATA_TZ },
  { name: "ludhiana", display: "Ludhiana", lat: 30.9, lng: 75.85, timeZone: KOLKATA_TZ },
  { name: "chandigarh", display: "Chandigarh", lat: 30.73, lng: 76.78, timeZone: KOLKATA_TZ },
  { name: "dehradun", display: "Dehradun", lat: 30.32, lng: 78.03, timeZone: KOLKATA_TZ },
  { name: "shimla", display: "Shimla", lat: 31.1, lng: 77.17, timeZone: KOLKATA_TZ },
  { name: "srinagar", display: "Srinagar", lat: 34.08, lng: 74.8, timeZone: KOLKATA_TZ },
  { name: "jammu", display: "Jammu", lat: 32.73, lng: 74.87, timeZone: KOLKATA_TZ },
  { name: "ranchi", display: "Ranchi", lat: 23.34, lng: 85.31, timeZone: KOLKATA_TZ },
  { name: "raipur", display: "Raipur", lat: 21.25, lng: 81.63, timeZone: KOLKATA_TZ },
  { name: "bhubaneswar", display: "Bhubaneswar", lat: 20.3, lng: 85.82, timeZone: KOLKATA_TZ },
  { name: "guwahati", display: "Guwahati", lat: 26.14, lng: 91.74, timeZone: KOLKATA_TZ },
  { name: "kochi", display: "Kochi", lat: 9.93, lng: 76.27, timeZone: KOLKATA_TZ },
  { name: "thiruvananthapuram", display: "Thiruvananthapuram", lat: 8.52, lng: 76.93, timeZone: KOLKATA_TZ },
  { name: "madurai", display: "Madurai", lat: 9.93, lng: 78.12, timeZone: KOLKATA_TZ },
  { name: "coimbatore", display: "Coimbatore", lat: 11.02, lng: 76.96, timeZone: KOLKATA_TZ },
  { name: "mysuru", display: "Mysuru", lat: 12.3, lng: 76.64, timeZone: KOLKATA_TZ },
  { name: "udaipur", display: "Udaipur", lat: 24.59, lng: 73.71, timeZone: KOLKATA_TZ },
  { name: "jodhpur", display: "Jodhpur", lat: 26.24, lng: 73.02, timeZone: KOLKATA_TZ },
  { name: "kota", display: "Kota", lat: 25.21, lng: 75.86, timeZone: KOLKATA_TZ },
  { name: "gwalior", display: "Gwalior", lat: 26.22, lng: 78.18, timeZone: KOLKATA_TZ },
  { name: "jabalpur", display: "Jabalpur", lat: 23.18, lng: 79.99, timeZone: KOLKATA_TZ },
  { name: "prayagraj", display: "Prayagraj", lat: 25.44, lng: 81.85, timeZone: KOLKATA_TZ },
  { name: "gorakhpur", display: "Gorakhpur", lat: 26.76, lng: 83.37, timeZone: KOLKATA_TZ },
  { name: "jalandhar", display: "Jalandhar", lat: 31.33, lng: 75.58, timeZone: KOLKATA_TZ },
  { name: "rajkot", display: "Rajkot", lat: 22.3, lng: 70.8, timeZone: KOLKATA_TZ },
  { name: "vadodara", display: "Vadodara", lat: 22.31, lng: 73.18, timeZone: KOLKATA_TZ },
  { name: "noida", display: "Noida", lat: 28.54, lng: 77.39, timeZone: KOLKATA_TZ },
  { name: "ghaziabad", display: "Ghaziabad", lat: 28.67, lng: 77.44, timeZone: KOLKATA_TZ },
  { name: "faridabad", display: "Faridabad", lat: 28.41, lng: 77.31, timeZone: KOLKATA_TZ },
  { name: "gurugram", display: "Gurugram", lat: 28.46, lng: 77.03, timeZone: KOLKATA_TZ },
  { name: "thane", display: "Thane", lat: 19.22, lng: 72.97, timeZone: KOLKATA_TZ },
  { name: "visakhapatnam", display: "Visakhapatnam", lat: 17.69, lng: 83.22, timeZone: KOLKATA_TZ },
  { name: "vijayawada", display: "Vijayawada", lat: 16.51, lng: 80.65, timeZone: KOLKATA_TZ },
  { name: "salem", display: "Salem", lat: 11.65, lng: 78.15, timeZone: KOLKATA_TZ },
  { name: "tiruchirappalli", display: "Tiruchirappalli", lat: 10.79, lng: 78.7, timeZone: KOLKATA_TZ },
  { name: "tirupati", display: "Tirupati", lat: 13.63, lng: 79.42, timeZone: KOLKATA_TZ },
  { name: "kolhapur", display: "Kolhapur", lat: 16.7, lng: 74.24, timeZone: KOLKATA_TZ },
  { name: "solapur", display: "Solapur", lat: 17.68, lng: 75.92, timeZone: KOLKATA_TZ },
  { name: "jamshedpur", display: "Jamshedpur", lat: 22.8, lng: 86.2, timeZone: KOLKATA_TZ },
  { name: "dhanbad", display: "Dhanbad", lat: 23.8, lng: 86.43, timeZone: KOLKATA_TZ },
  { name: "siliguri", display: "Siliguri", lat: 26.73, lng: 88.43, timeZone: KOLKATA_TZ },
  { name: "aligarh", display: "Aligarh", lat: 27.88, lng: 78.08, timeZone: KOLKATA_TZ },
  { name: "bareilly", display: "Bareilly", lat: 28.37, lng: 79.43, timeZone: KOLKATA_TZ },
  { name: "moradabad", display: "Moradabad", lat: 28.83, lng: 78.78, timeZone: KOLKATA_TZ },
  { name: "muzaffarpur", display: "Muzaffarpur", lat: 26.12, lng: 85.39, timeZone: KOLKATA_TZ },
  { name: "gaya", display: "Gaya", lat: 24.78, lng: 85.0, timeZone: KOLKATA_TZ },
  { name: "ajmer", display: "Ajmer", lat: 26.45, lng: 74.64, timeZone: KOLKATA_TZ },
  { name: "bikaner", display: "Bikaner", lat: 28.02, lng: 73.32, timeZone: KOLKATA_TZ },
  { name: "jhansi", display: "Jhansi", lat: 25.45, lng: 78.57, timeZone: KOLKATA_TZ },
  { name: "mathura", display: "Mathura", lat: 27.49, lng: 77.67, timeZone: KOLKATA_TZ },
  { name: "ayodhya", display: "Ayodhya", lat: 26.8, lng: 82.2, timeZone: KOLKATA_TZ },
  { name: "haridwar", display: "Haridwar", lat: 29.95, lng: 78.16, timeZone: KOLKATA_TZ },
  { name: "rishikesh", display: "Rishikesh", lat: 30.09, lng: 78.29, timeZone: KOLKATA_TZ },
  { name: "ambala", display: "Ambala", lat: 30.38, lng: 76.78, timeZone: KOLKATA_TZ },
  { name: "panipat", display: "Panipat", lat: 29.39, lng: 76.97, timeZone: KOLKATA_TZ },
  { name: "rohtak", display: "Rohtak", lat: 28.89, lng: 76.61, timeZone: KOLKATA_TZ },
  { name: "hisar", display: "Hisar", lat: 29.15, lng: 75.72, timeZone: KOLKATA_TZ },
  { name: "bathinda", display: "Bathinda", lat: 30.21, lng: 74.94, timeZone: KOLKATA_TZ },
  { name: "patiala", display: "Patiala", lat: 30.34, lng: 76.39, timeZone: KOLKATA_TZ },
  { name: "bilaspur", display: "Bilaspur", lat: 22.08, lng: 82.14, timeZone: KOLKATA_TZ },
  { name: "ujjain", display: "Ujjain", lat: 23.18, lng: 75.78, timeZone: KOLKATA_TZ },
  { name: "amravati", display: "Amravati", lat: 20.93, lng: 77.75, timeZone: KOLKATA_TZ },
];

/** Old / alternate names people still type. */
const ALIASES: Record<string, string> = {
  "new delhi": "delhi",
  bombay: "mumbai",
  calcutta: "kolkata",
  madras: "chennai",
  bangalore: "bengaluru",
  gurgaon: "gurugram",
  allahabad: "prayagraj",
  banaras: "varanasi",
  benaras: "varanasi",
  cochin: "kochi",
  trivandrum: "thiruvananthapuram",
  mysore: "mysuru",
  baroda: "vadodara",
  sambhajinagar: "aurangabad",
  vizag: "visakhapatnam",
  trichy: "tiruchirappalli",
  faizabad: "ayodhya",
};

/**
 * Find a city in the fallback list.
 * Accepts "Delhi", "delhi", "Delhi, Delhi, India" (the label the
 * CitySearchInput suggestion produces) and old names like "Bombay".
 * Returns null when the place is not a known Indian city — the caller
 * (resolvePlace) then keeps its previous behaviour.
 */
export function findIndianCity(place: string): IndianCity | null {
  if (!place || typeof place !== "string") return null;
  const firstPart = place.split(",")[0].trim().toLowerCase();
  if (!firstPart) return null;
  const key = ALIASES[firstPart] ?? firstPart;
  return CITIES.find((c) => c.name === key) ?? null;
}

/**
 * Prefix/substring search over the fallback list — CitySearchInput ke liye.
 * "Del" -> Delhi, "Bom" -> Mumbai (Bombay alias se), "pur" -> Jaipur, Kanpur, Nagpur...
 * Prefix match pehle, phir substring match. Slow/no network par bhi suggestions milte hain.
 */
export function searchIndianCities(term: string, limit = 5): IndianCity[] {
  if (!term || typeof term !== "string") return [];
  const q = term.split(",")[0].trim().toLowerCase();
  if (q.length < 3) return [];
  const aliased = ALIASES[q] ?? q;
  const prefix: IndianCity[] = [];
  const contains: IndianCity[] = [];
  for (const c of CITIES) {
    if (c.name === aliased) {
      if (!prefix.includes(c)) prefix.unshift(c);
      continue;
    }
    if (c.name.startsWith(q)) prefix.push(c);
    else if (c.name.includes(q)) contains.push(c);
  }
  return [...prefix, ...contains].slice(0, limit);
}
