// Generated from Figma node 10:13166; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/10-13166/', import.meta.url).href.replace(/\/$/, '');
const imgLogo = `${assetPathPrefix}/00fd3.svg`;
const imgAbordioa = `${assetPathPrefix}/dffa6.svg`;
const imgNotificationOutline24 = `${assetPathPrefix}/3079f.svg`;
const imgIconMProfile = `${assetPathPrefix}/89ad7.svg`;
const imgIconMMenu = `${assetPathPrefix}/71df4.svg`;
function Headers({ className, property1 = "Headers" }) {
    return (h("div", { className: className || "bg-white content-stretch flex items-center justify-between px-[16px] py-[8px] relative w-[375px]", "data-node-id": "10:13166" },
        h("div", { className: "h-[32px] relative shrink-0 w-[130px]", "data-node-id": "87:738", "data-name": "Logo" },
            h("div", { className: "absolute left-0 size-[31.819px] top-0", "data-node-id": "I87:738;10:12330", "data-name": "Logo" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLogo })),
            h("div", { className: "absolute h-[17.388px] left-[36.66px] top-[6.51px] w-[91.119px]", "data-node-id": "I87:738;10:12331", "data-name": "Abordioa" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgAbordioa }))),
        h("div", { className: "content-stretch flex gap-[var(--12,12px)] items-center relative shrink-0", "data-node-id": "10:13042", "data-name": "Layout" },
            h("div", { className: "content-stretch flex gap-[10.5px] items-center relative shrink-0", "data-node-id": "10:13043", "data-name": "Bell" },
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "10:13044", "data-name": "notification_outline_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgNotificationOutline24 })),
                h("div", { className: "absolute bg-[#ff6c53] left-[12px] overflow-clip rounded-[225px] size-[12px] top-0", "data-node-id": "10:13045" },
                    h("p", { className: "-translate-x-1/2 [word-break:break-word] absolute font-['PT_Root_UI:Bold'] leading-[9px] left-[5.75px] not-italic text-[9px] text-center text-white top-[1.5px] tracking-[0.36px] uppercase whitespace-nowrap", "data-node-id": "10:13046" }, "1"))),
            h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "10:13047", "data-name": "Icon/M/Profile" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgIconMProfile })),
            h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "10:13048", "data-name": "Icon/M/Menu" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgIconMMenu })))));
}
export default Headers;
