import type { FrameElement, IconData, IconSpec } from "pulsoicon-core";
import type { IconHandle, IconPlayer } from "pulsoicon-core/dom";
import type { CSSProperties, ForwardRefExoticComponent, ReactElement, RefAttributes, SVGProps } from "react";

import { createElement, forwardRef, useEffect, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef } from "react";
import { iconFrame } from "pulsoicon-core";
import { playIcon } from "pulsoicon-core/dom";

export type { IconMotion, IconNode, IconNodeTag, IconSpec, SolidNode, SolidRole } from "pulsoicon-core";
export type { IconHandle } from "pulsoicon-core/dom";

export interface BaseIconProps extends Omit<SVGProps<SVGSVGElement>, "ref"> {
  /** Width and height; numbers are pixels. Default 24. */
  size?: number | string;
  /** Stroke (and, when solid, fill) colour. Default `currentColor`. */
  color?: string;
  /** Stroke width in the 24-unit grid. Default 2. */
  strokeWidth?: number | string;
  /** Keep the stroke width constant in pixels whatever the size. */
  absoluteStrokeWidth?: boolean;
  /** Filled glyph instead of outline. Default false. */
  solid?: boolean;
}

/**
 * `animated={false}`: the icon never moves (ref and `play` do nothing).
 * Otherwise the ref and `play` always work; `autoAnimated` only decides whether hover / focus of the
 * closest interactive ancestor also plays it.
 */
export type AnimationProps =
  | { animated: false; autoAnimated?: never; play?: never }
  | {
      animated?: true;
      /** Play on hover / focus of the closest interactive ancestor. Default true. */
      autoAnimated?: boolean;
      /** true plays the motion, false returns to the resting frame. */
      play?: boolean;
    };

export type IconProps = BaseIconProps & AnimationProps;

/** `Omit` applied to each member of a union, so `DistributiveOmit<IconProps, "size">` keeps the animation checks. */
export type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export type PulsoIcon = ForwardRefExoticComponent<IconProps & RefAttributes<IconHandle>>;

/** Layout effects in the browser, so a play change starts the motion before the paint. On a server there is nothing to play, and React 18 warns about a layout effect there. */
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const specs = new WeakMap<PulsoIcon, IconSpec>();

/** The shapes and motions an icon was built from. */
export const iconSpec = (icon: PulsoIcon): IconSpec | undefined => specs.get(icon);

const camel = (name: string) => name.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

/** A frame's inline style (`name:value` pairs) as a React style object, in the same order. */
const styleOf = (style: string): CSSProperties => Object.fromEntries(style.split(";").map((pair) => [camel(pair.slice(0, pair.indexOf(":"))), pair.slice(pair.indexOf(":") + 1)]));

/** A frame's markup attributes as React props, in the same order (`stroke-width` is `strokeWidth`, `class` is `className`). */
function propsOf(attrs: Record<string, string>): Record<string, unknown> {
  const props: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(attrs)) props[name === "class" ? "className" : camel(name)] = name === "style" ? styleOf(value) : value;
  return props;
}

const render = (e: FrameElement, key: number): ReactElement => createElement(e.tag, { key, ...propsOf(e.attrs) }, ...e.children.map(render));

/**
 * Builds one animated icon from its shapes and choreography (`iconName` is the kebab-case name used in the CSS class).
 * It renders the resting frame from pulsoicon-core, and the core player moves it: hover / focus (or the ref handle) plays the motion.
 * Names and everyday props match lucide-react; the ref is an `IconHandle`, not the <svg> element.
 */
export function createIcon(displayName: string, iconName: string, spec: IconSpec): PulsoIcon {
  const data: IconData = { ...spec, name: displayName, key: iconName };
  const Icon = forwardRef<IconHandle, IconProps>((props, ref) => {
    const {
      size = 24,
      color = "currentColor",
      strokeWidth = 2,
      absoluteStrokeWidth = false,
      solid = false,
      animated = true,
      autoAnimated = true,
      play,
      className,
      style,
      ...rest
    } = props;
    const maskId = `pulsoicon${useId().replace(/[^\w-]/g, "")}`;
    const svg = useRef<SVGSVGElement>(null);
    const player = useRef<IconPlayer | undefined>(undefined);
    const options = useRef({ animated, autoAnimated });
    options.current = { animated, autoAnimated };
    // Only the drawing props shape the frame: a new frame remounts the player, so play / animated must not be read here.
    const frame = useMemo(
      () => iconFrame(data, { size, color, strokeWidth, absoluteStrokeWidth, solid, className, maskId }),
      [size, color, strokeWidth, absoluteStrokeWidth, solid, className, maskId],
    );
    const drawing = useMemo(() => ({ attrs: propsOf(frame.attrs), children: frame.children.map(render) }), [frame]);
    // After the icon left the page there is no player, so a late call (focus leaving a button whose icon was swapped out) does nothing.
    const handle = useMemo<IconHandle>(
      () => ({
        startAnimation: () => player.current?.startAnimation() ?? Promise.resolve(),
        stopAnimation: () => player.current?.stopAnimation() ?? Promise.resolve(),
      }),
      [],
    );
    useImperativeHandle(ref, () => handle, [handle]);

    // Layout effects, so a play change starts the motion before the browser paints.
    // A new drawing (solid, size …) means new elements to animate.
    useBrowserLayoutEffect(() => {
      const next = svg.current ? playIcon(svg.current, frame, options.current) : undefined;
      player.current = next;
      return () => {
        next?.destroy();
        if (player.current === next) player.current = undefined;
      };
    }, [frame]);
    useBrowserLayoutEffect(() => player.current?.update({ animated, autoAnimated }), [animated, autoAnimated]);
    useBrowserLayoutEffect(() => {
      if (animated && play !== undefined) void (play ? handle.startAnimation() : handle.stopAnimation());
    }, [animated, play, handle]);

    // The caller's style comes after the icon's own.
    const own = drawing.attrs.style as CSSProperties;
    return createElement("svg", { "aria-hidden": "true", ...rest, ...drawing.attrs, style: style ? { ...own, ...style } : own, ref: svg }, ...drawing.children);
  });
  Icon.displayName = displayName;
  specs.set(Icon, spec);
  return Icon;
}
