export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** "photo" = photographed on site. "design" = design view of an elevation. */
  kind: "photo" | "design";
};

const dir = "/images/projects";

/** To add a project: put the image in public/images/projects and add a line here. */
export const projects: ProjectImage[] = [
  { src: `${dir}/night-elevation.jpg`, width: 1330, height: 2364, kind: "photo", alt: "Three-storey home at night with warm strip lighting and a brick-clad tower" },
  { src: `${dir}/grey-white-balcony.jpg`, width: 1200, height: 1600, kind: "photo", alt: "Grey and white home with glass balconies and patterned gold screens" },
  { src: `${dir}/twin-balcony-block.jpg`, width: 896, height: 896, kind: "design", alt: "Design view of a dark three-level building with framed balconies and parking" },
  { src: `${dir}/concrete-structure.jpg`, width: 1179, height: 1568, kind: "photo", alt: "Pair of homes under construction with framed concrete balconies" },
  { src: `${dir}/black-marble-gold.jpg`, width: 1179, height: 1530, kind: "design", alt: "Elevation in black marble with gold trim and timber ceilings" },
  { src: `${dir}/brick-planter-balcony.jpg`, width: 1536, height: 2048, kind: "photo", alt: "Home with brick cladding, planted balconies and a lit upper terrace" },
  { src: `${dir}/arched-screen.jpg`, width: 670, height: 938, kind: "design", alt: "Design view of a curved elevation with an arched patterned screen" },
  { src: `${dir}/facade-finishing.jpg`, width: 1179, height: 1435, kind: "photo", alt: "Worker on scaffolding finishing the front of a modern home" },
  { src: `${dir}/living-room.jpg`, width: 1536, height: 2048, kind: "photo", alt: "Living room with a large sectional sofa, pendant lights and marble flooring" },
  { src: `${dir}/terracotta-frame.jpg`, width: 1024, height: 1536, kind: "design", alt: "Design view of a tall terracotta-framed elevation with dark metal screens" },
  { src: `${dir}/terracotta-jali.jpg`, width: 1536, height: 1500, kind: "photo", alt: "Home with a red jali screen and a deep framed balcony behind trees" },
  { src: `${dir}/concrete-brick-frame.jpg`, width: 600, height: 1100, kind: "design", alt: "Design view of a home with concrete-framed balconies, brick and a timber gate" },
];
