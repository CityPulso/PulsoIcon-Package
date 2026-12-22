import type { FrameElement } from "./frame.js";
import type { RecipeState, Transition } from "./recipes.js";

import { animate } from "motion";

import { DASH_GAP, TRIGGER_SELECTOR } from "./frame.js";

/** Imperative control of a mounted icon (the React package's `IconHandle`). Both resolve when the motion has finished, or as soon as another call cuts it short. */
export interface IconHandle {
  /** Play the icon's motion (does nothing when the system asks for reduced motion, or when `animated` is false). */
  startAnimation: () => Promise<void>;
  /** Return to the resting frame. */
  stopAnimation: () => Promise<void>;
}

export interface PlayerOptions {
  /** false: the icon never moves. Default true. */
  animated?: boolean;
  /** Play on hover / focus of the closest interactive ancestor. Default true. */
  autoAnimated?: boolean;
}

export interface IconPlayer extends IconHandle {
  /** Applies new options (re-binds the hover / focus trigger). */
  update: (options: PlayerOptions) => void;
  /** Removes the listeners and stops any running motion. */
  destroy: () => void;
}

type Target = [element: Element, frame: FrameElement];

/** Pairs each moving frame element with the DOM element rendered for it (same tree, same order). */
function targets(svg: Element, frame: FrameElement): Target[] {
  const out: Target[] = [];
  const walk = (el: Element, f: FrameElement) => {
    if (f.motion) out.push([el, f]);
    f.children.forEach((child, i) => {
      const node = el.children[i];
      if (!node || node.tagName.toLowerCase() !== child.tag.toLowerCase()) throw new Error(`pulsoicon: rendered <${node?.tagName}> where <${child.tag}> was expected`);
      walk(node, child);
    });
  };
  walk(svg, frame);
  return out;
}

const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One state as motion `animate()` calls: the values, and the opacity on its own when it has its own timing. */
function play(element: Element, state: RecipeState) {
  const { transition = {}, ...values } = state;
  const { opacity: opacityTransition, ...timing } = transition;
  // Without pathSpacing, animate() makes the gap 1 − pathLength and the next dash shows as a dot at the end of the path.
  const run = (v: Record<string, unknown>, t: Transition) =>
    animate(element, (v.pathLength === undefined ? v : { ...v, pathSpacing: DASH_GAP }) as never, { ...t, ...(t.times ? { times: [...t.times] } : {}) } as never);
  if (opacityTransition && values.opacity !== undefined) {
    const { opacity, ...rest } = values;
    return [run(rest, timing), run({ opacity }, opacityTransition)];
  }
  return [run(values, timing)];
}

/**
 * Animates an icon rendered from `iconFrame` (each package renders the frame, this plays it):
 * hover / focus of the closest interactive ancestor plays it, leaving returns to rest, reduced motion keeps it still.
 */
export function playIcon(svg: SVGSVGElement, frame: FrameElement, options: PlayerOptions = {}): IconPlayer {
  let { animated = true, autoAnimated = true } = options;
  // The pivot (transform-origin, transform-box) is already in each element's inline style; motion keeps it.
  const list = targets(svg, frame).map(([element, f]) => ({ element, motion: f.motion! }));
  let running: { stop: () => void }[] = [];
  // Motion never settles `finished` of an animation it stopped, so a run that is cut short (played again, sent back to
  // rest, switched off, removed) resolves here: whoever awaits `startAnimation()` always gets to go on.
  let interrupt = () => {};
  const halt = () => {
    running.forEach((a) => a.stop());
    running = [];
    interrupt();
  };

  const run = async (state: "normal" | "animate") => {
    halt();
    const animations = list.flatMap(({ element, motion }) => play(element, motion[state]));
    running = animations;
    await Promise.race([Promise.all(animations.map((a) => a.finished)), new Promise<void>((resolve) => (interrupt = resolve))]);
  };
  const startAnimation = async () => {
    if (animated && !prefersReducedMotion()) await run("animate");
  };
  const stopAnimation = async () => {
    if (animated) await run("normal");
  };

  let unbind = () => {};
  const bind = () => {
    unbind();
    if (!animated || !autoAnimated) return;
    const trigger = svg.closest<HTMLElement>(TRIGGER_SELECTOR) ?? svg;
    const enter = () => void startAnimation();
    const leave = () => void stopAnimation();
    trigger.addEventListener("pointerenter", enter);
    trigger.addEventListener("pointerleave", leave);
    trigger.addEventListener("focusin", enter);
    trigger.addEventListener("focusout", leave);
    unbind = () => {
      trigger.removeEventListener("pointerenter", enter);
      trigger.removeEventListener("pointerleave", leave);
      trigger.removeEventListener("focusin", enter);
      trigger.removeEventListener("focusout", leave);
    };
  };
  bind();

  return {
    startAnimation,
    stopAnimation,
    update(next) {
      const wasAnimated = animated;
      animated = next.animated ?? true;
      autoAnimated = next.autoAnimated ?? true;
      if (wasAnimated && !animated) {
        halt();
        list.forEach(({ element, motion }) => play(element, { ...motion.normal, transition: { duration: 0 } }));
      }
      bind();
    },
    destroy() {
      unbind();
      halt();
    },
  };
}
