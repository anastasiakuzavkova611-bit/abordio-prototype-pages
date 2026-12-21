// Generated from Figma node 10:13271; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
export default function SegmentText({ className, platform = "Desktop", state = "Default" }) {
    const isActiveAndDesktop = state === "Active" && platform === "Desktop";
    const isActiveAndMobile = state === "Active" && platform === "Mobile";
    const isDefaultAndDesktop = state === "Default" && platform === "Desktop";
    const isDisableAndDesktop = state === "Disable" && platform === "Desktop";
    const isDisableAndMobile = state === "Disable" && platform === "Mobile";
    const isHoverAndDesktop = state === "Hover" && platform === "Desktop";
    const isHoverAndMobile = state === "Hover" && platform === "Mobile";
    return (h("div", { className: className || `content-stretch flex items-center justify-center relative ${isDefaultAndDesktop ? "overflow-clip px-[var(--32,32px)] py-[14px]" : isDisableAndDesktop ? "bg-[#ebebeb] px-[var(--32,32px)] py-[14px] rounded-[var(--12,12px)]" : isHoverAndDesktop ? "bg-[#7d7e7f] px-[var(--32,32px)] py-[14px] rounded-[var(--12,12px)]" : isActiveAndDesktop ? "bg-[#2f3337] px-[var(--32,32px)] py-[14px] rounded-[var(--12,12px)]" : isDisableAndMobile ? "bg-[#ebebeb] overflow-clip px-[var(--12,12px)] py-[6px] rounded-[var(--8,8px)]" : isHoverAndMobile ? "bg-[#7d7e7f] overflow-clip px-[var(--12,12px)] py-[6px] rounded-[var(--8,8px)]" : isActiveAndMobile ? "bg-[#2f3337] overflow-clip px-[var(--12,12px)] py-[6px] rounded-[var(--8,8px)]" : "overflow-clip px-[var(--12,12px)] py-[6px]"}`, id: isDefaultAndDesktop ? "node-10_13286" : isDisableAndDesktop ? "node-10_13284" : isHoverAndDesktop ? "node-10_13282" : isActiveAndDesktop ? "node-10_13280" : isDisableAndMobile ? "node-10_13278" : isHoverAndMobile ? "node-10_13276" : isActiveAndMobile ? "node-10_13274" : "node-10_13272" },
        h("div", { className: `[word-break:break-word] flex flex-col font-["PT_Root_UI:Medium"] justify-center leading-[0] not-italic relative shrink-0 text-[16px] whitespace-nowrap ${state === "Disable" ? "text-[#b5b7ba]" : ["Active", "Hover"].includes(state) ? "text-white" : "text-[#2f3337]"}`, id: isDefaultAndDesktop ? "node-10_13287" : isDisableAndDesktop ? "node-10_13285" : isHoverAndDesktop ? "node-10_13283" : isActiveAndDesktop ? "node-10_13281" : isDisableAndMobile ? "node-10_13279" : isHoverAndMobile ? "node-10_13277" : isActiveAndMobile ? "node-10_13275" : "node-10_13273" },
            h("p", { className: "leading-[24px]" }, "\u0422\u0435\u043A\u0441\u0442"))));
}
