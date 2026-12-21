// Generated from Figma node 384:1135; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/384-1135/', import.meta.url).href.replace(/\/$/, '');
const imgMinusOutline24 = `${assetPathPrefix}/21f75.svg`;
const imgMinusOutline25 = `${assetPathPrefix}/edc8c.svg`;
const imgAddOutline24 = `${assetPathPrefix}/69d34.svg`;
const imgAddOutline25 = `${assetPathPrefix}/32f50.svg`;
function Button({ className, state = "Defauilt" }) {
    const isDisabled = state === "Disabled";
    const isHover = state === "Hover";
    const isPressed = state === "Pressed";
    return (h("div", { className: className || `content-stretch flex items-center p-[16px] relative rounded-[12px] ${isPressed ? "bg-[#e6e6e6]" : isHover ? "bg-[#ebebeb]" : "bg-[#f5f7f9]"}`, id: isDisabled ? "node-384_1100" : isPressed ? "node-384_1101" : isHover ? "node-384_1102" : "node-384_1103" },
        h("div", { className: "relative shrink-0 size-[24px]", id: isDisabled ? "node-384_1096" : isPressed ? "node-384_1091" : isHover ? "node-384_1086" : "node-384_1081", "data-name": "minus_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: isDisabled ? imgMinusOutline25 : imgMinusOutline24 }))));
}
export default function Stepper({ className, disabled = "None", hover = "None", pressed = "None" }) {
    const isLeftAndNoneAndNone = hover === "Left" && pressed === "None" && disabled === "None";
    const isNoneAndLeftAndNone = hover === "None" && pressed === "Left" && disabled === "None";
    const isNoneAndNoneAndAll = hover === "None" && pressed === "None" && disabled === "All";
    const isNoneAndNoneAndLeft = hover === "None" && pressed === "None" && disabled === "Left";
    const isNoneAndNoneAndRight = hover === "None" && pressed === "None" && disabled === "Right";
    const isNoneAndRightAndNone = hover === "None" && pressed === "Right" && disabled === "None";
    const isRightAndNoneAndNone = hover === "Right" && pressed === "None" && disabled === "None";
    return (h("div", { className: className || "bg-[#f5f7f9] content-stretch flex h-[56px] items-center justify-between relative rounded-[16px] w-[311px]", id: isNoneAndNoneAndAll ? "node-384_1222" : isNoneAndNoneAndRight ? "node-384_1210" : isNoneAndNoneAndLeft ? "node-384_1196" : isNoneAndLeftAndNone ? "node-384_1172" : isNoneAndRightAndNone ? "node-384_1160" : isLeftAndNoneAndNone ? "node-384_1146" : isRightAndNoneAndNone ? "node-384_1133" : "node-384_1134" },
        h(Button, { className: `content-stretch flex items-center p-[16px] relative rounded-[12px] shrink-0 ${isNoneAndLeftAndNone ? "bg-[#e6e6e6]" : isLeftAndNoneAndNone ? "bg-[#ebebeb]" : "bg-[#f5f7f9]"}`, state: hover === "None" && pressed === "None" && ["Left", "All"].includes(disabled) ? "Disabled" : isNoneAndLeftAndNone ? "Pressed" : isLeftAndNoneAndNone ? "Hover" : undefined }),
        h("div", { className: `[word-break:break-word] flex flex-col font-["PT_Root_UI:Medium"] justify-center leading-[0] not-italic relative shrink-0 text-[16px] whitespace-nowrap ${isNoneAndNoneAndAll ? "text-[#c8ccd0]" : "text-[#2f3337]"}`, id: isNoneAndNoneAndAll ? "node-384_1224" : isNoneAndNoneAndRight ? "node-384_1212" : isNoneAndNoneAndLeft ? "node-384_1198" : isNoneAndLeftAndNone ? "node-384_1174" : isNoneAndRightAndNone ? "node-384_1162" : isLeftAndNoneAndNone ? "node-384_1148" : isRightAndNoneAndNone ? "node-384_1125" : "node-384_565" },
            h("p", { className: "leading-[24px]" }, "1")),
        h("div", { className: `content-stretch flex items-center p-[16px] relative rounded-[12px] shrink-0 ${isNoneAndRightAndNone ? "bg-[#e6e6e6]" : isRightAndNoneAndNone ? "bg-[#ebebeb]" : "bg-[#f5f7f9]"}`, id: isNoneAndNoneAndAll ? "node-384_1225" : isNoneAndNoneAndRight ? "node-384_1213" : isNoneAndNoneAndLeft ? "node-384_1199" : isNoneAndLeftAndNone ? "node-384_1175" : isNoneAndRightAndNone ? "node-384_1163" : isLeftAndNoneAndNone ? "node-384_1149" : isRightAndNoneAndNone ? "node-384_1126" : "node-384_1110", "data-name": "Button" },
            h("div", { className: "relative shrink-0 size-[24px]", id: isNoneAndNoneAndAll ? "node-I384_1225-384_1096" : isNoneAndNoneAndRight ? "node-I384_1213-384_1096" : isNoneAndNoneAndLeft ? "node-I384_1199-384_1081" : isNoneAndLeftAndNone ? "node-I384_1175-384_1081" : isNoneAndRightAndNone ? "node-I384_1163-384_1091" : isLeftAndNoneAndNone ? "node-I384_1149-384_1081" : isRightAndNoneAndNone ? "node-I384_1126-384_1086" : "node-I384_1110-384_1081", "data-name": "minus_outline_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: hover === "None" && pressed === "None" && ["Right", "All"].includes(disabled) ? imgAddOutline25 : imgAddOutline24 })))));
}
