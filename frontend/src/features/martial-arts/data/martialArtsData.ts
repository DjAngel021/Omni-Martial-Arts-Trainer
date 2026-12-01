
export type MartialArtTheme = {
  name: string;
  mode: "light" | "dark";
  colors: {
    background: string;
    surface: string;
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    muted: string;
    border: string;
  };
};

export type MartialArt = {
  name: string;
  slug: string;
  origin: string;
  category: string;
  summary: string;
  description: string;
  history: string;
  characteristics: string[];
  beginnerFocus: string[];
  theme: MartialArtTheme;
};

export const martialArts: MartialArt[] = [
  {
    name: "Karate",
    slug: "karate",
    origin: "Okinawa, Japan",
    category: "Striking",
    summary:
      "A striking martial art built around punches, kicks and disciplined movement.",
    description:
      "Karate is a martial art that uses striking techniques, defensive movements, stances and structured practice. Students develop coordination, control, balance and discipline.",
    history:
      "Karate developed in Okinawa through local fighting traditions and influences from Chinese martial arts. It later spread internationally, with different styles developing their own approaches.",
    characteristics: [
      "Punches and kicks",
      "Blocks and defensive movements",
      "Stances and footwork",
      "Kata and structured practice",
    ],
    beginnerFocus: [
      "Basic stances and posture",
      "Straight punches and fundamental blocks",
      "Basic kicks",
      "Balance, control and coordination",
    ],
    theme: {
      name: "Traditional Dojo",
      mode: "light",
      colors: {
        background: "#F3F7FC",
        surface: "#FFFFFF",
        primary: "#174A85",
        secondary: "#3678B8",
        accent: "#A9C9E8",
        text: "#172B45",
        muted: "#64748B",
        border: "#D8E2EE",
      },
    },
  },
  {
    name: "Judo",
    slug: "judo",
    origin: "Japan",
    category: "Grappling",
    summary:
      "A grappling martial art focused on throws, balance and control.",
    description:
      "Judo uses throws, pins and other grappling techniques. It teaches practitioners how to use timing, balance and technique rather than relying only on physical strength.",
    history:
      "Judo was founded by Jigoro Kano in Japan in 1882. It developed from earlier Japanese jujutsu traditions and became an internationally practised martial art and Olympic sport.",
    characteristics: [
      "Throwing techniques",
      "Balance breaking",
      "Ground control",
      "Safe falling techniques",
    ],
    beginnerFocus: [
      "Basic movement and gripping",
      "Ukemi (breakfall practice)",
      "Balance and posture",
      "Fundamental throwing principles",
    ],
    theme: {
        name: "Judo Dojo",
        mode: "light",
        colors: {
            background: "#F7F3F2",
            surface: "#FFFFFF",
            primary: "#762D3D",
            secondary: "#A64D5D",
            accent: "#E8C9CD",
            text: "#30242A",
            muted: "#796B70",
            border: "#E2D4D7",
        },
        },
  },
  {
    name: "Taekwondo",
    slug: "taekwondo",
    origin: "Korea",
    category: "Striking",
    summary:
      "A Korean martial art recognised for its dynamic kicking techniques.",
    description:
      "Taekwondo combines kicking and hand techniques with movement, forms, discipline and controlled sparring. Many schools place particular emphasis on kicking skills.",
    history:
      "Taekwondo developed in Korea during the twentieth century, drawing on Korean martial traditions and influences from other martial arts. Different organisations and styles have their own histories and curricula.",
    characteristics: [
      "Dynamic kicking techniques",
      "Fast footwork",
      "Hand strikes and blocks",
      "Forms and controlled sparring",
    ],
    beginnerFocus: [
      "Basic ready stance",
      "Fundamental blocks and punches",
      "Front and roundhouse kicks",
      "Flexibility and balance",
    ],
    theme: {
        name: "Taekwondo Academy",
        mode: "light",
        colors: {
            background: "#F1F8F4",
            surface: "#FFFFFF",
            primary: "#16734A",
            secondary: "#2FA875",
            accent: "#B8E5CE",
            text: "#18352A",
            muted: "#657C70",
            border: "#D0E6D9",
        },
        },
  },
  {
    name: "Muay Thai",
    slug: "muay-thai",
    origin: "Thailand",
    category: "Striking",
    summary:
      "A striking art known for punches, kicks, elbows and knees.",
    description:
      "Muay Thai is a Thai striking martial art that uses punches, kicks, elbows and knee strikes. Training commonly develops conditioning, timing, distance management and defensive skills.",
    history:
      "Muay Thai developed in Thailand from regional fighting traditions. It evolved into a modern combat sport while retaining important cultural and ceremonial elements.",
    characteristics: [
      "Punching combinations",
      "Kicks and knee strikes",
      "Elbow techniques",
      "Clinch positioning and control",
    ],
    beginnerFocus: [
      "Fighting stance and guard",
      "Basic punches",
      "Fundamental kicks",
      "Footwork and defensive movement",
    ],
    theme: {
      name: "Fighter's Arena",
      mode: "dark",
      colors: {
        background: "#171C27",
        surface: "#222936",
        primary: "#E45A4F",
        secondary: "#B92732",
        accent: "#D5A7A0",
        text: "#F3F0EA",
        muted: "#B5B3B0",
        border: "#414957",
      },
    },
  },
];
