import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";

interface UKFlagProps {
  width?: number;
  height?: number;
}

export function UKFlag({ width = 42, height = 42 }: UKFlagProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 42 42" fill="none">
      <G clipPath="url(#clip0_414_5431)">
        <Rect width="42" height="42" rx="21" fill="#F9F9F9" />
        <G clipPath="url(#clip1_414_5431)">
          <Path d="M0 0H42V42H0V0Z" fill="#012169" />
          <Path
            d="M42 0V5.25L26.4141 21L42 36.3398V42H36.5039L20.8359 26.5781L5.57812 42H0V36.4219L15.2578 21.082L0 6.07031V0H5.08594L20.8359 15.4219L36.0938 0H42Z"
            fill="white"
          />
          <Path
            d="M15.0938 26.5781L15.9961 29.3672L3.44531 42H0V41.7539L15.0938 26.5781ZM25.2656 25.5938L29.6953 26.25L42 38.3086V42L25.2656 25.5938ZM42 0L26.25 16.0781L25.9219 12.4688L38.2266 0H42ZM0 0.0820312L15.832 15.5859L10.9922 14.9297L0 4.01953V0.0820312Z"
            fill="#C8102E"
          />
          <Path
            d="M14.4375 0V42H27.5625V0H14.4375ZM0 14.4375V27.5625H42V14.4375H0Z"
            fill="white"
          />
          <Path
            d="M0 17.0625V24.9375H42V17.0625H0ZM17.0625 0V42H24.9375V0H17.0625Z"
            fill="#C8102E"
          />
        </G>
      </G>
      <Defs>
        <ClipPath id="clip0_414_5431">
          <Rect width="42" height="42" rx="21" fill="white" />
        </ClipPath>
        <ClipPath id="clip1_414_5431">
          <Rect width="42" height="42" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
