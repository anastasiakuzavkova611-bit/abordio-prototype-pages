// Generated from Figma node 10:13297; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/10-13297/', import.meta.url).href.replace(/\/$/, '');
const imgDivider = `${assetPathPrefix}/11a7d.svg`;
export default function Divider({ className }) {
    return (h("div", { className: className || "h-0 relative w-[1400px]", "data-node-id": "10:13297", "data-name": "Divider" },
        h("div", { className: "absolute inset-[-1px_0_0_0]" },
            h("img", { alt: "", className: "block max-w-none size-full", src: imgDivider }))));
}
