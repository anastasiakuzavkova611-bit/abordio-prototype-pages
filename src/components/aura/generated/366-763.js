// Generated from Figma node 366:763; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
export default function DayCells({ className, state = "Default", type = "Today" }) {
    const isBasic = type === "Basic";
    const isBasicAndActive = type === "Basic" && state === "Active";
    const isBasicAndDisabled = type === "Basic" && state === "Disabled";
    const isBasicAndFocused = type === "Basic" && state === "Focused";
    const isBasicAndHover = type === "Basic" && state === "Hover";
    const isEmptyAndDefault = type === "Empty" && state === "Default";
    const isPastAndDefault = type === "Past" && state === "Default";
    const isTodayAndDefault = type === "Today" && state === "Default";
    const isWeekdayAndDefault = type === "Weekday" && state === "Default";
    return (h("div", { className: className || `content-stretch flex flex-col items-center justify-center max-w-[52px] min-w-[32px] relative rounded-[var(--12,12px)] ${isBasicAndActive ? "bg-[#ff6c53] px-[var(--12,12px)] py-[10px]" : isEmptyAndDefault ? "bg-white px-[12px] py-[10px]" : isBasicAndFocused ? "bg-[#ebebeb] px-[var(--12,12px)] py-[10px]" : isTodayAndDefault || isBasicAndHover ? "bg-[#f5f7f9] px-[var(--12,12px)] py-[10px]" : isWeekdayAndDefault ? "bg-white px-[10px] py-[var(--2,2px)] size-[44px]" : "bg-white px-[var(--12,12px)] py-[10px]"}`, id: isBasicAndActive ? "node-366_754" : isEmptyAndDefault ? "node-366_764" : isBasicAndDisabled ? "node-366_756" : isBasicAndFocused ? "node-366_757" : isBasicAndHover ? "node-366_758" : isPastAndDefault ? "node-366_760" : isTodayAndDefault ? "node-366_761" : isWeekdayAndDefault ? "node-366_759" : "node-366_762" },
        (isBasic || isTodayAndDefault || isPastAndDefault || isEmptyAndDefault) && (h("div", { className: "content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]", id: isBasicAndActive ? "node-417_522" : isEmptyAndDefault ? "node-417_530" : isBasicAndDisabled ? "node-417_525" : isBasicAndFocused ? "node-417_521" : isBasicAndHover ? "node-417_520" : isPastAndDefault ? "node-417_398" : isTodayAndDefault ? "node-417_393" : "node-417_431" },
            h("p", { className: `[word-break:break-word] font-["PT_Root_UI:Medium"] leading-[24px] not-italic relative shrink-0 text-[16px] text-center ${isBasicAndActive ? "text-white whitespace-nowrap" : isEmptyAndDefault ? "text-[transparent] whitespace-nowrap" : isBasicAndDisabled ? "text-[#c8ccd0] whitespace-nowrap" : isPastAndDefault ? "text-[#7d7e7f] whitespace-nowrap" : isTodayAndDefault || isBasicAndHover || isBasicAndFocused ? "text-[#2f3337] whitespace-nowrap" : "text-[#2f3337] w-[20px]"}`, id: isBasicAndActive ? "node-365_743" : isEmptyAndDefault ? "node-366_765" : isBasicAndDisabled ? "node-365_745" : isBasicAndFocused ? "node-365_741" : isBasicAndHover ? "node-365_700" : isPastAndDefault ? "node-366_751" : isTodayAndDefault ? "node-366_749" : "node-365_698" }, isBasic || isPastAndDefault || isEmptyAndDefault ? "1" : "5"))),
        isWeekdayAndDefault && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] text-center whitespace-nowrap", "data-node-id": "366:753" }, "mon"))));
}
