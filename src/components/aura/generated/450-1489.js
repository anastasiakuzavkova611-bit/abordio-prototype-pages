// Generated from Figma node 450:1489; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
function Chips({ className, size = "S", state = "Default", text = true, type = "Text" }) {
    const isActiveAndSAndText = state === "Active" && size === "S" && type === "Text";
    return (h("div", { style: "border-radius:var(--aura-radius-10,10px)", className: className || `content-stretch flex gap-[var(--4,4px)] h-[32px] items-center justify-center min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] ${isActiveAndSAndText ? "bg-[#ff6c53]" : "bg-[#f5f7f9]"}`, id: isActiveAndSAndText ? "node-386_1702" : "node-386_1688" },
        h("div", { className: "content-stretch flex items-center justify-center relative shrink-0 w-[44px]", id: isActiveAndSAndText ? "node-450_1394" : "node-450_1353" },
            state === "Default" && size === "S" && type === "Text" && text && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] whitespace-nowrap", "data-node-id": "386:1690" }, "10:00")),
            isActiveAndSAndText && text && (h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap", "data-node-id": "386:1703" }, "10:00")))));
}
export default function TimeSlotPicker({ className }) {
    return (h("div", { className: className || "gap-x-[4px] gap-y-[4px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(4,fit-content(100%))] relative w-[308px]", "data-node-id": "450:1489", "data-name": "Time slot picker" },
        h("div", { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0", "data-node-id": "450:1429", "data-name": "Chips", style: "border-radius:var(--aura-radius-10,10px)" },
            h("div", { className: "content-stretch flex items-center justify-center relative shrink-0 w-[44px]", "data-node-id": "I450:1429;450:1353" },
                h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] whitespace-nowrap", "data-node-id": "I450:1429;386:1690" }, "10:00"))),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#ff6c53] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0", state: "Active" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" }),
        h(Chips, { className: "bg-[#f5f7f9] content-stretch flex gap-[var(--4,4px)] items-center justify-center justify-self-stretch min-w-[52px] px-[var(--12,12px)] py-[6px] relative rounded-[var(--12,12px)] self-start shrink-0" })));
}
