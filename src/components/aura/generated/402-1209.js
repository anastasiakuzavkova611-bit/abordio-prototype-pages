// Generated from Figma node 402:1209; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/402-1209/', import.meta.url).href.replace(/\/$/, '');
const imgTypeImageBackgroundNone = `${assetPathPrefix}/78617.png`;
const imgPlaceOutline24 = `${assetPathPrefix}/7b14c.svg`;
const imgPlaceOutline25 = `${assetPathPrefix}/095b6.svg`;
export default function Content({ className, background = "On", type = "Icon" }) {
    const isIconAndOff = type === "Icon" && background === "Off";
    const isImageAndNone = type === "Image" && background === "None";
    return (h("div", { className: className || `relative ${isIconAndOff ? "rounded-[var(--12,12px)]" : "rounded-[var(--16,16px)]"} ${isImageAndNone ? "size-[44px]" : isIconAndOff ? "content-stretch flex items-center" : "bg-[#ebebeb] content-stretch flex items-center p-[10px]"}`, id: isImageAndNone ? "node-402_1207" : isIconAndOff ? "node-475_1398" : "node-402_1208" },
        type === "Icon" && ["On", "Off"].includes(background) && (h("div", { className: `relative shrink-0 ${isIconAndOff ? "size-[16px]" : "size-[24px]"}`, id: isIconAndOff ? "node-475_1399" : "node-402_1192", "data-name": "place_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: isIconAndOff ? imgPlaceOutline25 : imgPlaceOutline24 }))),
        isImageAndNone && h("img", { alt: "", className: "absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--16,16px)] size-full", src: imgTypeImageBackgroundNone })));
}
