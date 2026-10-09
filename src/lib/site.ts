// Everything personal lives here. Edit this file to change what the site says.

export const site = {
  name: "Ryan",
  title: "Ryan — Software Engineer",
  description:
    "Software engineer. I like building cool stuff.",
  calendar: "https://cal.com/ryan-krohne",
  // Fill these in; empty links are hidden.
  links: {
    email: "",
    github: "",
    linkedin: "",
    x: "",
  },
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
  { src: "/photos/snowy-sunset.jpg", alt: "Contrails at sunset over a snowy parking lot", width: 1440, height: 1440 },
  { src: "/photos/snowy-road.jpg", alt: "Empty tree-lined road during a snowfall", width: 1440, height: 1440 },
  { src: "/photos/pink-sky.jpg", alt: "Pink clouds and a contrail framed by treetops", width: 1440, height: 1800 },
  { src: "/photos/park.jpg", alt: "Wooden crate on a sunny lawn at the edge of a forest", width: 1440, height: 1080 },
  { src: "/photos/sun-rays.jpg", alt: "Sun rays bursting from behind a cloud over treetops", width: 1440, height: 1440 },
  { src: "/photos/moon.jpg", alt: "Glowing moon in a blue night sky framed by pine branches", width: 1440, height: 1081 },
  { src: "/photos/moonlit-leaves.jpg", alt: "Long-exposure moon trail through layered leaves at night", width: 1440, height: 1080 },
  { src: "/photos/bare-trees.jpg", alt: "Looking up at bare trees against a dusky sky", width: 1440, height: 1080 },
  { src: "/photos/rail-tracks.jpg", alt: "Curving rail tracks through autumn trees on a foggy day", width: 1440, height: 1440 },
  { src: "/photos/harbor-ducks.jpg", alt: "Two ducks on calm water in front of waterfront houses and boats", width: 1440, height: 1440 },
  { src: "/photos/alpaca.jpg", alt: "Brown alpaca resting in front of a white barn with red doors", width: 1440, height: 1081 },
  { src: "/photos/pony.jpg", alt: "White pony grazing at an open barn door", width: 1440, height: 1081 },
  { src: "/photos/sheep.jpg", alt: "Three spotted Jacob sheep resting outside a barn", width: 1440, height: 1084 },
]
