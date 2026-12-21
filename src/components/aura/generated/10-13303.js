// Generated from Figma node 10:13303; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/10-13303/', import.meta.url).href.replace(/\/$/, '');
const imgArrowLeftOutline24 = `${assetPathPrefix}/bc438.svg`;
export default function BreadCrumbs({ className, quantity = "1" }) {
    const is1 = quantity === "1";
    const is2Or3Or4 = ["2", "3", "4"].includes(quantity);
    const is3 = quantity === "3";
    const is3Or4 = ["3", "4"].includes(quantity);
    const is4 = quantity === "4";
    return (h("div", { className: className || `content-stretch flex gap-[var(--8,8px)] items-center relative ${is1 ? "" : '[word-break:break-word] font-["PT_Root_UI:Bold"] leading-[24px] not-italic text-[#7d7e7f] text-[16px] whitespace-nowrap'}`, id: is4 ? "node-10_13317" : is3 ? "node-10_13311" : is1 ? "node-10_13308" : "node-10_13304" },
        is2Or3Or4 && (h(Fragment, null,
            h("p", { className: "relative shrink-0", id: is4 ? "node-10_13318" : is3 ? "node-10_13312" : "node-10_13305" }, "Text"),
            h("p", { className: "relative shrink-0", id: is4 ? "node-10_13319" : is3 ? "node-10_13313" : "node-10_13306" }, "\u2022"),
            h("p", { className: "relative shrink-0", id: is4 ? "node-10_13320" : is3 ? "node-10_13314" : "node-10_13307" }, "Text"))),
        is3Or4 && (h(Fragment, null,
            h("p", { className: "relative shrink-0", id: is4 ? "node-10_13321" : "node-10_13315" }, "\u2022"),
            h("p", { className: "relative shrink-0", id: is4 ? "node-10_13322" : "node-10_13316" }, "Text"))),
        is1 && (h(Fragment, null,
            h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "10:13309", "data-name": "arrow_left_outline_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgArrowLeftOutline24 })),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#7d7e7f] text-[16px] whitespace-nowrap", "data-node-id": "10:13310" }, "Text"))),
        is4 && (h(Fragment, null,
            h("p", { className: "relative shrink-0", "data-node-id": "10:13323" }, "\u2022"),
            h("p", { className: "relative shrink-0", "data-node-id": "10:13324" }, "Text")))));
}
