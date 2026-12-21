// Generated from Figma node 491:1658; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/491-1658/', import.meta.url).href.replace(/\/$/, '');
const imgArticleBoxOutline24 = `${assetPathPrefix}/28805.svg`;
export default function CardMenu({ className }) {
    return (h("div", { className: className || "bg-white content-stretch flex gap-[var(--12,12px)] items-center justify-center overflow-clip pb-[var(--16,16px)] pt-[var(--12,12px)] px-[var(--16,16px)] relative rounded-[var(--16,16px)] w-[361px]", "data-node-id": "491:1658", "data-name": "Card menu" },
        h("p", { className: "[word-break:break-word] flex-[1_0_0] font-['PT_Root_UI:Bold'] leading-[24px] min-w-px not-italic relative text-[#2f3337] text-[20px]", "data-node-id": "488:1397" }, "Menu"),
        h("div", { className: "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative shrink-0", "data-node-id": "490:1579", "data-name": "Buttons" },
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "I490:1579;2:222" }, "View in full"),
            h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "I490:1579;14:1529", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgArticleBoxOutline24 })))));
}
