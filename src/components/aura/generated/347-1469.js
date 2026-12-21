// Generated from Figma node 347:1469; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/347-1469/', import.meta.url).href.replace(/\/$/, '');
const imgLikeOutline24 = `${assetPathPrefix}/42092.svg`;
const imgLikeFilled24 = `${assetPathPrefix}/38630.svg`;
export default function Favourites({ className, state = "Default" }) {
    const isActive = state === "Active";
    return (h("div", { className: className || "bg-[rgba(0,0,0,0.3)] overflow-clip relative rounded-[var(--16,16px)] size-[44px]", id: isActive ? "node-347_1467" : "node-347_1468" },
        state === "Default" && (h("div", { className: "absolute left-[10px] size-[24px] top-[10px]", "data-node-id": "347:1455", "data-name": "like_outline_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLikeOutline24 }))),
        isActive && (h("div", { className: "absolute left-[10px] size-[24px] top-[10px]", "data-node-id": "347:1459", "data-name": "like_filled_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLikeFilled24 })))));
}
