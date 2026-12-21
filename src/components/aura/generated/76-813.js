// Generated from Figma node 76:813; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
export default function InputNumber({ className, state = "Default" }) {
    const isDisabled = state === "Disabled";
    const isError = state === "Error";
    const isFilled = state === "Filled";
    const isFocus = state === "Focus";
    const isHover = state === "Hover";
    const isSkeleton = state === "Skeleton";
    return (h("div", { className: className || `content-stretch flex items-center max-w-[52px] min-w-[32px] overflow-clip px-[21px] py-[14px] relative rounded-[var(--12,12px)] ${isSkeleton ? "bg-[#f5f7f9]" : isDisabled ? "bg-[#f5f7f9] justify-center" : isError ? "bg-white border border-[#f12727] border-solid justify-center" : isFocus ? "bg-white border border-[#2072eb] border-solid" : isHover ? "bg-[#f5f7f9] border border-[#c8ccd0] border-solid" : "bg-white border border-[#c8ccd0] border-solid justify-center"}`, id: isSkeleton ? "node-137_986" : isDisabled ? "node-76_824" : isError ? "node-76_822" : isFilled ? "node-76_820" : isFocus ? "node-76_818" : isHover ? "node-76_816" : "node-76_814" },
        h("div", { className: "content-stretch flex flex-col items-center justify-center relative shrink-0 w-[10px]", id: isSkeleton ? "node-418_828" : isDisabled ? "node-418_827" : isError ? "node-418_826" : isFilled ? "node-418_825" : isFocus ? "node-418_824" : isHover ? "node-418_823" : "node-418_822" },
            h("p", { className: `[word-break:break-word] font-["PT_Root_UI:Medium"] leading-[24px] not-italic relative shrink-0 text-[16px] text-center whitespace-nowrap ${isDisabled ? "text-[#c8ccd0]" : ["Filled", "Error"].includes(state) ? "text-[#2f3337]" : isFocus ? "text-[transparent]" : "opacity-0 text-[#2f3337]"}`, id: isSkeleton ? "node-137_987" : isDisabled ? "node-76_825" : isError ? "node-76_823" : isFilled ? "node-76_821" : isFocus ? "node-76_819" : isHover ? "node-76_817" : "node-76_815" }, isDisabled ? "1" : isFocus ? "|" : ["Hover", "Filled", "Error", "Skeleton"].includes(state) ? "4" : "4"))));
}
