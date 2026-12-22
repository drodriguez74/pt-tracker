import { MdDirectionsBike, MdDirectionsRun, MdDirectionsWalk, MdPool, MdSelfImprovement, MdSportsGymnastics, MdSportsSoccer, MdBolt } from "react-icons/md";

const ICONS = {
  walk: MdDirectionsWalk, run: MdDirectionsRun, bike: MdDirectionsBike, swim: MdPool,
  yoga: MdSelfImprovement, stretch: MdSportsGymnastics, sport: MdSportsSoccer,
};

export default function ActivityIcon({ type, size = 22, color = "var(--muted)" }) {
  const Icon = ICONS[type] ?? MdBolt;
  return <Icon size={size} color={color} style={{ flexShrink: 0 }} aria-hidden="true" />;
}
