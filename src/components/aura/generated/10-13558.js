// Generated from Figma node 10:13558; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/10-13558/', import.meta.url).href.replace(/\/$/, '');
const imgStatusFalseStateDefault = `${assetPathPrefix}/13cef.svg`;
const imgStatusTrueStateDefault = `${assetPathPrefix}/6e60c.svg`;
const imgStatusFalseStateHovered = `${assetPathPrefix}/fea06.svg`;
const imgStatusTrueStateHovered = `${assetPathPrefix}/05553.svg`;
const imgStatusFalseStatePressed = `${assetPathPrefix}/35061.svg`;
const imgStatusTrueStatePressed = `${assetPathPrefix}/6d8ce.svg`;
const imgStatusFalseStateDisabled = `${assetPathPrefix}/6c2b4.svg`;
const imgStatusTrueStateDisabled = `${assetPathPrefix}/b4f4b.svg`;
export default function RadioButtons({ className, state = "Default", status = false }) {
    const isNotStatusAndDisabled = !status && state === "Disabled";
    const isNotStatusAndPressed = !status && state === "Pressed";
    const isStatusAndDefault = status && state === "Default";
    const isStatusAndDisabled = status && state === "Disabled";
    const isStatusAndHovered = status && state === "Hovered";
    const isStatusAndPressed = status && state === "Pressed";
    return (h("div", { className: className || `max-h-[24px] max-w-[24px] min-h-[24px] min-w-[24px] relative size-[24px] ${["Pressed", "Disabled"].includes(state) ? "" : "cursor-pointer"}`, id: isStatusAndDisabled ? "node-10_13580" : isNotStatusAndDisabled ? "node-10_13578" : isStatusAndPressed ? "node-10_13574" : isNotStatusAndPressed ? "node-10_13571" : isStatusAndHovered ? "node-10_13567" : !status && state === "Hovered" ? "node-10_13564" : isStatusAndDefault ? "node-10_13561" : "node-10_13559" },
        ["Default", "Disabled"].includes(state) && h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: isStatusAndDisabled ? imgStatusTrueStateDisabled : isNotStatusAndDisabled ? imgStatusFalseStateDisabled : isStatusAndDefault ? imgStatusTrueStateDefault : imgStatusFalseStateDefault }),
        ["Hovered", "Pressed"].includes(state) && (h("div", { className: "absolute inset-[-33.33%]" },
            h("img", { alt: "", className: "block max-w-none size-full", src: isStatusAndPressed ? imgStatusTrueStatePressed : isNotStatusAndPressed ? imgStatusFalseStatePressed : isStatusAndHovered ? imgStatusTrueStateHovered : imgStatusFalseStateHovered })))));
}
