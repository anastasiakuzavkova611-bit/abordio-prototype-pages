// Generated from Figma node 10:9741; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/10-9741/', import.meta.url).href.replace(/\/$/, '');
const imgTelegramPeerPhotoSize24504513042627726681001 = `${assetPathPrefix}/b9f92.png`;
const portraitKatrine = `${assetPathPrefix}/portrait-katrine.png`;
const portraitStasy = `${assetPathPrefix}/portrait-stasy.png`;
export default function Editor({ className, name = "Kirill" }) {
    const isKatrine = name === "Katrine";
    const isStasy = name === "Stasy";
    return (h("div", { className: className || "content-stretch flex gap-[40px] items-center relative", id: isStasy ? "node-10_9738" : isKatrine ? "node-10_9739" : "node-10_9740" },
        h("div", { className: "relative rounded-[999px] shrink-0 size-[164px]", id: isStasy ? "node-10_9716" : isKatrine ? "node-10_9713" : "node-10_9709", "data-name": "telegram-peer-photo-size-2-450451304262772668-1-0-0 1" },
            h("img", { alt: "", className: "absolute inset-0 max-w-none object-cover pointer-events-none rounded-[999px] size-full", src: isStasy ? portraitStasy : isKatrine ? portraitKatrine : imgTelegramPeerPhotoSize24504513042627726681001 })),
        h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Medium'] leading-[1.15] not-italic relative shrink-0 text-[#2a2a30] text-[68px] whitespace-nowrap", id: isStasy ? "node-10_9717" : isKatrine ? "node-10_9714" : "node-10_9710" }, isStasy ? "Анастасия" : isKatrine ? "Katrine" : "Кирилл")));
}
