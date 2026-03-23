import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";

interface FranceFlagProps {
  width?: number;
  height?: number;
}

export function FranceFlag({ width = 42, height = 42 }: FranceFlagProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 42 42" fill="none">
      <G clipPath="url(#clip0_414_5441)">
        <Rect width="42" height="42" rx="21" fill="#F9F9F9" />
        <G clipPath="url(#clip1_414_5441)">
          <Path d="M0 0H42V42H0V0Z" fill="white" />
          <Path d="M0 0H14.0027V42H0V0Z" fill="#002654" />
          <Path d="M27.9973 0H42V42H27.9973V0Z" fill="#CE1126" />
        </G>
      </G>
      <Defs>
        <ClipPath id="clip0_414_5441">
          <Rect width="42" height="42" rx="21" fill="white" />
        </ClipPath>
        <ClipPath id="clip1_414_5441">
          <Rect width="42" height="42" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
