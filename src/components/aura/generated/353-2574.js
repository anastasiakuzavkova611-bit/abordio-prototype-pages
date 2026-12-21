// Generated from Figma node 353:2574; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/353-2574/', import.meta.url).href.replace(/\/$/, '');
const imgLikeOutline24 = `${assetPathPrefix}/42092.svg`;
const imgImage = `${assetPathPrefix}/6f06a.png`;
const imgChevronRightSmall24 = `${assetPathPrefix}/743ff.svg`;
function Badge({ className, color = "Green", size = "M", type = "Rate" }) {
    return (h("div", { className: className || "bg-[#29c646] content-stretch flex items-center overflow-clip px-[var(--8,8px)] py-[var(--2,2px)] relative rounded-[var(--8,8px)]", "data-node-id": "318:482" },
        h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap", "data-node-id": "317:480" }, "8,6")));
}
function Favourites({ className, state = "Default" }) {
    return (h("div", { className: className || "bg-[rgba(0,0,0,0.3)] overflow-clip relative rounded-[var(--16,16px)] size-[44px]", "data-node-id": "347:1468" },
        h("div", { className: "absolute left-[10px] size-[24px] top-[10px]", "data-node-id": "347:1455", "data-name": "like_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLikeOutline24 }))));
}
function RestCard({ className, platform = "Modile", style = "Outlined" }) {
    return (h("div", { className: className || "bg-white content-stretch flex flex-col gap-[var(--12,12px)] items-start overflow-clip pb-[var(--16,16px)] relative rounded-[var(--24,24px)] w-[343px]", "data-node-id": "341:128" },
        h("div", { className: "h-[176px] overflow-clip relative rounded-[var(--16,16px)] shrink-0 w-full", "data-node-id": "317:318", "data-name": "image" },
            h("img", { alt: "", className: "absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--16,16px)] size-full", src: imgImage }),
            h(Favourites, { className: "absolute bg-[rgba(0,0,0,0.3)] overflow-clip right-[8px] rounded-[var(--16,16px)] size-[44px] top-[8px]" })),
        h("div", { className: "content-stretch flex flex-col gap-[var(--8,8px)] items-start px-[var(--16,16px)] relative shrink-0 w-full", "data-node-id": "317:321", "data-name": "Content" },
            h("div", { className: "content-stretch flex flex-col gap-[var(--4,4px)] items-start relative shrink-0 w-full", "data-node-id": "317:322", "data-name": "Info" },
                h("div", { className: "content-stretch flex gap-[var(--12,12px)] items-start relative shrink-0 w-full", "data-node-id": "317:323", "data-name": "Layout" },
                    h("div", { className: "[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['PT_Root_UI:Medium'] gap-[var(--0,0px)] items-start min-w-px not-italic relative whitespace-nowrap", "data-node-id": "317:324", "data-name": "Layput" },
                        h("p", { className: "leading-[20px] overflow-hidden relative shrink-0 text-[#7d7e7f] text-[14px] text-ellipsis w-full", "data-node-id": "317:325" }, "Modern European, Fusion"),
                        h("p", { className: "leading-[24px] overflow-hidden relative shrink-0 text-[#2f3337] text-[16px] text-ellipsis w-full", "data-node-id": "317:326" }, "Nordic Table")),
                    h(Badge, { className: "bg-[#29c646] content-stretch flex items-center overflow-clip px-[var(--8,8px)] py-[var(--2,2px)] relative rounded-[var(--8,8px)] shrink-0" })),
                h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[20px] not-italic overflow-hidden relative shrink-0 text-[#7d7e7f] text-[14px] text-ellipsis w-full whitespace-nowrap", "data-node-id": "317:329" }, "Stockholm \u2022 0.9 km from old town")),
            h("div", { className: "content-stretch flex flex-col gap-[var(--12,12px)] items-start relative shrink-0 w-full", "data-node-id": "317:330", "data-name": "Layout" },
                h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[20px] not-italic overflow-hidden relative shrink-0 text-[#2f3337] text-[14px] text-ellipsis w-full whitespace-nowrap", "data-node-id": "317:331" }, "\u20AC60 average price"),
                h("div", { className: "content-center flex flex-wrap gap-[var(--8,8px)] items-center relative shrink-0 w-full", "data-node-id": "317:332", "data-name": "Info chips" },
                    h("div", { className: "bg-[#fff1f0] content-stretch flex gap-[var(--4,4px)] h-[32px] items-center justify-center px-[var(--12,12px)] py-[6px] relative rounded-[var(--24,24px)] shrink-0", "data-node-id": "318:1182", "data-name": "Chips", style: "border-radius:var(--aura-radius-10,10px)" },
                        h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#ff6c53] text-[16px] whitespace-nowrap", "data-node-id": "I318:1182;318:606" }, "14:00")),
                    h("div", { className: "bg-[#fff1f0] content-stretch flex gap-[var(--4,4px)] h-[32px] items-center justify-center px-[var(--12,12px)] py-[6px] relative rounded-[var(--24,24px)] shrink-0", "data-node-id": "318:1216", "data-name": "Chips", style: "border-radius:var(--aura-radius-10,10px)" },
                        h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#ff6c53] text-[16px] whitespace-nowrap", "data-node-id": "I318:1216;318:606" }, "17:00")),
                    h("div", { className: "bg-[#fff1f0] content-stretch flex gap-[var(--4,4px)] h-[32px] items-center justify-center px-[var(--12,12px)] py-[6px] relative rounded-[var(--24,24px)] shrink-0", "data-node-id": "318:1211", "data-name": "Chips", style: "border-radius:var(--aura-radius-10,10px)" },
                        h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#ff6c53] text-[16px] whitespace-nowrap", "data-node-id": "I318:1211;318:606" }, "18:00")),
                    h("div", { className: "bg-[#fff1f0] content-stretch flex gap-[var(--4,4px)] h-[32px] items-center justify-center px-[var(--12,12px)] py-[6px] relative rounded-[var(--24,24px)] shrink-0", "data-node-id": "318:1193", "data-name": "Chips", style: "border-radius:var(--aura-radius-10,10px)" },
                        h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[24px] not-italic relative shrink-0 text-[#ff6c53] text-[16px] whitespace-nowrap", "data-node-id": "I318:1193;318:606" }, "19:30")))))));
}
export default function CollectionList({ className, button = true }) {
    return (h("div", { className: className || "content-stretch flex flex-col gap-[var(--16,16px)] h-[1464px] items-start px-[var(--16,16px)] py-[var(--8,8px)] relative w-[375px]", "data-node-id": "353:2574", "data-name": "Collection list" },
        h("div", { className: "content-stretch flex items-start justify-between relative shrink-0 w-full", "data-node-id": "352:2162", "data-name": "Headline" },
            h("p", { className: "[word-break:break-word] flex-[1_0_0] font-['PT_Root_UI:Bold'] leading-[24px] min-w-px not-italic relative text-[#2f3337] text-[20px]", "data-node-id": "352:2163" }, "In your city"),
            button && (h("div", { className: "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative shrink-0", "data-node-id": "352:2276", "data-name": "Buttons" },
                h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "I352:2276;2:222" }, "More"),
                h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "I352:2276;14:1529", "data-name": "spinner_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgChevronRightSmall24 }))))),
        h("div", { className: "content-stretch flex flex-col gap-[var(--8,8px)] items-start relative shrink-0 w-full", "data-node-id": "352:2572", "data-name": "Card list" },
            h(RestCard, { className: "bg-white content-stretch flex flex-col gap-[var(--12,12px)] items-start overflow-clip pb-[var(--16,16px)] relative rounded-[var(--24,24px)] shrink-0 w-full" }),
            h(RestCard, { className: "bg-white content-stretch flex flex-col gap-[var(--12,12px)] items-start overflow-clip pb-[var(--16,16px)] relative rounded-[var(--24,24px)] shrink-0 w-full" }),
            h(RestCard, { className: "bg-white content-stretch flex flex-col gap-[var(--12,12px)] items-start overflow-clip pb-[var(--16,16px)] relative rounded-[var(--24,24px)] shrink-0 w-full" }),
            h(RestCard, { className: "bg-white content-stretch flex flex-col gap-[var(--12,12px)] items-start overflow-clip pb-[var(--16,16px)] relative rounded-[var(--24,24px)] shrink-0 w-full" }))));
}
