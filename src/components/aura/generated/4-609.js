// Generated from Figma node 4:609; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/4-609/', import.meta.url).href.replace(/\/$/, '');
const imgSpinner24 = `${assetPathPrefix}/e4441.svg`;
const imgSpinner25 = `${assetPathPrefix}/0a683.svg`;
const imgLine = `${assetPathPrefix}/bb849.svg`;
const imgLine1 = `${assetPathPrefix}/17c4e.svg`;
const imgDeleteText24 = `${assetPathPrefix}/3b564.svg`;
const imgInfoCircleOutline24 = `${assetPathPrefix}/c592a.svg`;
const imgDeleteText25 = `${assetPathPrefix}/202cb.svg`;
const imgSpinner26 = `${assetPathPrefix}/c77c7.svg`;
const imgSpinner27 = `${assetPathPrefix}/f11f1.svg`;
export default function Input({ className, iconLeft = true, iconRight = true, state = "Default" }) {
    const isDefaultOrHover = ["Default", "Hover"].includes(state);
    const isDisabledEmpty = state === "Disabled Empty";
    const isDisabledFilled = state === "Disabled Filled";
    const isErrorEmpty = state === "Error Empty";
    const isErrorEmptyOrErrorFilled = ["Error Empty", "Error Filled"].includes(state);
    const isErrorFilled = state === "Error Filled";
    const isFilled = state === "Filled";
    const isFocusedEmpty = state === "Focused Empty";
    const isFocusedEmptyOrFocusedFilled = ["Focused Empty", "Focused Filled"].includes(state);
    const isFocusedFilled = state === "Focused Filled";
    const isHover = state === "Hover";
    const isSkeleton = state === "Skeleton";
    return (h("div", { className: className || `content-stretch flex min-w-[56px] relative w-[400px] ${isSkeleton ? "flex-col gap-[var(--4,4px)] h-[52px] items-start min-h-[52px] rounded-[var(--16,16px)]" : isDisabledFilled ? "bg-[#f5f7f9] border border-[#c8ccd0] border-solid flex-col gap-[var(--8,8px)] h-[52px] items-start justify-center min-h-[52px] px-[var(--12,12px)] py-[var(--8,8px)] rounded-[var(--16,16px)]" : isDisabledEmpty ? "bg-[#f5f7f9] border border-[#c8ccd0] border-solid gap-[var(--12,12px)] h-[52px] items-center p-[var(--12,12px)] rounded-[var(--16,16px)]" : isErrorFilled ? "flex-col gap-[var(--4,4px)] items-start" : isErrorEmpty ? "flex-col gap-[var(--4,4px)] h-[72px] items-start min-h-[52px]" : isFilled ? "bg-white border border-[#c8ccd0] border-solid flex-col gap-[var(--8,8px)] h-[52px] items-start justify-center min-h-[52px] px-[var(--12,12px)] py-[var(--8,8px)] rounded-[var(--16,16px)]" : isFocusedEmptyOrFocusedFilled ? "bg-white border border-[#2072eb] border-solid flex-col gap-[var(--8,8px)] h-[52px] items-start justify-center min-h-[52px] px-[var(--12,12px)] py-[var(--8,8px)] rounded-[var(--16,16px)]" : isHover ? "bg-white border border-[#2072eb] border-solid gap-[var(--12,12px)] h-[52px] items-center min-h-[52px] p-[var(--12,12px)] rounded-[var(--16,16px)]" : "bg-white border border-[#c8ccd0] border-solid gap-[var(--12,12px)] h-[52px] items-center min-h-[52px] p-[var(--12,12px)] rounded-[var(--16,16px)]"}`, id: isSkeleton ? "node-4_670" : isDisabledFilled ? "node-4_662" : isDisabledEmpty ? "node-4_657" : isErrorFilled ? "node-4_648" : isErrorEmpty ? "node-4_642" : isFilled ? "node-4_635" : isFocusedFilled ? "node-4_625" : isFocusedEmpty ? "node-4_618" : isHover ? "node-4_614" : "node-4_610" },
        ["Error Empty", "Error Filled", "Skeleton"].includes(state) && (h("div", { className: `relative rounded-[var(--16,16px)] w-full ${isSkeleton ? "bg-[#f5f7f9] h-[56px] shrink-0" : isErrorFilled ? "bg-white border border-[#f12727] border-solid content-stretch flex gap-[var(--12,12px)] h-[52px] items-center p-[var(--12,12px)] shrink-0" : "bg-white border border-[#f12727] border-solid content-stretch flex flex-[1_0_0] gap-[var(--12,12px)] items-center min-h-px p-[var(--12,12px)]"}`, id: isSkeleton ? "node-4_671" : isErrorFilled ? "node-4_649" : "node-4_643", "data-name": "Input" },
            isErrorEmpty && (h(Fragment, null,
                h("div", { className: "[word-break:break-word] flex flex-[1_0_0] flex-col font-['PT_Root_UI:Medium'] h-full justify-center leading-[0] min-w-px not-italic relative text-[#7d7e7f] text-[16px]", "data-node-id": "4:645" },
                    h("p", { className: "leading-[24px]" }, "\u0424\u0430\u043C\u0438\u043B\u0438\u044F")),
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1104", "data-name": "info_circle_outline_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgInfoCircleOutline24 })))),
            isErrorFilled && (h(Fragment, null,
                h("div", { className: "[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['PT_Root_UI:Medium'] items-start leading-[0] min-w-px not-italic relative", "data-node-id": "4:651", "data-name": "Content" },
                    h("div", { className: "flex flex-col justify-center relative shrink-0 text-[#7d7e7f] text-[12px] w-full", "data-node-id": "4:652" },
                        h("p", { className: "leading-[16px]" }, "\u0424\u0430\u043C\u0438\u043B\u0438\u044F")),
                    h("div", { className: "flex flex-col justify-center relative shrink-0 text-[#2f3337] text-[16px] w-full", "data-node-id": "4:653" },
                        h("p", { className: "leading-[24px]" }, "\u041D\u043E\u0432\u0438\u043A\u043E\u0432\u0430"))),
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1112", "data-name": "delete text_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgDeleteText25 })),
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1109", "data-name": "info_circle_outline_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgInfoCircleOutline24 })))))),
        ["Filled", "Error Empty", "Error Filled", "Disabled Filled"].includes(state) && (h("div", { className: `flex relative shrink-0 w-full ${isErrorEmptyOrErrorFilled ? '[word-break:break-word] flex-col font-["PT_Root_UI:Medium"] justify-center leading-[0] not-italic text-[#f12727] text-[12px]' : "content-stretch gap-[var(--12,12px)] items-center"}`, id: isDisabledFilled ? "node-4_663" : isErrorFilled ? "node-4_656" : isErrorEmpty ? "node-4_647" : "node-4_636" },
            isErrorEmptyOrErrorFilled && h("p", { className: "leading-[16px]" }, "Helper text"),
            isFilled && iconLeft && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1089", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            isFilled && (h("div", { className: "[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['PT_Root_UI:Medium'] items-start leading-[0] min-w-px not-italic relative", "data-node-id": "4:638", "data-name": "Content" },
                h("div", { className: "flex flex-col justify-center relative shrink-0 text-[#7d7e7f] text-[12px] w-full", "data-node-id": "4:639" },
                    h("p", { className: "leading-[16px]" }, "\u0424\u0430\u043C\u0438\u043B\u0438\u044F")),
                h("div", { className: "flex flex-col justify-center relative shrink-0 text-[#2f3337] text-[16px] w-full", "data-node-id": "4:640" },
                    h("p", { className: "leading-[24px]" }, "\u041D\u043E\u0432\u0438\u043A\u043E\u0432\u0430")))),
            isFilled && iconRight && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1094", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 }))),
            isDisabledFilled && iconLeft && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1137", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            isDisabledFilled && (h(Fragment, null,
                h("div", { className: "[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['PT_Root_UI:Medium'] items-start leading-[0] min-w-px not-italic relative text-[#7d7e7f]", "data-node-id": "4:665", "data-name": "Content" },
                    h("div", { className: "flex flex-col justify-center relative shrink-0 text-[12px] w-full", "data-node-id": "4:666" },
                        h("p", { className: "leading-[16px]" }, "\u0424\u0430\u043C\u0438\u043B\u0438\u044F")),
                    h("div", { className: "flex flex-col justify-center relative shrink-0 text-[16px] w-full", "data-node-id": "4:667" },
                        h("p", { className: "leading-[24px]" }, "\u041D\u043E\u0432\u0438\u043A\u043E\u0432\u0430"))),
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1123", "data-name": "delete text_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgDeleteText25 })))),
            isDisabledFilled && iconRight && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1132", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 }))))),
        isDefaultOrHover && iconLeft && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1045", "data-name": "spinner_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
        isDefaultOrHover && (h("div", { className: "[word-break:break-word] flex flex-[1_0_0] flex-col font-['PT_Root_UI:Medium'] justify-center leading-[0] min-w-px not-italic relative text-[#7d7e7f] text-[16px]", id: isHover ? "node-4_616" : "node-4_612" },
            h("p", { className: "leading-[24px]" }, "\u0424\u0430\u043C\u0438\u043B\u0438\u044F"))),
        isDefaultOrHover && iconRight && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1054", "data-name": "spinner_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 }))),
        isFocusedEmptyOrFocusedFilled && (h("div", { className: "content-stretch flex gap-[var(--12,12px)] items-center relative shrink-0 w-full", id: isFocusedFilled ? "node-4_626" : "node-4_619", "data-name": "Content" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1069", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            h("div", { className: `content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px relative ${isFocusedFilled ? "" : "gap-[8px]"}`, id: isFocusedFilled ? "node-4_628" : "node-4_621", "data-name": "Layout" },
                h("div", { className: "[word-break:break-word] flex flex-col font-['PT_Root_UI:Medium'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#7d7e7f] text-[12px] w-[min-content]", id: isFocusedFilled ? "node-4_629" : "node-4_622" },
                    h("p", { className: "leading-[16px]" }, "\u0424\u0430\u043C\u0438\u043B\u0438\u044F")),
                isFocusedEmpty && (h("div", { className: "flex h-[16px] items-center justify-center relative shrink-0 w-0", "data-node-id": "4:623" },
                    h("div", { className: "flex-none rotate-90" },
                        h("div", { className: "h-0 relative w-[16px]", "data-name": "Line" },
                            h("div", { className: "absolute inset-[-0.5px_0_0_0]" },
                                h("img", { alt: "", className: "block max-w-none size-full", src: imgLine })))))),
                isFocusedFilled && (h("div", { className: "content-stretch flex gap-[2px] items-center relative shrink-0", "data-node-id": "4:630", "data-name": "Text line" },
                    h("div", { className: "[word-break:break-word] flex flex-col font-['PT_Root_UI:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#2f3337] text-[16px] whitespace-nowrap", "data-node-id": "4:631" },
                        h("p", { className: "leading-[24px]" }, "\u041D")),
                    h("div", { className: "flex h-[16px] items-center justify-center relative shrink-0 w-0", "data-node-id": "4:632" },
                        h("div", { className: "flex-none rotate-90" },
                            h("div", { className: "h-0 relative w-[16px]", "data-name": "Line" },
                                h("div", { className: "absolute inset-[-0.5px_0_0_0]" },
                                    h("img", { alt: "", className: "block max-w-none size-full", src: imgLine1 })))))))),
            isFocusedEmpty && iconRight && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1074", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 }))),
            isFocusedFilled && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "4:633", "data-name": "delete text_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgDeleteText24 }))),
            isFocusedFilled && iconRight && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1079", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 }))))),
        isDisabledEmpty && iconLeft && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1142", "data-name": "spinner_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
        isDisabledEmpty && (h(Fragment, null,
            h("div", { className: "[word-break:break-word] flex flex-[1_0_0] flex-col font-['PT_Root_UI:Medium'] justify-center leading-[0] min-w-px not-italic relative text-[#2f3337] text-[16px]", "data-node-id": "4:659" },
                h("p", { className: "leading-[24px]" }, "\u0424\u0430\u043C\u0438\u043B\u0438\u044F")),
            h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1119", "data-name": "delete text_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgDeleteText25 })))),
        isDisabledEmpty && iconRight && (h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "14:1127", "data-name": "spinner_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
}
