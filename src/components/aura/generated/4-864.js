// Generated from Figma node 4:864; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/4-864/', import.meta.url).href.replace(/\/$/, '');
const imgLine = `${assetPathPrefix}/bb849.svg`;
const imgCancelOutline24 = `${assetPathPrefix}/a788b.svg`;
const imgInfoCircleOutline24 = `${assetPathPrefix}/c592a.svg`;
export default function TextArea({ className, state = "Default" }) {
    const isErrorEmpty = state === "Error Empty";
    const isErrorEmptyOrErrorFilled = ["Error Empty", "Error Filled"].includes(state);
    const isErrorFilled = state === "Error Filled";
    const isFilled = state === "Filled";
    const isFocusedEmpty = state === "Focused Empty";
    const isFocusedEmptyOrFocusedFilled = ["Focused Empty", "Focused Filled"].includes(state);
    const isFocusedFilled = state === "Focused Filled";
    const isFocusedFilledOrFilled = ["Focused Filled", "Filled"].includes(state);
    const isHover = state === "Hover";
    const isSkeleton = state === "Skeleton";
    return (h("div", { className: className || `content-stretch flex relative w-[400px] ${isSkeleton ? "flex-col items-start rounded-[var(--16,16px)]" : isErrorEmptyOrErrorFilled ? "flex-col gap-[var(--4,4px)] items-start" : isFilled ? "bg-white border border-[#c8ccd0] border-solid flex-col gap-[var(--8,8px)] h-[96px] items-start px-[var(--12,12px)] py-[var(--8,8px)] rounded-[var(--16,16px)]" : isFocusedEmptyOrFocusedFilled ? "bg-white border border-[#2072eb] border-solid flex-col gap-[var(--8,8px)] h-[96px] items-end px-[var(--12,12px)] py-[var(--8,8px)] rounded-[var(--16,16px)]" : isHover ? "bg-white border border-[#2072eb] border-solid gap-[var(--12,12px)] h-[52px] items-center p-[var(--12,12px)] rounded-[var(--16,16px)]" : "bg-white border border-[#c8ccd0] border-solid gap-[var(--12,12px)] h-[52px] items-center p-[var(--12,12px)] rounded-[var(--16,16px)]"}`, id: isSkeleton ? "node-4_912" : isErrorFilled ? "node-4_902" : isErrorEmpty ? "node-4_896" : isFilled ? "node-4_889" : isFocusedFilled ? "node-4_881" : isFocusedEmpty ? "node-4_873" : isHover ? "node-4_869" : "node-4_865" },
        ["Focused Empty", "Focused Filled", "Filled"].includes(state) && (h("div", { className: "content-stretch flex gap-[12px] items-start justify-center relative shrink-0", id: isFilled ? "node-4_890" : isFocusedFilled ? "node-4_882" : "node-4_874", "data-name": "Content" },
            h("div", { className: `content-stretch flex flex-col items-start justify-center relative shrink-0 w-[340px] ${isFocusedFilledOrFilled ? '[word-break:break-word] font-["PT_Root_UI:Medium"] gap-[4px] leading-[0] not-italic' : "gap-[8px]"}`, id: isFilled ? "node-4_892" : isFocusedFilled ? "node-4_884" : "node-4_876", "data-name": "Layout" },
                h("div", { className: `flex flex-col justify-center relative shrink-0 text-[#7d7e7f] text-[12px] whitespace-nowrap ${isFocusedFilledOrFilled ? "" : '[word-break:break-word] font-["PT_Root_UI:Medium"] leading-[0] not-italic'}`, id: isFilled ? "node-4_893" : isFocusedFilled ? "node-4_885" : "node-4_877" },
                    h("p", { className: "leading-[16px]" }, "Label")),
                h("div", { className: `flex justify-center relative shrink-0 ${isFocusedFilledOrFilled ? "flex-col min-w-full text-[#2f3337] text-[16px] w-[min-content]" : "h-[16px] items-center w-0"}`, id: isFilled ? "node-4_894" : isFocusedFilled ? "node-4_886" : "node-4_878" },
                    isFocusedFilledOrFilled && h("p", { className: "leading-[24px]" }, "Text"),
                    isFocusedEmpty && (h("div", { className: "flex-none rotate-90" },
                        h("div", { className: "h-0 relative w-[16px]", "data-name": "Line" },
                            h("div", { className: "absolute inset-[-0.5px_0_0_0]" },
                                h("img", { alt: "", className: "block max-w-none size-full", src: imgLine }))))))),
            isFocusedEmptyOrFocusedFilled && (h("div", { className: "relative shrink-0 size-[24px]", id: isFocusedFilled ? "node-14_1164" : "node-14_1152", "data-name": "cancel_outline_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline24 }))))),
        ["Error Empty", "Error Filled", "Skeleton"].includes(state) && (h("div", { className: `content-stretch flex relative shrink-0 ${isSkeleton ? "flex-col gap-[var(--4,4px)] h-[96px] items-start min-h-[52px] min-w-[56px] w-full" : isErrorFilled ? "bg-white border border-[#f12727] border-solid flex-col gap-[var(--8,8px)] h-[96px] items-end px-[var(--12,12px)] py-[var(--8,8px)] rounded-[var(--16,16px)] w-[400px]" : "bg-white border border-[#f12727] border-solid gap-[var(--12,12px)] h-[52px] items-center p-[var(--12,12px)] rounded-[var(--16,16px)] w-full"}`, id: isSkeleton ? "node-4_913" : isErrorFilled ? "node-4_903" : "node-4_897", "data-name": "Input" },
            isErrorEmpty && (h(Fragment, null,
                h("div", { className: "[word-break:break-word] flex flex-[1_0_0] flex-col font-['PT_Root_UI:Medium'] justify-center leading-[0] min-w-px not-italic relative text-[#7d7e7f] text-[16px]", "data-node-id": "4:899" },
                    h("p", { className: "leading-[24px]" }, "Text area")),
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1174", "data-name": "info_circle_outline_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgInfoCircleOutline24 })))),
            isErrorFilled && (h("div", { className: "content-stretch flex gap-[12px] items-start justify-center relative shrink-0 w-full", "data-node-id": "4:904", "data-name": "Content" },
                h("div", { className: "[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['PT_Root_UI:Medium'] gap-[4px] items-start justify-center leading-[0] min-w-px not-italic relative", "data-node-id": "4:906", "data-name": "Layout" },
                    h("div", { className: "flex flex-col justify-center relative shrink-0 text-[#7d7e7f] text-[12px] whitespace-nowrap", "data-node-id": "4:907" },
                        h("p", { className: "leading-[16px]" }, "Label")),
                    h("div", { className: "flex flex-col justify-center min-w-full relative shrink-0 text-[#2f3337] text-[16px] w-[min-content]", "data-node-id": "4:908" },
                        h("p", { className: "leading-[24px]" }, "Text"))),
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1169", "data-name": "cancel_outline_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgCancelOutline24 })))),
            isSkeleton && h("div", { className: "bg-[#f5f7f9] flex-[1_0_0] min-h-px relative rounded-[var(--16,16px)] w-full", "data-node-id": "I4:913;2512:1961", "data-name": "Input" }))),
        ["Default", "Hover", "Error Empty", "Error Filled"].includes(state) && (h("div", { className: `[word-break:break-word] flex flex-col font-["PT_Root_UI:Medium"] justify-center leading-[0] not-italic relative ${isErrorFilled ? "min-w-full shrink-0 text-[#f12727] text-[12px] w-[min-content]" : isErrorEmpty ? "shrink-0 text-[#f12727] text-[12px] w-full" : "flex-[1_0_0] min-w-px text-[#7d7e7f] text-[16px]"}`, id: isErrorFilled ? "node-4_911" : isErrorEmpty ? "node-4_901" : isHover ? "node-4_871" : "node-4_867" },
            h("p", { className: isErrorEmptyOrErrorFilled ? "leading-[16px]" : "leading-[24px]" }, isErrorEmptyOrErrorFilled ? "Helper text" : isHover ? "Text area" : "Text area")))));
}
