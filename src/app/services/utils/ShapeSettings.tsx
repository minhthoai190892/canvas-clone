import {
  Blend,
  Minus,
  Palette,
  Square,
  SquareRoundCorner,
  
} from "lucide-react";
import React from "react";
import FillColor from "../Shareable/FillColor";
import BorderColor from "../Shareable/BorderColor";
import BorderWidth from "../Shareable/BorderWidth";
import Opacity from "../Shareable/Opacity";
import BorderRadius from "../Shareable/BorderRadius";

export interface shapeSettingsListType {
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  component: React.ReactNode;
}

export const shapeSettingsList: shapeSettingsListType[] = [
  {
    name: "Fill",
    icon: Palette,
    component: <FillColor />,
  },
  {
    name: "Stroke Color",
    icon: Square,
    component: <BorderColor />,
  },
  {
    name: "Stroke Width",
    icon: Minus,
    component: <BorderWidth />,
  },
  {
    name: "Opacity",
    icon: Blend,
    component: <Opacity />,
  },
  {
    name: "Rounded Corner",
    icon: SquareRoundCorner,
    component: <BorderRadius />,
  },
  // {
  //   name: "Delete",
  //   icon: Trash,
  //   component: undefined,
  // },
];
