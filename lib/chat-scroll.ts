// lib/chat-scroll.ts — chat page ka scroll/keyboard behaviour, dono chat
// pages (app/chat/page.tsx aur app/chat/[id]/page.tsx) ke liye ek jagah.
//
// Problem (30 Dec 2026, mobile Chrome): keyboard khulte hi page jump karta
// tha. Wajah teen thi —
//   1. Viewport ka default interactive-widget "resizes-visual" hai: keyboard
//      khulne par 100dvh wala layout nahi sikudta, browser input dikhane ke
//      liye poore page ko upar scroll kar deta hai (header gayab, jump).
//      Fix app/chat/layout.tsx me hai: interactiveWidget "resizes-content".
//   2. endRef.scrollIntoView() har scrollable ancestor ko scroll karta hai,
//      window ko bhi — chat ke neeche SEO section hai, isliye window
//      scrollable hai aur page kheench jaata tha.
//   3. Auto-scroll bina shart tha: user upar purane message padh raha ho,
//      tab bhi naya message/typing indicator use zabardasti neeche kheench
//      deta tha.
//
// Yahan ka niyam: scroll sirf chat ke andar wale container ka, sirf tab jab
// user pehle se neeche ke paas ho (ya usne khud message bheja ho).
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, DependencyList } from "react";

// User neeche se itne px ke andar hai to "neeche hi hai" maano — naya
// message aane par smooth scroll chalega. Isse upar padh raha hai to
// use wahin rehne do.
export const STICK_THRESHOLD_PX = 160;

export function distanceFromBottom(el: {
  scrollHeight: number;
  scrollTop: number;
  clientHeight: number;
}): number {
  return el.scrollHeight - el.scrollTop - el.clientHeight;
}

export function isNearBottom(
  el: { scrollHeight: number; scrollTop: number; clientHeight: number },
  threshold: number = STICK_THRESHOLD_PX,
): boolean {
  return distanceFromBottom(el) <= threshold;
}

// Keyboard khula maanne ki seema: visual viewport, layout viewport se
// itna chhota ho to keyboard khula hai (iOS par innerHeight nahi badalta).
export function isKeyboardOpen(visualHeight: number, layoutHeight: number): boolean {
  return visualHeight < layoutHeight * 0.85;
}

export function useChatScroll(deps: DependencyList, forceScroll = false) {
  const scrollElRef = useRef<HTMLElement | null>(null);
  // Shuru me neeche chipka hua: history load hote hi aakhiri message dikhe.
  const stickToBottomRef = useRef(true);
  const [rootHeight, setRootHeight] = useState<number | undefined>(undefined);

  const setScrollRef = useCallback((el: HTMLElement | null) => {
    scrollElRef.current = el;
  }, []);

  const handleScroll = useCallback(() => {
    const el = scrollElRef.current;
    if (el) stickToBottomRef.current = isNearBottom(el);
  }, []);

  // visualViewport: jahan interactive-widget kaam nahi karta (iOS Safari),
  // wahan bhi chat ki height keyboard ke upar wali jagah ke barabar rakho,
  // taaki input box keyboard ke peeche na jaaye aur browser page ko scroll
  // karke use dikhane ki koshish na kare. Pinch-zoom (scale !== 1) par
  // height nahi badalte.
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const update = () => {
      if (vv.scale !== 1) return;
      setRootHeight(Math.round(vv.height));
      // Keyboard khula hai aur browser ne page ko upar scroll kar diya hai
      // to wapas upar le aao — header/input apni jagah rahen, jump na ho.
      if (isKeyboardOpen(vv.height, window.innerHeight) && window.scrollY !== 0) {
        window.scrollTo(0, 0);
      }
    };
    update();
    vv.addEventListener("resize", update);
    return () => vv.removeEventListener("resize", update);
  }, []);

  // Naya message / typing / image preview: sirf andar wala container
  // scroll karo (window kabhi nahi), aur sirf tab jab user neeche ke paas
  // ho ya usne khud message bheja ho (forceScroll). History pehli baar
  // load ho to doori zyada hoti hai — wahan smooth ki jagah seedha jump,
  // taaki poori history scroll hoti na dikhe.
  useEffect(() => {
    const el = scrollElRef.current;
    if (!el) return;
    if (forceScroll) stickToBottomRef.current = true;
    if (!stickToBottomRef.current) return;
    const far = distanceFromBottom(el) > el.clientHeight * 1.5;
    el.scrollTo({ top: el.scrollHeight, behavior: far ? "auto" : "smooth" });
    // deps caller deta hai (messages, loading, imagePreview).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const rootStyle: CSSProperties | undefined =
    rootHeight === undefined ? undefined : { height: rootHeight };

  return { setScrollRef, handleScroll, rootStyle };
}
