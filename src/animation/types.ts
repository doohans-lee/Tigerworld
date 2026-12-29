export type MotionPresetId = 'prowl' | 'gallop' | 'roar' | 'pounce' | 'rest';

export type ArtStyleId = 'minhwa' | 'sumuk' | 'hanji';

export type BackdropId = 'moonlight' | 'sunset' | 'snow' | 'bamboo';

export type CoatId = 'golden' | 'white' | 'amber';

export type StudioTab = 'animate' | 'pose' | 'scenes';

export interface LimbPose {
  /** Upper segment angle relative to torso vertical (radians, +forward / -back) */
  upper: number;
  /** Lower segment bend angle relative to upper (radians, +forward / -back) */
  lower: number;
  /** Paw angle relative to lower segment (radians) */
  paw: number;
}

export interface TigerPose {
  /** Horizontal offset inside stage space (normalized world units) */
  rootX: number;
  /** Vertical hip/torso center offset from default ground-standing height (px, +down, -up) */
  rootY: number;
  /** Torso pitch angle (radians, +nose down, -nose up) */
  bodyPitch: number;
  /** Torso vertical breathing/flex factor (-1 to 1) */
  spineFlex: number;
  /** Torso horizontal stretch factor (0.85 to 1.2) */
  bodyStretch: number;
  /** Neck angle relative to torso (radians) */
  neckAngle: number;
  /** Head tilt angle relative to neck (radians) */
  headAngle: number;
  /** Ear angle/flatten (0 = perked upright, 1 = flattened back) */
  earFlatten: number;
  /** Jaw open factor (0 = closed, 1 = wide roar) */
  jawOpen: number;
  /** Eye openness (0 = closed blink, 1 = wide open) */
  eyeOpen: number;
  /** Brow furrow intensity (0 = calm, 1 = fierce roar) */
  browFierce: number;
  /** Tail joint angles from base to tip (6 segments, radians relative to parent) */
  tail: [number, number, number, number, number, number];
  /** Limbs: frontNear, frontFar, backNear, backFar */
  frontNear: LimbPose;
  frontFar: LimbPose;
  backNear: LimbPose;
  backFar: LimbPose;
  /** Visual effect triggers (0 to 1) */
  roarWave: number;
  dustImpulse: number;
  groundScrollSpeed: number;
}

export interface CustomKeyframe {
  id: string;
  label: string;
  /** Normalized position within a custom pose sequence (0..1) */
  pose: TigerPose;
}

export interface TimelineClip {
  id: string;
  motion: MotionPresetId;
  /** Number of cycles to play (for presets) or duration multiplier */
  durationSec: number;
  label: string;
  /** Optional custom keyframe pose if this clip is a held/blended pose */
  customPose?: TigerPose;
}

export interface StudioSettings {
  fps: number;
  speed: number;
  intensity: number;
  cameraZoom: number;
  wind: number;
  onionSkin: boolean;
  showShadow: boolean;
  showOutline: boolean;
  showSeal: boolean;
  soundEnabled: boolean;
  loop: boolean;
  artStyle: ArtStyleId;
  backdrop: BackdropId;
  coat: CoatId;
  facing: 1 | -1;
}

export interface StudioProject {
  version: number;
  title: string;
  settings: StudioSettings;
  clips: TimelineClip[];
  savedPoses: CustomKeyframe[];
}

export interface MotionPresetMeta {
  id: MotionPresetId;
  name: string;
  shortDesc: string;
  defaultDurationSec: number;
  cycleSeconds: number;
  framesPerCycle: number;
  hasRoar: boolean;
}
