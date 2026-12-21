// Generated from Figma node 384:1104; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/384-1104/', import.meta.url).href.replace(/\/$/, '');
const imgMinusOutline24 = `${assetPathPrefix}/21f75.svg`;
const imgMinusOutline25 = `${assetPathPrefix}/edc8c.svg`;
export default function Button({ className, state = "Defauilt" }) {
    const isDisabled = state === "Disabled";
    const isHover = state === "Hover";
    const isPressed = state === "Pressed";
    return (h("div", { className: className || `content-stretch flex items-center p-[16px] relative rounded-[12px] ${isPressed ? "bg-[#e6e6e6]" : isHover ? "bg-[#ebebeb]" : "bg-[#f5f7f9]"}`, id: isDisabled ? "node-384_1100" : isPressed ? "node-384_1101" : isHover ? "node-384_1102" : "node-384_1103" },
        h("div", { className: "relative shrink-0 size-[24px]", id: isDisabled ? "node-384_1096" : isPressed ? "node-384_1091" : isHover ? "node-384_1086" : "node-384_1081", "data-name": "minus_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: isDisabled ? imgMinusOutline25 : imgMinusOutline24 }))));
}
