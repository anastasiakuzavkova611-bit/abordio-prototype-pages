// Generated from Figma node 402:1115; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/402-1115/', import.meta.url).href.replace(/\/$/, '');
const imgChevronLeftSmall24 = `${assetPathPrefix}/e502b.svg`;
const imgChevronRightSmall24 = `${assetPathPrefix}/5d4b4.svg`;
function DayCells({ className, state = "Default", type = "Empty" }) {
    return (h("div", { className: className || "bg-white content-stretch flex flex-col items-center justify-center max-w-[52px] min-w-[32px] px-[12px] py-[10px] relative rounded-[var(--12,12px)]", "data-node-id": "366:764" },
        h("div", { className: "content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]", "data-node-id": "417:530" },
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[16px] text-[transparent] text-center whitespace-nowrap", "data-node-id": "366:765" }, "1"))));
}
export default function Row({ className, type = "Month" }) {
    const isMonth = type === "Month";
    const isWeek = type === "Week";
    return (h("div", { className: className || `content-stretch flex items-center relative ${isMonth ? "gap-[var(--12,12px)] px-[var(--12,12px)] py-[10px] w-[296px]" : "gap-[var(--0,0px)] w-[308px]"}`, id: isMonth ? "node-379_145" : "node-379_46" },
        isWeek && (h(Fragment, null,
            h(DayCells, { className: "bg-white content-stretch flex flex-[1_0_0] flex-col items-center justify-center max-w-[52px] min-w-[32px] px-[12px] py-[10px] relative rounded-[var(--12,12px)]" }),
            h(DayCells, { className: "bg-white content-stretch flex flex-[1_0_0] flex-col items-center justify-center max-w-[52px] min-w-[32px] px-[12px] py-[10px] relative rounded-[var(--12,12px)]" }),
            h("div", { className: "bg-white content-stretch flex flex-[1_0_0] flex-col items-center justify-center max-w-[52px] min-w-[32px] px-[var(--12,12px)] py-[10px] relative rounded-[var(--12,12px)]", "data-node-id": "366:801", "data-name": "Day Cells" },
                h("div", { className: "content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]", "data-node-id": "I366:801;417:431" },
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center w-[20px]", "data-node-id": "I366:801;365:698" }, "1"))),
            h("div", { className: "bg-white content-stretch flex flex-[1_0_0] flex-col items-center justify-center max-w-[52px] min-w-[32px] px-[var(--12,12px)] py-[10px] relative rounded-[var(--12,12px)]", "data-node-id": "366:803", "data-name": "Day Cells" },
                h("div", { className: "content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]", "data-node-id": "I366:803;417:431" },
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center w-[20px]", "data-node-id": "I366:803;365:698" }, "2"))),
            h("div", { className: "bg-white content-stretch flex flex-[1_0_0] flex-col items-center justify-center max-w-[52px] min-w-[32px] px-[var(--12,12px)] py-[10px] relative rounded-[var(--12,12px)]", "data-node-id": "366:805", "data-name": "Day Cells" },
                h("div", { className: "content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]", "data-node-id": "I366:805;417:431" },
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center w-[20px]", "data-node-id": "I366:805;365:698" }, "3"))),
            h("div", { className: "bg-white content-stretch flex flex-[1_0_0] flex-col items-center justify-center max-w-[52px] min-w-[32px] px-[var(--12,12px)] py-[10px] relative rounded-[var(--12,12px)]", "data-node-id": "366:807", "data-name": "Day Cells" },
                h("div", { className: "content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]", "data-node-id": "I366:807;417:431" },
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center w-[20px]", "data-node-id": "I366:807;365:698" }, "4"))),
            h("div", { className: "bg-white content-stretch flex flex-[1_0_0] flex-col items-center justify-center max-w-[52px] min-w-[32px] px-[var(--12,12px)] py-[10px] relative rounded-[var(--12,12px)]", "data-node-id": "366:809", "data-name": "Day Cells" },
                h("div", { className: "content-stretch flex flex-col items-center justify-center relative shrink-0 w-[20px]", "data-node-id": "I366:809;417:431" },
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center w-[20px]", "data-node-id": "I366:809;365:698" }, "5"))))),
        isMonth && (h(Fragment, null,
            h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "366:768", "data-name": "chevron_left_small_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgChevronLeftSmall24 })),
            h("div", { className: "[word-break:break-word] flex flex-[1_0_0] flex-col font-['PT_Root_UI:Bold'] justify-center leading-[0] min-w-px not-italic relative text-[#2f3337] text-[16px] text-center", "data-node-id": "365:570" },
                h("p", { className: "leading-[24px]" }, "September")),
            h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "366:770", "data-name": "chevron_right_small_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgChevronRightSmall24 }))))));
}
