import { At, Image, Stack, Text, type ChoiceSkin, type Color } from "@dec-development/rimeweave/ui";

export function binding(background: ChoiceSkin["background"]): ChoiceSkin {
  return {
    background,
    button: "textures/ui/tab.png",
    selected: "textures/ui/chosen.png",
    hover: "textures/ui/focus.png",
    ink: "#472919",
    label: "#fff2c5",
  };
}

export function bookPage(icon: `textures/${string}.png`, heading: string, value: string, hint: string, lines: string[]) {
  const caption = (y: number, text: string, color: Color) =>
    At(0, y, Text(text, { width: 90, height: 12, align: "center", color, shadow: false }));
  return Stack([
    caption(6, heading, "#fff1bf"),
    At(25, 33, Image(icon, 40, 40)),
    caption(89, value, "#fff2c5"),
    caption(109, hint, "#ffdb76"),
    ...lines.map((line, i) => At(108, 54 + i * 16,
      Text(line, { width: 208, height: 13, color: i ? "#392516" : "#672919", shadow: false }))),
  ]);
}
