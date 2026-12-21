// Generated from Figma node 344:1183; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/344-1183/', import.meta.url).href.replace(/\/$/, '');
const imgHomeOutline24 = `${assetPathPrefix}/f8649.svg`;
const imgHomeOutline25 = `${assetPathPrefix}/0514d.svg`;
export default function TabItem({ className, active = false }) {
    const isActive = active;
    return (h("div", { className: className || "content-stretch flex flex-col gap-[var(--0,0px)] items-center justify-center relative w-[60px]", id: isActive ? "node-344_1187" : "node-344_1184" },
        h("div", { className: "relative shrink-0 size-[24px]", id: isActive ? "node-344_1188" : "node-344_1185", "data-name": "home_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: isActive ? imgHomeOutline25 : imgHomeOutline24 })),
        h("div", { className: `[word-break:break-word] flex flex-col font-["PT_Root_UI:Medium"] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[12px] text-center w-[min-content] ${isActive ? "text-[#ff6c53]" : "text-[#7d7e7f]"}`, id: isActive ? "node-344_1189" : "node-344_1186" },
            h("p", { className: "leading-[16px]" }, "Home"))));
}
