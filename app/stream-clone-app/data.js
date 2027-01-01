// Titles for the streaming clone. Artwork is either genuinely public domain
// (Popeye, Felix, Addams Family, Bewitched, Dick Van Dyke) or a free photo that
// suits the title. Never add official posters or stills: they are copyrighted.
export const TITLES = [
  { id: "spiderman", img: "skyline", title: "Spider-Man", year: 2002, genre: "Superhero", c: "#1b3a5c", rating: "U/A 13+", featured: true, desc: "A shy high-school student gains spider-like powers and learns to protect New York City." },
  { id: "avengers", img: "lightning", title: "The Avengers", year: 2012, genre: "Superhero", c: "#3b3360", tag: "Recently added" },
  { id: "b99", img: "police-car", title: "Brooklyn Nine-Nine", year: 2013, genre: "Comedy", seasons: 8, c: "#1f6fb2" },
  { id: "friends", img: "green-sofa", title: "FRIENDS", year: 1994, genre: "Comedy", seasons: 10, c: "#616a6b" },
  { id: "office", img: "desk", title: "The Office", year: 2005, genre: "Comedy", seasons: 9, c: "#34495e" },
  { id: "seinfeld", img: "restaurant", title: "Seinfeld", year: 1989, genre: "Comedy", seasons: 9, c: "#b7950b" },
  { id: "bigbang", img: "blackboard", title: "The Big Bang Theory", year: 2007, genre: "Comedy", seasons: 12, c: "#1a5276" },
  { id: "themiddle", img: "cottage", title: "The Middle", year: 2009, genre: "Comedy", seasons: 9, c: "#2e86c1" },
  { id: "addams", img: "addams-family", title: "The Addams Family", year: 1964, genre: "Classic sitcom", seasons: 2, c: "#333", tag: "Recently added" },
  { id: "bewitched", img: "bewitched", title: "Bewitched", year: 1964, genre: "Classic sitcom", seasons: 8, c: "#444" },
  { id: "vandyke", img: "dick-van-dyke", title: "The Dick Van Dyke Show", year: 1961, genre: "Classic sitcom", seasons: 5, c: "#444" },
  { id: "naruto", img: "ramen", title: "Naruto", year: 2002, genre: "Anime", seasons: 5, c: "#b0561f", tag: "New Episode" },
  { id: "onepiece", img: "night-ship", title: "One Piece", year: 1999, genre: "Anime", seasons: 20, c: "#1c3350", tag: "New Episode" },
  { id: "pokemon", img: "tokyo", title: "Pokémon", year: 1997, genre: "Anime", seasons: 25, c: "#156a72" },
  { id: "yourname", img: "mount-fuji", title: "Your Name", year: 2016, genre: "Anime", c: "#2d6fb0" },
  { id: "totoro", img: "misty-forest", title: "My Neighbor Totoro", year: 1988, genre: "Anime", c: "#2e4a3a" },
  { id: "nemo", img: "clownfish", title: "Finding Nemo", year: 2003, genre: "Kids", c: "#c05a1c" },
  { id: "lionking", img: "lion", title: "The Lion King", year: 1994, genre: "Kids", c: "#5b4226" },
  { id: "toystory", img: "toy-train", title: "Toy Story", year: 1995, genre: "Kids", c: "#3f7f77" },
  { id: "frozen", img: "snowy-lake", title: "Frozen", year: 2013, genre: "Kids", c: "#5f7480" },
  { id: "up", img: "balloons", title: "Up", year: 2009, genre: "Kids", c: "#187c86" },
  { id: "popeye", img: "popeye", title: "Popeye the Sailor", year: 1933, genre: "Cartoon", c: "#333" },
  { id: "felix", img: "felix-the-cat", title: "Felix the Cat", year: 1922, genre: "Cartoon", c: "#333" },
];

export const ROWS = [
  { title: "New on StreamFlix", ids: ["avengers", "naruto", "onepiece", "addams", "nemo"] },
  { title: "Continue Watching for you", ids: ["b99", "friends", "naruto", "themiddle", "toystory"] },
  { title: "Your Next Watch", ids: ["spiderman", "bigbang", "lionking", "office", "totoro"] },
  { title: "Top 10 Shows Today", ids: ["friends", "onepiece", "b99", "pokemon", "seinfeld"], ranked: true },
  { title: "Famous Sitcoms", ids: ["office", "friends", "seinfeld", "bigbang", "b99"] },
  { title: "Anime", ids: ["naruto", "onepiece", "pokemon", "yourname", "totoro"] },
  { title: "Children & Family Movies", ids: ["nemo", "lionking", "toystory", "frozen", "up"] },
  { title: "Classic Cartoons and Sitcoms", ids: ["popeye", "felix", "addams", "bewitched", "vandyke"] },
];

// Nothing here streams the real shows, so Play runs a Kane CLI video instead.
// Titles take turns through the list, and the same title always gets the same one.
const KANE_VIDEOS = ["agent-drift", "browser", "evidence", "flaky", "coverage", "cost"];
export function videoFor(id) {
  const i = Math.max(0, TITLES.findIndex((t) => t.id === id));
  return `/videos/kane-cli-${KANE_VIDEOS[i % KANE_VIDEOS.length]}.mp4`;
}

export function getTitle(id) {
  return TITLES.find((t) => t.id === id);
}
export function titlesByIds(ids) {
  return ids.map((id) => getTitle(id)).filter(Boolean);
}
