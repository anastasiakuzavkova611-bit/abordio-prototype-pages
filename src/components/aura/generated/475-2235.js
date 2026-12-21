// Generated from Figma node 475:2235; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/475-2235/', import.meta.url).href.replace(/\/$/, '');
const imgPlaceOutline24 = `${assetPathPrefix}/1428f.svg`;
const imgPlaceOutline25 = `${assetPathPrefix}/b10e2.svg`;
const imgChevronRightSmall24 = `${assetPathPrefix}/99b27.svg`;
const imgPlaceOutline26 = `${assetPathPrefix}/ce8f5.svg`;
const imgChevronRightSmall25 = `${assetPathPrefix}/25ffe.svg`;
const imgPlaceOutline27 = `${assetPathPrefix}/b0f24.svg`;
const imgPlaceOutline28 = `${assetPathPrefix}/36a72.svg`;
const imgPlaceOutline29 = `${assetPathPrefix}/5b45e.svg`;
export default function ListItem({ className, caption = true, icon = true, size = "M", state = "Default" }) {
    const isActiveAndM = state === "Active" && size === "M";
    const isActiveAndS = state === "Active" && size === "S";
    const isDefaultAndM = state === "Default" && size === "M";
    const isDefaultAndS = state === "Default" && size === "S";
    const isDisabledAndM = state === "Disabled" && size === "M";
    const isDisabledAndS = state === "Disabled" && size === "S";
    const isHoverAndM = state === "Hover" && size === "M";
    const isHoverAndS = state === "Hover" && size === "S";
    const isMAndIsActiveOrHoverOrDefault = size === "M" && ["Active", "Hover", "Default"].includes(state);
    const isSAndIsActiveOrHoverOrDefault = size === "S" && ["Active", "Hover", "Default"].includes(state);
    const isSkeletonAndM = state === "Skeleton" && size === "M";
    return (h("div", { className: className || `content-stretch flex relative w-[345px] ${isHoverAndM ? "bg-[#f5f7f9] gap-[var(--12,12px)] items-center pr-[4px] rounded-[var(--16,16px)]" : isActiveAndM ? "bg-[#ebebeb] gap-[var(--12,12px)] items-center pr-[4px] rounded-[var(--16,16px)]" : size === "M" && ["Disabled", "Default"].includes(state) ? "gap-[var(--12,12px)] items-center pr-[4px] rounded-[var(--16,16px)]" : isSkeletonAndM ? "bg-[#f5f7f9] gap-[var(--12,12px)] items-start rounded-[var(--16,16px)]" : isActiveAndS ? "bg-[#ebebeb] gap-[var(--8,8px)] items-center rounded-[8px]" : size === "S" && ["Disabled", "Default"].includes(state) ? "gap-[var(--8,8px)] items-center rounded-[var(--8,8px)]" : "bg-[#f5f7f9] gap-[var(--8,8px)] items-center rounded-[var(--8,8px)]"}`, id: isDefaultAndM ? "node-475_2228" : isHoverAndM ? "node-475_2225" : isActiveAndM ? "node-475_2230" : isDisabledAndM ? "node-475_2226" : isSkeletonAndM ? "node-475_2227" : isDefaultAndS ? "node-475_2231" : isHoverAndS ? "node-475_2229" : isActiveAndS ? "node-475_2233" : isDisabledAndS ? "node-475_2232" : "node-475_2234" },
        h("div", { className: `content-stretch flex items-center relative ${size === "M" ? "rounded-[var(--16,16px)]" : "rounded-[var(--12,12px)]"} shrink-0 ${size === "M" && ["Disabled", "Active", "Hover", "Default"].includes(state) ? "bg-[#f6f7f8] p-[10px]" : isSkeletonAndM ? "bg-[rgba(235,235,235,0)] p-[10px]" : ""}`, id: isDefaultAndM ? "node-475_2106" : isHoverAndM ? "node-475_2133" : isActiveAndM ? "node-475_2128" : isDisabledAndM ? "node-475_2123" : isSkeletonAndM ? "node-475_2118" : isDefaultAndS ? "node-475_2176" : isHoverAndS ? "node-475_2186" : isActiveAndS ? "node-475_2171" : isDisabledAndS ? "node-475_2181" : "node-475_2166", "data-name": "Content" },
            h("div", { className: `relative shrink-0 ${size === "M" ? "size-[24px]" : "size-[16px]"}`, id: isDefaultAndM ? "node-I475_2106-402_1192" : isHoverAndM ? "node-I475_2133-402_1192" : isActiveAndM ? "node-I475_2128-402_1192" : isDisabledAndM ? "node-I475_2123-402_1192" : isSkeletonAndM ? "node-I475_2118-402_1192" : isDefaultAndS ? "node-I475_2176-475_1399" : isHoverAndS ? "node-I475_2186-475_1399" : isActiveAndS ? "node-I475_2171-475_1399" : isDisabledAndS ? "node-I475_2181-475_1399" : "node-I475_2166-475_1399", "data-name": "place_outline_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: isMAndIsActiveOrHoverOrDefault ? imgPlaceOutline29 : isDisabledAndM ? imgPlaceOutline28 : isSkeletonAndM ? imgPlaceOutline27 : isSAndIsActiveOrHoverOrDefault ? imgPlaceOutline26 : isDisabledAndS ? imgPlaceOutline25 : imgPlaceOutline24 }))),
        h("div", { className: `content-stretch flex flex-[1_0_0] flex-col gap-[var(--2,2px)] items-start min-w-px py-[3px] relative ${isDisabledAndM ? '[word-break:break-word] font-["PT_Root_UI:Medium"] not-italic text-[#c8ccd0]' : size === "M" && ["Skeleton", "Active", "Hover", "Default"].includes(state) ? '[word-break:break-word] font-["PT_Root_UI:Medium"] not-italic' : ""}`, id: isDefaultAndM ? "node-475_2107" : isHoverAndM ? "node-475_2134" : isActiveAndM ? "node-475_2129" : isDisabledAndM ? "node-475_2124" : isSkeletonAndM ? "node-475_2119" : isDefaultAndS ? "node-475_2177" : isHoverAndS ? "node-475_2187" : isActiveAndS ? "node-475_2172" : isDisabledAndS ? "node-475_2182" : "node-475_2167", "data-name": "Layout" },
            h("p", { className: `leading-[20px] relative shrink-0 text-[14px] w-full ${isMAndIsActiveOrHoverOrDefault ? "text-[#2f3337]" : isDisabledAndM ? "" : isSkeletonAndM ? "text-[rgba(47,51,55,0)]" : isSAndIsActiveOrHoverOrDefault ? '[word-break:break-word] font-["PT_Root_UI:Medium"] not-italic text-[#2f3337]' : isDisabledAndS ? '[word-break:break-word] font-["PT_Root_UI:Medium"] not-italic text-[#c8ccd0]' : '[word-break:break-word] font-["PT_Root_UI:Medium"] not-italic text-[rgba(0,0,0,0)]'}`, id: isDefaultAndM ? "node-475_2108" : isHoverAndM ? "node-475_2135" : isActiveAndM ? "node-475_2130" : isDisabledAndM ? "node-475_2125" : isSkeletonAndM ? "node-475_2120" : isDefaultAndS ? "node-475_2178" : isHoverAndS ? "node-475_2188" : isActiveAndS ? "node-475_2173" : isDisabledAndS ? "node-475_2183" : "node-475_2168" }, "Amsterdam"),
            isMAndIsActiveOrHoverOrDefault && caption && (h("p", { className: "leading-[16px] relative shrink-0 text-[#7d7e7f] text-[12px] w-full", "data-node-id": "475:2131" }, "112 restaurants")),
            isSkeletonAndM && (h("p", { className: "leading-[16px] relative shrink-0 text-[12px] text-[rgba(125,126,127,0)] w-full", "data-node-id": "475:2121" }, "112 restaurants")),
            isDisabledAndM && caption && (h("p", { className: "leading-[16px] relative shrink-0 text-[12px] w-full", "data-node-id": "475:2126" }, "112 restaurants"))),
        ["Active", "Hover", "Default"].includes(state) && icon && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "705:442", "data-name": "chevron_right_small_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgChevronRightSmall25 }))),
        state === "Disabled" && icon && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "705:444", "data-name": "chevron_right_small_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgChevronRightSmall24 })))));
}
