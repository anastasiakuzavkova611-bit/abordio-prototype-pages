// Generated from Figma node 10:13329; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/10-13329/', import.meta.url).href.replace(/\/$/, '');
const imgActiveNo = `${assetPathPrefix}/95624.svg`;
const imgBlockDefaultAllCorners = `${assetPathPrefix}/a268d.svg`;
const imgActiveYes = `${assetPathPrefix}/be396.svg`;
export default function Toggle({ className, active = false }) {
    const isActive = active;
    return (h("div", { className: className || "h-[24px] relative w-[52px]", id: isActive ? "node-10_13335" : "node-10_13330" },
        h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: isActive ? imgActiveYes : imgActiveNo }),
        h("div", { className: `absolute bottom-[8.33%] drop-shadow-[0px_4px_12.5px_rgba(0,0,0,0.07)] top-[8.33%] w-[20px] ${isActive ? "left-[30px]" : "left-[2px]"}`, id: isActive ? "node-10_13338" : "node-10_13333", "data-name": "Block / Default / All-Corners" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgBlockDefaultAllCorners }))));
}
