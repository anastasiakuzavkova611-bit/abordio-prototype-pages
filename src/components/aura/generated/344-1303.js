// Generated from Figma node 344:1303; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/344-1303/', import.meta.url).href.replace(/\/$/, '');
const imgLeftSide = `${assetPathPrefix}/7a8be.svg`;
const imgRightSide = `${assetPathPrefix}/9240e.svg`;
const imgLogo = `${assetPathPrefix}/d61b7.svg`;
export default function StatusBar({ className }) {
    return (h("div", { className: className || "h-[52px] overflow-clip relative w-[375px]", "data-node-id": "344:1303", "data-name": "Status bar" },
        h("div", { className: "absolute h-[11px] left-[51px] top-[20px] w-[28.096px]", "data-node-id": "344:1274", "data-name": "Left Side" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLeftSide })),
        h("div", { className: "-translate-x-1/2 absolute h-[12px] left-[calc(50%+116.5px)] top-[19px] w-[76px]", "data-node-id": "344:1276", "data-name": "Right Side" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgRightSide })),
        h("div", { className: "-translate-x-1/2 -translate-y-1/2 absolute bg-[#ff6c53] h-[24px] left-[calc(50%-0.5px)] overflow-clip rounded-[40px] top-1/2 w-[76px]", "data-node-id": "344:1307", "data-name": "Dynamic Island" },
            h("div", { className: "absolute left-px size-[22.12px] top-px", "data-node-id": "344:1334", "data-name": "Logo" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLogo })))));
}
