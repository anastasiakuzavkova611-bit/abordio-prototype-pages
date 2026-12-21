// Generated from Figma node 2:115; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/2-115/', import.meta.url).href.replace(/\/$/, '');
const imgLoading24 = `${assetPathPrefix}/8aff8.svg`;
const imgSpinner24 = `${assetPathPrefix}/b759d.svg`;
const imgSpinner25 = `${assetPathPrefix}/d788d.svg`;
const imgLoading25 = `${assetPathPrefix}/b7973.svg`;
const imgLoading26 = `${assetPathPrefix}/1ee0e.svg`;
const imgLoading27 = `${assetPathPrefix}/dfea9.svg`;
const imgLoading28 = `${assetPathPrefix}/f518c.svg`;
const imgLoading29 = `${assetPathPrefix}/26df5.svg`;
const imgLoading30 = `${assetPathPrefix}/7784c.svg`;
const imgLoading31 = `${assetPathPrefix}/a662c.svg`;
const imgLoading32 = `${assetPathPrefix}/a0798.svg`;
const imgLoading33 = `${assetPathPrefix}/3cd21.svg`;
const imgLoading34 = `${assetPathPrefix}/ebe5b.svg`;
const imgLoading35 = `${assetPathPrefix}/114c4.svg`;
const imgSpinner26 = `${assetPathPrefix}/084c0.svg`;
const imgSpinner27 = `${assetPathPrefix}/2b8f0.svg`;
const imgSpinner28 = `${assetPathPrefix}/1dd58.svg`;
const imgSpinner29 = `${assetPathPrefix}/a03e7.svg`;
const imgSpinner30 = `${assetPathPrefix}/8badf.svg`;
const imgSpinner31 = `${assetPathPrefix}/91f96.svg`;
const imgSpinner32 = `${assetPathPrefix}/8e1a4.svg`;
const imgSpinner33 = `${assetPathPrefix}/ee4c2.svg`;
const imgSpinner34 = `${assetPathPrefix}/9ea73.svg`;
const imgSpinner35 = `${assetPathPrefix}/c1e63.svg`;
function Loading24({ className }) {
    return (h("div", { className: className || "relative size-[24px]", "data-node-id": "2:76", "data-name": "loading_24" },
        h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLoading24 })));
}
export default function Buttons({ className, iconLeft = true, iconRight = true, size = "L", state = "Default", type = "Primary" }) {
    if (state === "Default" && size === "M" && type === "Primary") {
        return (h("div", { className: className || "bg-[#ff6c53] content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:120", "data-name": "State=Default, Size=M, Type=Primary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1234", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap", "data-node-id": "2:122" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1229", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 })))));
    }
    if (state === "Default" && size === "S" && type === "Primary") {
        return (h("div", { className: className || "bg-[#ff6c53] content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:124", "data-name": "State=Default, Size=S, Type=Primary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1504", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap", "data-node-id": "2:126" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1499", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 })))));
    }
    if (state === "Icon/Loading" && size === "L" && type === "Primary") {
        return (h("div", { className: className || "bg-[#ff6c53] content-stretch flex items-center justify-center p-[var(--16,16px)] relative rounded-[var(--16,16px)] size-[52px]", "data-node-id": "2:128", "data-name": "State=Icon/Loading, Size=L, Type=Primary" },
            h(Loading24, { className: "relative shrink-0 size-[24px]" })));
    }
    if (state === "Icon/Loading" && size === "M" && type === "Primary") {
        return (h("div", { className: className || "bg-[#ff6c53] content-stretch flex h-[44px] items-center justify-center p-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:130", "data-name": "State=Icon/Loading, Size=M, Type=Primary" },
            h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "2:131", "data-name": "loading_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLoading25 }))));
    }
    if (state === "Icon/Loading" && size === "S" && type === "Primary") {
        return (h("div", { className: className || "bg-[#ff6c53] content-stretch flex gap-[var(--0,0px)] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)] size-[32px]", "data-node-id": "2:132", "data-name": "State=Icon/Loading, Size=S, Type=Primary" },
            h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "2:133", "data-name": "loading_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLoading26 }))));
    }
    if (state === "Icon/Loading" && size === "L" && type === "Secondary") {
        return (h("div", { className: className || "bg-white content-stretch flex items-center justify-center p-[var(--16,16px)] relative rounded-[var(--16,16px)] size-[52px]", "data-node-id": "2:134", "data-name": "State=Icon/Loading, Size=L, Type=Secondary" },
            h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "2:135", "data-name": "loading_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLoading27 }))));
    }
    if (state === "Icon/Loading" && size === "M" && type === "Secondary") {
        return (h("div", { className: className || "bg-white content-stretch flex h-[44px] items-center justify-center p-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:136", "data-name": "State=Icon/Loading, Size=M, Type=Secondary" },
            h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "2:137", "data-name": "loading_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLoading28 }))));
    }
    if (state === "Icon/Loading" && size === "S" && type === "Secondary") {
        return (h("div", { className: className || "bg-white content-stretch flex gap-[var(--0,0px)] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)] size-[32px]", "data-node-id": "2:138", "data-name": "State=Icon/Loading, Size=S, Type=Secondary" },
            h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "2:139", "data-name": "loading_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLoading29 }))));
    }
    if (state === "Icon/Loading" && size === "L" && type === "Line") {
        return (h("div", { className: className || "border border-[#ff6c53] border-solid content-stretch flex items-center justify-center p-[var(--16,16px)] relative rounded-[var(--16,16px)] size-[52px]", "data-node-id": "2:140", "data-name": "State=Icon/Loading, Size=L, Type=Line" },
            h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "2:141", "data-name": "loading_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLoading30 }))));
    }
    if (state === "Icon/Loading" && size === "M" && type === "Line") {
        return (h("div", { className: className || "border border-[#ff6c53] border-solid content-stretch flex h-[44px] items-center justify-center p-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:142", "data-name": "State=Icon/Loading, Size=M, Type=Line" },
            h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "2:143", "data-name": "loading_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLoading31 }))));
    }
    if (state === "Icon/Loading" && size === "S" && type === "Line") {
        return (h("div", { className: className || "border border-[#ff6c53] border-solid content-stretch flex gap-[var(--0,0px)] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)] size-[32px]", "data-node-id": "2:144", "data-name": "State=Icon/Loading, Size=S, Type=Line" },
            h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "2:145", "data-name": "loading_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLoading32 }))));
    }
    if (state === "Icon/Loading" && size === "L" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex items-center justify-center p-[var(--16,16px)] relative size-[52px]", "data-node-id": "2:146", "data-name": "State=Icon/Loading, Size=L, Type=Text" },
            h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "2:147", "data-name": "loading_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLoading33 }))));
    }
    if (state === "Icon/Loading" && size === "M" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex h-[44px] items-center justify-center p-[var(--12,12px)] relative", "data-node-id": "2:148", "data-name": "State=Icon/Loading, Size=M, Type=Text" },
            h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "2:149", "data-name": "loading_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLoading34 }))));
    }
    if (state === "Icon/Loading" && size === "S" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--0,0px)] items-center justify-center p-[var(--8,8px)] relative size-[32px]", "data-node-id": "2:150", "data-name": "State=Icon/Loading, Size=S, Type=Text" },
            h("div", { className: "relative shrink-0 size-[16px]", "data-node-id": "2:151", "data-name": "loading_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLoading35 }))));
    }
    if (state === "Hover" && size === "L" && type === "Primary") {
        return (h("div", { className: className || "bg-[#fc4f0e] content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative rounded-[var(--16,16px)]", "data-node-id": "2:152", "data-name": "State=Hover, Size=L, Type=Primary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1214", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap", "data-node-id": "2:154" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1209", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 })))));
    }
    if (state === "Hover" && size === "M" && type === "Primary") {
        return (h("div", { className: className || "bg-[#fc4f0e] content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:156", "data-name": "State=Hover, Size=M, Type=Primary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1239", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap", "data-node-id": "2:158" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1244", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 })))));
    }
    if (state === "Hover" && size === "S" && type === "Primary") {
        return (h("div", { className: className || "bg-[#fc4f0e] content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:160", "data-name": "State=Hover, Size=S, Type=Primary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1509", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap", "data-node-id": "2:162" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1514", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 })))));
    }
    if (state === "Press/Active" && size === "L" && type === "Primary") {
        return (h("div", { className: className || "bg-[#fd6816] content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative rounded-[var(--16,16px)]", "data-node-id": "2:164", "data-name": "State=Press/Active, Size=L, Type=Primary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1219", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap", "data-node-id": "2:166" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1224", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 })))));
    }
    if (state === "Press/Active" && size === "M" && type === "Primary") {
        return (h("div", { className: className || "bg-[#fd6816] content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:168", "data-name": "State=Press/Active, Size=M, Type=Primary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1254", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap", "data-node-id": "2:170" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1249", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 })))));
    }
    if (state === "Press/Active" && size === "S" && type === "Primary") {
        return (h("div", { className: className || "bg-[#fd6816] content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:172", "data-name": "State=Press/Active, Size=S, Type=Primary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1524", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap", "data-node-id": "2:174" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1519", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 })))));
    }
    if (state === "Disabled" && size === "L" && type === "Primary") {
        return (h("div", { className: className || "bg-[#ebebeb] content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative rounded-[var(--16,16px)]", "data-node-id": "2:176", "data-name": "State=Disabled, Size=L, Type=Primary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1589", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#b5b7ba] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:178" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1594", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
    }
    if (state === "Disabled" && size === "M" && type === "Primary") {
        return (h("div", { className: className || "bg-[#ebebeb] content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:180", "data-name": "State=Disabled, Size=M, Type=Primary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1689", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#b5b7ba] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:182" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1694", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
    }
    if (state === "Disabled" && size === "S" && type === "Primary") {
        return (h("div", { className: className || "bg-[#ebebeb] content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:184", "data-name": "State=Disabled, Size=S, Type=Primary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1699", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#b5b7ba] text-[14px] whitespace-nowrap", "data-node-id": "2:186" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1704", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
    }
    if (state === "Default" && size === "L" && type === "Secondary") {
        return (h("div", { className: className || "bg-white content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative rounded-[var(--16,16px)] shadow-[0px_0px_8px_0px_rgba(5,2,20,0.04),0px_2px_4px_0px_rgba(5,2,20,0.04)]", "data-node-id": "2:188", "data-name": "State=Default, Size=L, Type=Secondary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1259", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:190" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1319", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Default" && size === "M" && type === "Secondary") {
        return (h("div", { className: className || "bg-white content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative rounded-[var(--12,12px)] shadow-[0px_0px_8px_0px_rgba(5,2,20,0.04),0px_2px_4px_0px_rgba(5,2,20,0.04)]", "data-node-id": "2:192", "data-name": "State=Default, Size=M, Type=Secondary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1414", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:194" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1409", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Default" && size === "S" && type === "Secondary") {
        return (h("div", { className: className || "bg-white content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)] shadow-[0px_0px_8px_0px_rgba(5,2,20,0.04),0px_2px_4px_0px_rgba(5,2,20,0.04)]", "data-node-id": "2:196", "data-name": "State=Default, Size=S, Type=Secondary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1584", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "2:198" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1579", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Default" && size === "L" && type === "Line") {
        return (h("div", { className: className || "border border-[#ff6c53] border-solid content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative rounded-[var(--16,16px)]", "data-node-id": "2:200", "data-name": "State=Default, Size=L, Type=Line" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1289", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner30 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#ff6c53] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:202" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1294", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner31 })))));
    }
    if (state === "Default" && size === "M" && type === "Line") {
        return (h("div", { className: className || "border border-[#ff6c53] border-solid content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:204", "data-name": "State=Default, Size=M, Type=Line" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1444", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner30 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#ff6c53] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:206" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1439", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner31 })))));
    }
    if (state === "Default" && size === "S" && type === "Line") {
        return (h("div", { className: className || "border border-[#ff6c53] border-solid content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:208", "data-name": "State=Default, Size=S, Type=Line" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1469", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner30 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#ff6c53] text-[14px] whitespace-nowrap", "data-node-id": "2:210" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1474", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner31 })))));
    }
    if (state === "Default" && size === "L" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative", "data-node-id": "2:212", "data-name": "State=Default, Size=L, Type=Text" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1324", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:214" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1329", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Default" && size === "M" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative", "data-node-id": "2:216", "data-name": "State=Default, Size=M, Type=Text" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1369", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:218" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1374", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Default" && size === "S" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative", "data-node-id": "2:220", "data-name": "State=Default, Size=S, Type=Text" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1534", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "2:222" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1529", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Hover" && size === "L" && type === "Secondary") {
        return (h("div", { className: className || "bg-[#c8ccd0] content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative rounded-[var(--16,16px)]", "data-node-id": "2:224", "data-name": "State=Hover, Size=L, Type=Secondary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1274", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:226" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1269", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Hover" && size === "M" && type === "Secondary") {
        return (h("div", { className: className || "bg-[#c8ccd0] content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:228", "data-name": "State=Hover, Size=M, Type=Secondary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1419", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:230" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1424", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Hover" && size === "S" && type === "Secondary") {
        return (h("div", { className: className || "bg-[#c8ccd0] content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:232", "data-name": "State=Hover, Size=S, Type=Secondary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1569", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "2:234" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1574", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Hover" && size === "L" && type === "Line") {
        return (h("div", { className: className || "border border-[#fc4f0e] border-solid content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative rounded-[var(--16,16px)]", "data-node-id": "2:236", "data-name": "State=Hover, Size=L, Type=Line" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1299", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner32 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#fc4f0e] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:238" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1304", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner33 })))));
    }
    if (state === "Hover" && size === "M" && type === "Line") {
        return (h("div", { className: className || "border border-[#fc4f0e] border-solid content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:240", "data-name": "State=Hover, Size=M, Type=Line" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1449", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner32 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#fc4f0e] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:242" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1454", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner33 })))));
    }
    if (state === "Hover" && size === "S" && type === "Line") {
        return (h("div", { className: className || "border border-[#fc4f0e] border-solid content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:244", "data-name": "State=Hover, Size=S, Type=Line" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1484", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner30 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#fc4f0e] text-[14px] whitespace-nowrap", "data-node-id": "2:246" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1479", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner31 })))));
    }
    if (state === "Hover" && size === "L" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative", "data-node-id": "2:248", "data-name": "State=Hover, Size=L, Type=Text" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1334", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#363636] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:250" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1339", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Hover" && size === "M" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative", "data-node-id": "2:252", "data-name": "State=Hover, Size=M, Type=Text" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1384", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#363636] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:254" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1379", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Hover" && size === "S" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative", "data-node-id": "2:256", "data-name": "State=Hover, Size=S, Type=Text" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1544", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#363636] text-[14px] whitespace-nowrap", "data-node-id": "2:258" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1539", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Press/Active" && size === "L" && type === "Secondary") {
        return (h("div", { className: className || "bg-[#2f3337] content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative rounded-[var(--16,16px)]", "data-node-id": "2:260", "data-name": "State=Press/Active, Size=L, Type=Secondary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1284", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap", "data-node-id": "2:262" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1279", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 })))));
    }
    if (state === "Press/Active" && size === "M" && type === "Secondary") {
        return (h("div", { className: className || "bg-[#2f3337] content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:264", "data-name": "State=Press/Active, Size=M, Type=Secondary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1434", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap", "data-node-id": "2:266" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1429", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 })))));
    }
    if (state === "Press/Active" && size === "S" && type === "Secondary") {
        return (h("div", { className: className || "bg-[#2f3337] content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:268", "data-name": "State=Press/Active, Size=S, Type=Secondary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1564", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap", "data-node-id": "2:270" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1559", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 })))));
    }
    if (state === "Press/Active" && size === "L" && type === "Line") {
        return (h("div", { className: className || "border border-[#fd6816] border-solid content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative rounded-[var(--16,16px)]", "data-node-id": "2:272", "data-name": "State=Press/Active, Size=L, Type=Line" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1309", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner34 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#fd6816] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:274" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1314", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner35 })))));
    }
    if (state === "Press/Active" && size === "M" && type === "Line") {
        return (h("div", { className: className || "border border-[#fd6816] border-solid content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:276", "data-name": "State=Press/Active, Size=M, Type=Line" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1464", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner34 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#fd6816] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:278" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1459", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner35 })))));
    }
    if (state === "Press/Active" && size === "S" && type === "Line") {
        return (h("div", { className: className || "border border-[#fd6816] border-solid content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:280", "data-name": "State=Press/Active, Size=S, Type=Line" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1489", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner30 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#fd6816] text-[14px] whitespace-nowrap", "data-node-id": "2:282" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1494", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner31 })))));
    }
    if (state === "Press/Active" && size === "L" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative", "data-node-id": "2:284", "data-name": "State=Press/Active, Size=L, Type=Text" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1344", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:286" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1349", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Press/Active" && size === "M" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative", "data-node-id": "2:288", "data-name": "State=Press/Active, Size=M, Type=Text" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1404", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#2f3337] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:290" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1399", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Press/Active" && size === "S" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative", "data-node-id": "2:292", "data-name": "State=Press/Active, Size=S, Type=Text" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1549", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner28 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "2:294" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1554", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner29 })))));
    }
    if (state === "Disabled" && size === "L" && type === "Secondary") {
        return (h("div", { className: className || "bg-[#ebebeb] border border-[#ebebeb] border-solid content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative rounded-[var(--16,16px)]", "data-node-id": "2:296", "data-name": "State=Disabled, Size=L, Type=Secondary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1599", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#b5b7ba] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:298" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1604", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
    }
    if (state === "Disabled" && size === "M" && type === "Secondary") {
        return (h("div", { className: className || "bg-[#ebebeb] border border-[#ebebeb] border-solid content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:300", "data-name": "State=Disabled, Size=M, Type=Secondary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1654", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#b5b7ba] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:302" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1649", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
    }
    if (state === "Disabled" && size === "S" && type === "Secondary") {
        return (h("div", { className: className || "bg-[#ebebeb] border border-[#ebebeb] border-solid content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:304", "data-name": "State=Disabled, Size=S, Type=Secondary" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1659", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#b5b7ba] text-[14px] whitespace-nowrap", "data-node-id": "2:306" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1664", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
    }
    if (state === "Disabled" && size === "L" && type === "Line") {
        return (h("div", { className: className || "bg-[#ebebeb] border border-[#ebebeb] border-solid content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative rounded-[var(--16,16px)]", "data-node-id": "2:308", "data-name": "State=Disabled, Size=L, Type=Line" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1609", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#b5b7ba] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:310" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1614", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
    }
    if (state === "Disabled" && size === "M" && type === "Line") {
        return (h("div", { className: className || "bg-[#ebebeb] border border-[#ebebeb] border-solid content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:312", "data-name": "State=Disabled, Size=M, Type=Line" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1644", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#b5b7ba] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:314" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1639", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
    }
    if (state === "Disabled" && size === "S" && type === "Line") {
        return (h("div", { className: className || "bg-[#ebebeb] border border-[#ebebeb] border-solid content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative rounded-[var(--12,12px)]", "data-node-id": "2:316", "data-name": "State=Disabled, Size=S, Type=Line" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1669", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#b5b7ba] text-[14px] whitespace-nowrap", "data-node-id": "2:318" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1674", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
    }
    if (state === "Disabled" && size === "L" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative", "data-node-id": "2:320", "data-name": "State=Disabled, Size=L, Type=Text" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1619", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#b5b7ba] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:322" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1624", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
    }
    if (state === "Disabled" && size === "M" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--8,8px)] h-[44px] items-center justify-center px-[var(--20,20px)] py-[var(--12,12px)] relative", "data-node-id": "2:324", "data-name": "State=Disabled, Size=M, Type=Text" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1634", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[#b5b7ba] text-[16px] text-center whitespace-nowrap", "data-node-id": "2:326" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1629", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
    }
    if (state === "Disabled" && size === "S" && type === "Text") {
        return (h("div", { className: className || "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative", "data-node-id": "2:328", "data-name": "State=Disabled, Size=S, Type=Text" },
            iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1679", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner26 }))),
            h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#b5b7ba] text-[14px] whitespace-nowrap", "data-node-id": "2:330" }, "Btn name"),
            iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1684", "data-name": "spinner_24" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner27 })))));
    }
    return (h("div", { className: className || "bg-[#ff6c53] content-stretch flex gap-[var(--8,8px)] h-[52px] items-center justify-center px-[var(--20,20px)] py-[var(--16,16px)] relative rounded-[var(--16,16px)]", "data-node-id": "2:116", "data-name": "State=Default, Size=L, Type=Primary" },
        iconLeft && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1177", "data-name": "spinner_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner24 }))),
        h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap", "data-node-id": "2:118" }, "Btn name"),
        iconRight && (h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "14:1204", "data-name": "spinner_24" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgSpinner25 })))));
}
