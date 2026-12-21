// Generated from Figma node 344:1060; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/344-1060/', import.meta.url).href.replace(/\/$/, '');
const imgHomeOutline24 = `${assetPathPrefix}/f8649.svg`;
const imgHomeOutline25 = `${assetPathPrefix}/0514d.svg`;
const imgSearchOutline24 = `${assetPathPrefix}/3c91b.svg`;
const imgLikeOutline24 = `${assetPathPrefix}/5e76c.svg`;
const imgBookSpreadOutline24 = `${assetPathPrefix}/94a3c.svg`;
const imgUserCircleOutline24 = `${assetPathPrefix}/abd4e.svg`;
function TabItem({ className, active = false }) {
    const isActive = active;
    return (h("div", { className: className || "content-stretch flex flex-col gap-[var(--0,0px)] items-center justify-center relative w-[60px]", id: isActive ? "node-344_965" : "node-344_966" },
        h("div", { className: "relative shrink-0 size-[24px]", id: isActive ? "node-344_960" : "node-344_954", "data-name": "home_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: isActive ? imgHomeOutline25 : imgHomeOutline24 })),
        h("div", { className: `[word-break:break-word] flex flex-col font-["PT_Root_UI:Medium"] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[12px] text-center w-[min-content] ${isActive ? "text-[#ff6c53]" : "text-[#7d7e7f]"}`, id: isActive ? "node-344_961" : "node-344_955" },
            h("p", { className: "leading-[16px]" }, "Home"))));
}
export default function TabBar({ className }) {
    return (h("div", { className: className || "border-[#f6f7f8] border-solid border-t content-stretch flex flex-col h-[82px] items-center relative w-[375px]", "data-node-id": "344:1060", "data-name": "Tab Bar" },
        h("div", { className: "bg-white content-stretch flex items-center justify-between pt-[var(--8,8px)] px-[var(--16,16px)] relative shrink-0 w-full", "data-node-id": "344:1010" },
            h(TabItem, { active: true, className: "content-stretch flex flex-col gap-[var(--0,0px)] items-center justify-center relative shrink-0 w-[60px]" }),
            h("div", { className: "content-stretch flex flex-col gap-[var(--0,0px)] items-center justify-center relative shrink-0 w-[60px]", "data-node-id": "344:981", "data-name": "Tab Item" },
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "I344:981;344:954", "data-name": "home_outline_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSearchOutline24 })),
                h("div", { className: "[word-break:break-word] flex flex-col font-['PT_Root_UI:Medium'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#7d7e7f] text-[12px] text-center w-[min-content]", "data-node-id": "I344:981;344:955" },
                    h("p", { className: "leading-[16px]" }, "Restaurant"))),
            h("div", { className: "content-stretch flex flex-col gap-[var(--0,0px)] items-center justify-center relative shrink-0 w-[60px]", "data-node-id": "344:992", "data-name": "Tab Item" },
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "I344:992;344:954", "data-name": "home_outline_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLikeOutline24 })),
                h("div", { className: "[word-break:break-word] flex flex-col font-['PT_Root_UI:Medium'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#7d7e7f] text-[12px] text-center w-[min-content]", "data-node-id": "I344:992;344:955" },
                    h("p", { className: "leading-[16px]" }, "Favorites"))),
            h("div", { className: "content-stretch flex flex-col gap-[var(--0,0px)] items-center justify-center relative shrink-0 w-[60px]", "data-node-id": "344:998", "data-name": "Tab Item" },
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "I344:998;344:954", "data-name": "home_outline_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgBookSpreadOutline24 })),
                h("div", { className: "[word-break:break-word] flex flex-col font-['PT_Root_UI:Medium'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#7d7e7f] text-[12px] text-center w-[min-content]", "data-node-id": "I344:998;344:955" },
                    h("p", { className: "leading-[16px]" }, "Booking"))),
            h("div", { className: "content-stretch flex flex-col gap-[var(--0,0px)] items-center justify-center relative shrink-0 w-[60px]", "data-node-id": "344:1004", "data-name": "Tab Item" },
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "I344:1004;344:954", "data-name": "home_outline_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgUserCircleOutline24 })),
                h("div", { className: "[word-break:break-word] flex flex-col font-['PT_Root_UI:Medium'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#7d7e7f] text-[12px] text-center w-[min-content]", "data-node-id": "I344:1004;344:955" },
                    h("p", { className: "leading-[16px]" }, "Profile")))),
        h("div", { className: "bg-white h-[34px] relative shrink-0 w-full", "data-node-id": "344:1014", "data-name": "Home Indicator" },
            h("div", { className: "-translate-x-1/2 absolute bg-[#2f3337] bottom-[8px] h-[5px] left-1/2 rounded-[100px] w-[135px]", "data-node-id": "I344:1014;14:88011", "data-name": "Line" }))));
}
