// Generated from Figma node 10:13168; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/10-13168/', import.meta.url).href.replace(/\/$/, '');
const imgLogo = `${assetPathPrefix}/2f016.svg`;
const imgAbordioa = `${assetPathPrefix}/19283.svg`;
const imgAdmin = `${assetPathPrefix}/89e4f.png`;
const imgPlaceOutline24 = `${assetPathPrefix}/96bb7.svg`;
const imgNotificationOutline24 = `${assetPathPrefix}/25854.svg`;
const imgLikeOutline24 = `${assetPathPrefix}/e4a88.svg`;
const imgChevronDownSmall24 = `${assetPathPrefix}/b4bc5.svg`;
const imgIconLProfile = `${assetPathPrefix}/66aa2.svg`;
const imgLogo1 = `${assetPathPrefix}/00fd3.svg`;
const imgAbordioa1 = `${assetPathPrefix}/dffa6.svg`;
const imgNotificationOutline25 = `${assetPathPrefix}/3079f.svg`;
const imgIconMProfile = `${assetPathPrefix}/89ad7.svg`;
const imgIconMMenu = `${assetPathPrefix}/71df4.svg`;
const imgLogoTableManager = `${assetPathPrefix}/baf58.svg`;
const imgMailOutline24 = `${assetPathPrefix}/6a600.svg`;
const imgEducationOutline24 = `${assetPathPrefix}/e8d91.svg`;
const imgIconSChevronDown = `${assetPathPrefix}/b1765.svg`;
function Logo({ className, text = "Yes", type = "Primary" }) {
    return (h("div", { className: className || "h-[44px] relative w-[177px]", "data-node-id": "10:12329" },
        h("div", { className: "absolute left-0 size-[44px] top-0", "data-node-id": "10:12330", "data-name": "Logo" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLogo })),
        h("div", { className: "absolute h-[24.044px] left-[50.7px] top-[9px] w-[126px]", "data-node-id": "10:12331", "data-name": "Abordioa" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgAbordioa }))));
}
export default function Headers({ className, property1 = "Rest Manager Header" }) {
    const isHeaders = property1 === "Headers";
    const isRestManagerHeader = property1 === "Rest Manager Header";
    return (h("div", { className: className || isHeaders ? "bg-white content-stretch flex items-center justify-between px-[16px] py-[8px] relative w-[375px]" : undefined, id: isRestManagerHeader ? "node-10_13165" : isHeaders ? "node-10_13166" : "node-10_13167" },
        isHeaders && (h(Fragment, null,
            h("div", { className: "content-stretch flex gap-[24px] items-center relative shrink-0 w-[448px]", "data-node-id": "10:13022", "data-name": "Left side" },
                h(Logo, { className: "h-[44px] relative shrink-0 w-[177px]" }),
                h("div", { className: "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative shrink-0", "data-node-id": "128:779", "data-name": "Buttons" },
                    h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "I128:779;14:1534", "data-name": "spinner_24" },
                        h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgPlaceOutline24 })),
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "I128:779;2:222" }, "Paris"))),
            h("div", { className: "content-stretch flex gap-[var(--32,32px)] items-center relative shrink-0", "data-node-id": "10:13025", "data-name": "Text cell" },
                h("div", { className: "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative shrink-0", "data-node-id": "128:848", "data-name": "Buttons" },
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "I128:848;2:222" }, "For restaurants")),
                h("div", { className: "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative shrink-0", "data-node-id": "128:876", "data-name": "Buttons" },
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "I128:876;2:222" }, "Help"))),
            h("div", { className: "content-stretch flex gap-[var(--24,24px)] items-center justify-end relative shrink-0 w-[448px]", "data-node-id": "10:13028", "data-name": "Cell" },
                h("div", { className: "content-stretch flex gap-[10.5px] items-center relative shrink-0", "data-node-id": "10:13029", "data-name": "Bell" },
                    h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "10:13030", "data-name": "notification_outline_24" },
                        h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgNotificationOutline24 })),
                    h("div", { className: "absolute bg-[#ff6c53] left-[12px] overflow-clip rounded-[225px] size-[12px] top-0", "data-node-id": "10:13031" },
                        h("p", { className: "-translate-x-1/2 [word-break:break-word] absolute font-['PT_Root_UI:Bold'] leading-[9px] left-[5.75px] not-italic text-[9px] text-center text-white top-[1.5px] tracking-[0.36px] uppercase whitespace-nowrap", "data-node-id": "10:13032" }, "1"))),
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "10:13033", "data-name": "like_outline_24" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLikeOutline24 })),
                h("div", { className: "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative shrink-0", "data-node-id": "128:892", "data-name": "Buttons" },
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "I128:892;2:222" }, "EN"),
                    h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "I128:892;14:1529", "data-name": "spinner_24" },
                        h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgChevronDownSmall24 }))),
                h("div", { className: "content-stretch flex gap-[var(--8,8px)] items-center max-w-[193px] relative shrink-0", "data-node-id": "10:13037", "data-name": "Layout" },
                    h("div", { className: "overflow-clip relative shrink-0 size-[32px]", "data-node-id": "10:13038", "data-name": "Icon/L/Profile" },
                        h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgIconLProfile })),
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] max-w-[155px] not-italic overflow-hidden relative shrink-0 text-[#2f3337] text-[16px] text-ellipsis whitespace-nowrap", "data-node-id": "10:13039" }, "Alexander"))),
            h("div", { className: "h-[32px] relative shrink-0 w-[130px]", "data-node-id": "87:738", "data-name": "Logo" },
                h("div", { className: "absolute left-0 size-[31.819px] top-0", "data-node-id": "I87:738;10:12330", "data-name": "Logo" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLogo1 })),
                h("div", { className: "absolute h-[17.388px] left-[36.66px] top-[6.51px] w-[91.119px]", "data-node-id": "I87:738;10:12331", "data-name": "Abordioa" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgAbordioa1 }))),
            h("div", { className: "content-stretch flex gap-[var(--12,12px)] items-center relative shrink-0", "data-node-id": "10:13042", "data-name": "Layout" },
                h("div", { className: "content-stretch flex gap-[10.5px] items-center relative shrink-0", "data-node-id": "10:13043", "data-name": "Bell" },
                    h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "10:13044", "data-name": "notification_outline_24" },
                        h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgNotificationOutline25 })),
                    h("div", { className: "absolute bg-[#ff6c53] left-[12px] overflow-clip rounded-[225px] size-[12px] top-0", "data-node-id": "10:13045" },
                        h("p", { className: "-translate-x-1/2 [word-break:break-word] absolute font-['PT_Root_UI:Bold'] leading-[9px] left-[5.75px] not-italic text-[9px] text-center text-white top-[1.5px] tracking-[0.36px] uppercase whitespace-nowrap", "data-node-id": "10:13046" }, "1"))),
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "10:13047", "data-name": "Icon/M/Profile" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgIconMProfile })),
                h("div", { className: "relative shrink-0 size-[24px]", "data-node-id": "10:13048", "data-name": "Icon/M/Menu" },
                    h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgIconMMenu }))))),
        isRestManagerHeader && (h(Fragment, null,
            h("div", { className: "h-[44px] relative shrink-0 w-[373px]", "data-node-id": "10:13050", "data-name": "Logo_TableManager" },
                h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLogoTableManager })),
            h("div", { className: "content-stretch flex gap-[var(--24,24px)] items-center relative shrink-0", "data-node-id": "10:13070", "data-name": "Layout" },
                h("div", { className: "content-stretch flex gap-[var(--8,8px)] h-[32px] items-center justify-center p-[var(--8,8px)] relative shrink-0", "data-node-id": "128:881", "data-name": "Buttons" },
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[20px] not-italic relative shrink-0 text-[#2f3337] text-[14px] whitespace-nowrap", "data-node-id": "I128:881;2:222" }, "EN"),
                    h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "I128:881;14:1529", "data-name": "spinner_24" },
                        h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgChevronDownSmall24 }))),
                h("div", { className: "content-stretch flex flex-col gap-[var(--0,0px)] items-center relative shrink-0", "data-node-id": "10:13074", "data-name": "Container" },
                    h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "10:13075", "data-name": "mail_outline_24" },
                        h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgMailOutline24 })),
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[16px] not-italic relative shrink-0 text-[#2f3337] text-[12px] text-center whitespace-nowrap", "data-node-id": "10:13076" }, "Support"),
                    h("div", { className: "absolute bg-[#ff6c53] content-stretch flex flex-col items-center justify-center left-[28px] px-[2px] rounded-[40px] size-[16px] top-[-4px]", "data-node-id": "10:13077", "data-name": "Tag" },
                        h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[16px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[0.56px] uppercase w-full", "data-node-id": "10:13078" }, "4"))),
                h("div", { className: "content-stretch flex flex-col gap-[var(--0,0px)] items-center relative shrink-0", "data-node-id": "10:13079", "data-name": "Container" },
                    h("div", { className: "relative shrink-0 size-[20px]", "data-node-id": "10:13080", "data-name": "education_outline_24" },
                        h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgEducationOutline24 })),
                    h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[16px] not-italic relative shrink-0 text-[#2f3337] text-[12px] text-center whitespace-nowrap", "data-node-id": "10:13081" }, "Guide")),
                h("div", { className: "content-stretch flex gap-[var(--8,8px)] items-center max-w-[193px] relative shrink-0", "data-node-id": "10:13082", "data-name": "Layout" },
                    h("div", { className: "relative rounded-[36px] shrink-0 size-[36px]", "data-node-id": "10:13083", "data-name": "Admin" },
                        h("img", { alt: "", className: "absolute inset-0 max-w-none object-cover pointer-events-none rounded-[36px] size-full", src: imgAdmin })),
                    h("div", { className: "content-stretch flex gap-[var(--2,2px)] items-center relative shrink-0", "data-node-id": "10:13084", "data-name": "Dropdown" },
                        h("p", { className: "[word-break:break-word] font-['PT_Root_UI:Bold'] leading-[24px] not-italic overflow-hidden relative shrink-0 text-[#2f3337] text-[16px] text-ellipsis whitespace-nowrap", "data-node-id": "10:13085" }, "Aegean Garden"),
                        h("div", { className: "overflow-clip relative shrink-0 size-[24px]", "data-node-id": "10:13086", "data-name": "Icon/S/Chevron-down" },
                            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgIconSChevronDown })))))))));
}
