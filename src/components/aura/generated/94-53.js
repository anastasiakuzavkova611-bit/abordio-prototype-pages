// Generated from Figma node 94:53; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/94-53/', import.meta.url).href.replace(/\/$/, '');
const imgStateOn = `${assetPathPrefix}/149a5.svg`;
const imgStateOnlyCheck = `${assetPathPrefix}/2efc0.svg`;
const imgStateDisabledOn = `${assetPathPrefix}/f66d2.svg`;
export default function CheckboxItem({ className, state = "off" }) {
    const isDisabled = state === "disabled";
    const isDisabledOn = state === "disabled on";
    const isOff = state === "off";
    const isOnlyCheck = state === "Only check";
    return (h("div", { className: className || `relative size-[20px] ${isDisabled ? "bg-[#f5f7f9] border-2 border-[#c8ccd0] border-solid overflow-clip rounded-[var(--4,4px)]" : isOff ? "bg-white border-2 border-[#c8ccd0] border-solid overflow-clip rounded-[var(--4,4px)]" : ""}`, id: isDisabled ? "node-94_61" : isDisabledOn ? "node-94_59" : isOff ? "node-94_58" : isOnlyCheck ? "node-94_56" : "node-94_54" }, ["on", "Only check", "disabled on"].includes(state) && h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: isDisabledOn ? imgStateDisabledOn : isOnlyCheck ? imgStateOnlyCheck : imgStateOn })));
}
