// Generated from Figma node 490:1603; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/490-1603/', import.meta.url).href.replace(/\/$/, '');
const imgChevronDownSmall24 = `${assetPathPrefix}/b4bc5.svg`;
const imgChevronUpSmall24 = `${assetPathPrefix}/bff78.svg`;
export default function CardDescription({ className, button = true, open = false }) {
    const isOpen = open;
    return (h("div", { className: className || "bg-white content-stretch flex flex-col gap-[var(--8,8px)] items-start pb-[var(--8,8px)] pt-[var(--12,12px)] px-[var(--16,16px)] relative rounded-[var(--20,20px)] w-[375px]", id: isOpen ? "node-490_1601" : "node-490_1602" },
        h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic overflow-hidden relative shrink-0 text-[#2f3337] text-[20px] text-ellipsis w-full whitespace-nowrap", id: isOpen ? "node-488_1391" : "node-488_1386" }, "Description"),
        h("div", { className: "content-stretch flex flex-col gap-[var(--4,4px)] items-start relative shrink-0 w-full", id: isOpen ? "node-488_1392" : "node-488_1387", "data-name": "Content" },
            h("p", { className: `[word-break:break-word] font-["PT_Root_UI:Medium"] leading-[20px] min-w-full not-italic relative shrink-0 text-[#7d7e7f] text-[14px] w-[min-content] ${isOpen ? "" : "overflow-hidden text-ellipsis"}`, id: isOpen ? "node-488_1393" : "node-488_1388" }, isOpen ? "Contemporary dishes rooted in Italian and Spanish traditions. Fresh ingredients, changing with the seasons. Quiet ambiance with modern interiors. Select your table on the interactive map. Walk-ins welcome, but reservations recommended. Contemporary dishes rooted in Italian and Spanish traditions. Fresh ingredients, changing with the seasons. Quiet ambiance with modern interiors. Select your table on the interactive map. Walk-ins welcome, but reservations recommended" : "Contemporary dishes rooted in Italian and Spanish traditions. Fresh ingredients, changing with the seasons. Quiet ambiance with modern interiors. Select your table on the interactive map. Walk-ins welcome, but reservations recommended"),
            !open && button && (h("div", { className: "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative shrink-0", "data-node-id": "488:1389", "data-name": "Buttons" },
                h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "I488:1389;2:222" }, "More"),
                h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "I488:1389;14:1529", "data-name": "spinner_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgChevronDownSmall24 })))),
            isOpen && button && (h("div", { className: "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative shrink-0", "data-node-id": "488:1394", "data-name": "Buttons" },
                h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "I488:1394;2:222" }, "Disguise"),
                h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "I488:1394;14:1529", "data-name": "spinner_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgChevronUpSmall24 })))))));
}
