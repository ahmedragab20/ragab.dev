export interface Problem {
  id: "lost" | "slow" | "unsafe" | "leaking" | "risky" | "unbuilt";
  name: string;
  quote: string;
  /** The word on the stamp once the engineer has been. */
  stamp: string;
  /** What the picture shows, before and after. */
  before: string;
  after: string;
  behind: string;
  first: string;
  proof: string;
}

export const problems: Problem[] = [
  {
    id: "lost",
    name: "Nobody knows the code",
    quote: "Our developer left, and nobody understands the code.",
    stamp: "Fixed",
    before:
      "The engine room is dark and full of tangled pipes. The engineer has gone and only a cap is left.",
    after:
      "The engine room is bright, every pipe has a label, and the engineer holds a written list.",
    behind:
      "It all lived in one person’s head. The product still runs, but nobody dares to change it.",
    first:
      "Read the code, write down how it works, and make sure the accounts, passwords and backups are in your hands.",
    proof:
      "I moved two older apps to a newer setup at BuildScan. Learning other people’s code is part of the job.",
  },
  {
    id: "slow",
    name: "Slow when it’s busy",
    quote: "It slows down just when we get busy.",
    stamp: "Fixed",
    before: "One open door on the ship and a long queue of customers waiting to get on board.",
    after: "All three doors are open and the queue is almost gone.",
    behind:
      "It was built for fewer people than you have now. One or two slow spots hold up everything else.",
    first:
      "Measure where the time goes when you’re busy, and fix the worst spot before touching anything else.",
    proof:
      "I built payments and subscriptions at Abwaab, a learning platform with over 2 million users.",
  },
  {
    id: "unsafe",
    name: "Is our data safe?",
    quote: "I’m not sure our customers’ data is safe.",
    stamp: "Safe",
    before:
      "At night a thief in a small boat takes customer records out of an open hatch in the ship.",
    after: "The hatch is locked, and the engineer shines a light on the thief, who has nothing.",
    behind:
      "Old logins that still work, software nobody has updated, and more people with access than you’d expect.",
    first:
      "Check who can get in and what they can see. Close what shouldn’t be open, then bring the software up to date.",
    proof:
      "I work full-stack on the core payments team at Foodics, where people trust the product with their money.",
  },
  {
    id: "leaking",
    name: "It keeps breaking",
    quote: "Something breaks every week.",
    stamp: "Fixed",
    before:
      "Water sprays from one long pipe in four places while the captain tries to hold the leaks shut.",
    after: "The pipe has one strong new section, the floor is dry, and the captain waves.",
    behind:
      "Often it’s one weak spot that shows up in different places. Each quick fix hides it for a while.",
    first: "Go back through the last few problems, find what they share, and fix that.",
    proof:
      "I lead the web work on Moasherat’s survey platform. It keeps people’s answers even when there’s no signal.",
  },
  {
    id: "risky",
    name: "Updates are risky",
    quote: "Every update feels like a gamble.",
    stamp: "Fixed",
    before:
      "A crate marked Update swings from a crane on a fraying rope, right above three worried customers.",
    after: "The engineer steadies the crate, and the customers stand safely behind a rail.",
    behind:
      "Nothing checks an update before it goes live, and there’s no quick way back when it goes wrong.",
    first: "Set up checks that run before every update, and a way to undo one in minutes.",
    proof: "I made diffing, an open source tool for reviewing code changes before they go in.",
  },
  {
    id: "unbuilt",
    name: "Nobody to build it",
    quote: "I know what to build next, but have nobody to build it.",
    stamp: "Built",
    before: "The captain points at the empty deck, where a water slide is only a dashed outline.",
    after: "The water slide is built, and people are using it.",
    behind: "Your team keeps the business going. Nobody owns the product itself.",
    first:
      "Sit down with you, pick the one feature that matters most, and plan the smallest version worth releasing.",
    proof: "I lead development at Gahwajix, and the main design system at Foodics.",
  },
];
