// Everything personal lives here. Edit this file to change what the site says.

export const site = {
  name: "Ryan",
  fullName: "Ryan Krohne",
  title: "Ryan Krohne",
  description:
    "SWE @ Anduril. I like building cool stuff.",
  calendar: "https://cal.com/ryan-krohne",
  links: {
    email: "",
    github: "https://github.com/Ryan-Krohne",
    linkedin: "https://www.linkedin.com/in/ryankrohne/",
    x: "https://x.com",
  },
}

const githubPagesPath = ""

export function assetPath(path: string) {
  return `${githubPagesPath}${path}`
}

export type Photo = {
  src: string
  alt: string
  width: number
  height: number
}

// Photos for /photos. Drop image files in public/photos/ and list them here,
// in the order you want them shown.
export const photos: Photo[] = [
  { src: assetPath("/photos/snowy-sunset.jpg"), alt: "Contrails at sunset over a snowy parking lot", width: 1440, height: 1440 },
  { src: assetPath("/photos/snowy-road.jpg"), alt: "Empty tree-lined road during a snowfall", width: 1440, height: 1440 },
  { src: assetPath("/photos/pink-sky.jpg"), alt: "Pink clouds and a contrail framed by treetops", width: 1440, height: 1800 },
  { src: assetPath("/photos/park.jpg"), alt: "Wooden crate on a sunny lawn at the edge of a forest", width: 1440, height: 1080 },
  { src: assetPath("/photos/sun-rays.jpg"), alt: "Sun rays bursting from behind a cloud over treetops", width: 1440, height: 1440 },
  { src: assetPath("/photos/moon.jpg"), alt: "Glowing moon in a blue night sky framed by pine branches", width: 1440, height: 1081 },
  { src: assetPath("/photos/moonlit-leaves.jpg"), alt: "Long-exposure moon trail through layered leaves at night", width: 1440, height: 1080 },
  { src: assetPath("/photos/bare-trees.jpg"), alt: "Looking up at bare trees against a dusky sky", width: 1440, height: 1080 },
  { src: assetPath("/photos/rail-tracks.jpg"), alt: "Curving rail tracks through autumn trees on a foggy day", width: 1440, height: 1440 },
  { src: assetPath("/photos/harbor-ducks.jpg"), alt: "Two ducks on calm water in front of waterfront houses and boats", width: 1440, height: 1440 },
  { src: assetPath("/photos/alpaca.jpg"), alt: "Brown alpaca resting in front of a white barn with red doors", width: 1440, height: 1081 },
  { src: assetPath("/photos/pony.jpg"), alt: "White pony grazing at an open barn door", width: 1440, height: 1081 },
  { src: assetPath("/photos/sheep.jpg"), alt: "Three spotted Jacob sheep resting outside a barn", width: 1440, height: 1084 },
]
