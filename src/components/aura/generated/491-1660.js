// Generated from Figma node 491:1660; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/491-1660/', import.meta.url).href.replace(/\/$/, '');
const imgMap = `${assetPathPrefix}/b4903.png`;
const imgBowlSticksOutline24 = `${assetPathPrefix}/2eb93.svg`;
function Badge({ className, color = "Green", size = "M", type = "Rate" }) {
    return (h("div", { className: className || "bg-[#29c646] content-stretch flex items-center overflow-clip px-[var(--8,8px)] py-[var(--2,2px)] relative rounded-[var(--8,8px)]", "data-node-id": "318:482" },
        h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap", "data-node-id": "317:480" }, "8,6")));
}
export default function CardBasicInfo({ className }) {
    return (h("div", { className: className || "bg-white content-stretch flex flex-col gap-[12px] items-start relative rounded-[20px] w-[375px]", "data-node-id": "491:1660", "data-name": "Card basic info" },
        h("div", { className: "content-stretch flex flex-col gap-[12px] items-start pt-[var(--12,12px)] px-[var(--16,16px)] relative shrink-0 w-full", "data-node-id": "488:1430", "data-name": "Content" },
            h("div", { className: "content-stretch flex flex-col gap-[var(--0,0px)] items-start relative shrink-0 w-full", "data-node-id": "488:1431", "data-name": "Content" },
                h("div", { className: "content-stretch flex gap-[var(--8,8px)] items-center relative shrink-0 w-full", "data-node-id": "488:1432", "data-name": "Name+badge" },
                    h("p", { className: "[word-break:break-word] flex-[1_0_0] font-['PT_Root_UI:Bold'] leading-[24px] min-w-px not-italic relative text-[#2f3337] text-[20px]", "data-node-id": "488:1433" }, "Ristorante Villa Crespi"),
                    h(Badge, { className: "bg-[#29c646] content-stretch flex items-center overflow-clip px-[var(--8,8px)] py-[var(--2,2px)] relative rounded-[var(--8,8px)] shrink-0" })),
                h("div", { className: "content-stretch flex gap-[var(--0,0px)] items-center relative shrink-0 w-full", "data-node-id": "488:1435", "data-name": "\u0421uisine+price" },
                    h("div", { className: "content-stretch flex gap-[var(--8,8px)] items-center relative shrink-0", "data-node-id": "488:1436", "data-name": "List item" },
                        h("div", { className: "content-stretch flex items-center relative rounded-[var(--12,12px)] shrink-0", "data-node-id": "I488:1436;475:2176", "data-name": "Content" },
                            h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "I488:1436;475:2176;475:1399", "data-name": "place_outline_24" },
                                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgBowlSticksOutline24 }))),
                        h("div", { className: "content-stretch flex flex-col gap-[var(--2,2px)] items-start py-[3px] relative shrink-0", "data-node-id": "I488:1436;475:2177", "data-name": "Layout" },
                            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] w-full", "data-node-id": "I488:1436;475:2178" }, `Italian & Spanish cuisine`))),
                    h("ul", { className: "[word-break:break-word] block font-['PT_Root_UI:Medium'] leading-[0] not-italic overflow-hidden relative shrink-0 text-[#2f3337] text-[14px] text-ellipsis w-[343px]", "data-node-id": "488:1437" },
                        h("li", { className: "list-disc ms-[21px]" },
                            h("span", { className: "leading-[20px]" }, "$$"))))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[20px] not-italic overflow-hidden relative shrink-0 text-[#7d7e7f] text-[14px] text-ellipsis w-full whitespace-pre-wrap", "data-node-id": "488:1438" }, `28 Rue de Montreuil, 75011 Paris  •  4.6 km from city center`)),
        h("div", { className: "h-[131px] relative rounded-[var(--20,20px)] shrink-0 w-full", "data-node-id": "488:1439", "data-name": "Map" },
            h("img", { alt: "", className: "absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--20,20px)] size-full", src: imgMap }))));
}
