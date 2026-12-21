// Generated from Figma node 10:13353; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/10-13353/', import.meta.url).href.replace(/\/$/, '');
const imgCancelOutline24 = `${assetPathPrefix}/0543a.svg`;
const imgCancelOutline25 = `${assetPathPrefix}/f955b.svg`;
const imgCancelOutline26 = `${assetPathPrefix}/b2326.svg`;
const imgCancelOutline27 = `${assetPathPrefix}/fbd5d.svg`;
const imgCancelOutline28 = `${assetPathPrefix}/5d3c5.svg`;
const imgCancelOutline29 = `${assetPathPrefix}/173fa.svg`;
const imgCancelOutline30 = `${assetPathPrefix}/2d4b5.svg`;
const imgCancelOutline31 = `${assetPathPrefix}/1c031.svg`;
const imgCancelOutline32 = `${assetPathPrefix}/b3939.svg`;
const imgCancelOutline33 = `${assetPathPrefix}/1efb0.svg`;
const imgCancelOutline34 = `${assetPathPrefix}/65a92.svg`;
const imgCancelOutline35 = `${assetPathPrefix}/acb28.svg`;
const imgCancelOutline36 = `${assetPathPrefix}/f7ee5.svg`;
const imgCancelOutline37 = `${assetPathPrefix}/64c79.svg`;
export default function Chips({ className, iconLeft = true, iconRight = true, size = "S", state = "Default", text = true, type = "Primary" }) {
    const isActiveAndMAndSecondary = state === "Active" && size === "M" && type === "Secondary";
    const isActiveAndSAndPrimary = state === "Active" && size === "S" && type === "Primary";
    const isActiveAndSAndSecondary = state === "Active" && size === "S" && type === "Secondary";
    const isActiveAndSAndText = state === "Active" && size === "S" && type === "Text";
    const isDefaultAndSAndPrimary = state === "Default" && size === "S" && type === "Primary";
    const isDefaultAndSAndText = state === "Default" && size === "S" && type === "Text";
    const isDefaultAndSAndSecondary = state === "Default" && size === "S" && type === "Secondary";
    const isDisableAndMAndSecondary = state === "Disable" && size === "M" && type === "Secondary";
    const isDisableAndSAndPrimary = state === "Disable" && size === "S" && type === "Primary";
    const isDisableAndSAndSecondary = state === "Disable" && size === "S" && type === "Secondary";
    const isDisableAndSAndText = state === "Disable" && size === "S" && type === "Text";
    const isHoverAndMAndSecondary = state === "Hover" && size === "M" && type === "Secondary";
    const isHoverAndSAndPrimary = state === "Hover" && size === "S" && type === "Primary";
    const isHoverAndSAndSecondary = state === "Hover" && size === "S" && type === "Secondary";
    const isHoverAndSAndText = state === "Hover" && size === "S" && type === "Text";
    const isMAndSecondaryAndIsActiveOrHover = size === "M" && type === "Secondary" && ["Active", "Hover"].includes(state);
    const isMAndSecondaryAndIsDefaultOrText = size === "M" && type === "Secondary" && ["Default", "Text"].includes(state);
    const isSAndPrimaryAndIsDefaultOrActiveOrHoverOrText = size === "S" && type === "Primary" && ["Default", "Active", "Hover", "Text"].includes(state);
    const isSAndSecondaryAndIsActiveOrHover = size === "S" && type === "Secondary" && ["Active", "Hover"].includes(state);
    const isTextAndMAndSecondary = state === "Text" && size === "M" && type === "Secondary";
    const isTextAndSAndPrimary = state === "Text" && size === "S" && type === "Primary";
    const isTextAndSAndSecondary = state === "Text" && size === "S" && type === "Secondary";
    return (h("div", { style: type === "Secondary" && state === "Text" ? "border-radius:0" : size === "M" ? "border-radius:var(--aura-radius-12,12px)" : "border-radius:var(--aura-radius-10,10px)", className: className || `content-stretch flex gap-[var(--4,4px)] items-center justify-center relative ${isTextAndSAndSecondary ? "h-[32px] px-[var(--0,0px)] py-[6px]" : isTextAndSAndPrimary ? "h-[32px] px-[var(--12,12px)] py-[6px] rounded-[var(--24,24px)]" : isDisableAndSAndPrimary ? "bg-[#ebebeb] h-[32px] px-[var(--12,12px)] py-[6px] rounded-[var(--24,24px)]" : isHoverAndSAndPrimary ? "bg-[#ffe8e5] h-[32px] px-[var(--12,12px)] py-[6px] rounded-[var(--24,24px)]" : isActiveAndSAndPrimary ? "bg-[#fff1f0] border border-[#ff6c53] border-solid h-[32px] px-[var(--12,12px)] py-[6px] rounded-[var(--24,24px)]" : isActiveAndSAndText ? "bg-[#ff6c53] h-[32px] min-w-[52px] px-[var(--12,12px)] py-[6px] rounded-[var(--12,12px)]" : isHoverAndSAndText ? "bg-[#ebebeb] h-[32px] min-w-[52px] px-[var(--12,12px)] py-[6px] rounded-[var(--12,12px)]" : isDefaultAndSAndText ? "bg-[#f5f7f9] h-[32px] min-w-[52px] px-[var(--12,12px)] py-[6px] rounded-[var(--12,12px)]" : isDisableAndSAndText ? "h-[32px] min-w-[52px] px-[var(--12,12px)] py-[6px] rounded-[var(--12,12px)]" : isDefaultAndSAndPrimary ? "bg-[#fff1f0] h-[32px] px-[var(--12,12px)] py-[6px] rounded-[var(--24,24px)]" : isDefaultAndSAndSecondary ? "bg-[#f5f7f9] h-[32px] px-[var(--8,8px)] py-[6px] rounded-[var(--24,24px)]" : isDisableAndSAndSecondary ? "bg-[#ebebeb] h-[32px] px-[var(--8,8px)] py-[6px] rounded-[var(--24,24px)]" : isHoverAndSAndSecondary ? "bg-[#7d7e7f] h-[32px] px-[var(--8,8px)] py-[6px] rounded-[var(--24,24px)]" : isActiveAndSAndSecondary ? "bg-[#2f3337] h-[32px] px-[var(--8,8px)] py-[6px] rounded-[var(--24,24px)]" : isHoverAndMAndSecondary ? "bg-[#7d7e7f] h-[44px] px-[var(--12,12px)] py-[10px] rounded-[var(--24,24px)]" : isActiveAndMAndSecondary ? "bg-[#2f3337] h-[44px] px-[var(--12,12px)] py-[10px] rounded-[var(--24,24px)]" : isDisableAndMAndSecondary ? "bg-[#ebebeb] h-[44px] px-[var(--12,12px)] py-[10px] rounded-[var(--24,24px)]" : isTextAndMAndSecondary ? "h-[44px] px-[var(--0,0px)] py-[10px]" : "bg-[#f5f7f9] h-[44px] px-[var(--12,12px)] py-[10px] rounded-[var(--24,24px)]"}`, id: isTextAndSAndSecondary ? "node-10_13390" : isTextAndSAndPrimary ? "node-318_1151" : isDisableAndSAndPrimary ? "node-318_1131" : isHoverAndSAndPrimary ? "node-318_1111" : isActiveAndSAndPrimary ? "node-318_1091" : isActiveAndSAndText ? "node-386_1702" : isHoverAndSAndText ? "node-386_1698" : isDisableAndSAndText ? "node-386_1704" : isDefaultAndSAndText ? "node-386_1688" : isDefaultAndSAndPrimary ? "node-318_604" : isDefaultAndSAndSecondary ? "node-10_13386" : isDisableAndSAndSecondary ? "node-10_13382" : isHoverAndSAndSecondary ? "node-10_13378" : isActiveAndSAndSecondary ? "node-10_13374" : isHoverAndMAndSecondary ? "node-10_13370" : isActiveAndMAndSecondary ? "node-10_13366" : isDisableAndMAndSecondary ? "node-10_13362" : isTextAndMAndSecondary ? "node-10_13358" : "node-10_13354" },
        isSAndPrimaryAndIsDefaultOrActiveOrHoverOrText && iconLeft && (h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "318:605", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline36 }))),
        isSAndPrimaryAndIsDefaultOrActiveOrHoverOrText && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#ff6c53] text-[16px] whitespace-nowrap", id: isTextAndSAndPrimary ? "node-318_1153" : isHoverAndSAndPrimary ? "node-318_1113" : isActiveAndSAndPrimary ? "node-318_1093" : "node-318_606" }, "Recent")),
        isSAndPrimaryAndIsDefaultOrActiveOrHoverOrText && iconRight && (h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "318:607", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline37 }))),
        size === "S" && type === "Text" && ["Default", "Disable", "Hover", "Active"].includes(state) && (h("div", { className: "content-stretch flex items-center justify-center relative shrink-0 w-[44px]", id: isActiveAndSAndText ? "node-450_1394" : isHoverAndSAndText ? "node-450_1395" : isDisableAndSAndText ? "node-450_1396" : "node-450_1353" },
            size === "S" && type === "Text" && ["Default", "Hover"].includes(state) && text && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] whitespace-nowrap", "data-node-id": "386:1690" }, "10:00")),
            isDisableAndSAndText && text && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#c8ccd0] text-[16px] whitespace-nowrap", "data-node-id": "386:1705" }, "10:00")),
            isActiveAndSAndText && text && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap", "data-node-id": "386:1703" }, "10:00")))),
        isMAndSecondaryAndIsDefaultOrText && iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "10:13355", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline24 }))),
        isMAndSecondaryAndIsDefaultOrText && text && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] whitespace-nowrap", "data-node-id": "10:13356" }, "Chips name")),
        isMAndSecondaryAndIsDefaultOrText && iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "10:13357", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline25 }))),
        isMAndSecondaryAndIsActiveOrHover && iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "10:13367", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline28 }))),
        isMAndSecondaryAndIsActiveOrHover && text && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap", "data-node-id": "10:13368" }, "Chips name")),
        isMAndSecondaryAndIsActiveOrHover && iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "10:13369", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline29 }))),
        isSAndSecondaryAndIsActiveOrHover && iconLeft && (h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "10:13375", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline30 }))),
        isSAndSecondaryAndIsActiveOrHover && text && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap", "data-node-id": "10:13376" }, "Recent")),
        isSAndSecondaryAndIsActiveOrHover && iconRight && (h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "10:13377", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline31 }))),
        state === "Disable" && size === "S" && ["Secondary", "Primary"].includes(type) && iconLeft && (h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "10:13383", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline32 }))),
        size === "S" && type === "Secondary" && ["Default", "Text"].includes(state) && iconLeft && (h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "10:13387", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline34 }))),
        isDisableAndMAndSecondary && iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "10:13363", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline26 }))),
        isDisableAndMAndSecondary && text && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#b5b7ba] text-[16px] whitespace-nowrap", "data-node-id": "10:13364" }, "Chips name")),
        isDisableAndMAndSecondary && iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "10:13365", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline27 }))),
        isDisableAndSAndSecondary && text && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#b5b7ba] text-[16px] whitespace-nowrap", "data-node-id": "10:13384" }, "Recent")),
        isDisableAndSAndSecondary && iconRight && (h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "10:13385", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline33 }))),
        isDefaultAndSAndSecondary && text && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] whitespace-nowrap", "data-node-id": "10:13388" }, "Recent")),
        isDefaultAndSAndSecondary && iconRight && (h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "10:13389", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline35 }))),
        isDisableAndSAndPrimary && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#b5b7ba] text-[16px] whitespace-nowrap", "data-node-id": "318:1133" }, "Recent")),
        isDisableAndSAndPrimary && iconRight && (h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "318:1134", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline33 }))),
        isTextAndSAndSecondary && text && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] whitespace-nowrap", "data-node-id": "10:13392" }, "Most visited")),
        isTextAndSAndSecondary && iconRight && (h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "10:13393", "data-name": "cancel_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline35 })))));
}
