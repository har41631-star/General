import React from "react";
import { Composition } from "remotion";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/bridge/Bridge";
import { GradesShort, GRADES_FRAMES } from "./videos/grades/Grades";
import { EP1Short, EP1_FRAMES } from "./videos/eps/ep1";
import { EP2Short, EP2_FRAMES } from "./videos/eps/ep2";
import { EP3Short, EP3_FRAMES } from "./videos/eps/ep3";
import { EP4Short, EP4_FRAMES } from "./videos/eps/ep4";
import { EP5Short, EP5_FRAMES } from "./videos/eps/ep5";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="EP1" component={EP1Short} durationInFrames={EP1_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="EP2" component={EP2Short} durationInFrames={EP2_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="EP3" component={EP3Short} durationInFrames={EP3_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="EP4" component={EP4Short} durationInFrames={EP4_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="EP5" component={EP5Short} durationInFrames={EP5_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="GradesShort" component={GradesShort} durationInFrames={GRADES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BridgeShort" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
