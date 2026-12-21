// Generated from Figma node 13:1001; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/13-1001/', import.meta.url).href.replace(/\/$/, '');
const imgLogo = `${assetPathPrefix}/2f016.svg`;
const imgAbordioa = `${assetPathPrefix}/19283.svg`;
const imgFrame2131330412 = `${assetPathPrefix}/fcd72.png`;
const imgAppStore = `${assetPathPrefix}/5b0c8.png`;
function Logo({ className, text = "Yes", type = "Primary" }) {
    return (h("div", { className: className || "h-[44px] relative w-[177px]", "data-node-id": "10:12329" },
        h("div", { className: "absolute left-0 size-[44px] top-0", "data-node-id": "10:12330", "data-name": "Logo" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgLogo })),
        h("div", { className: "absolute h-[24.044px] left-[50.7px] top-[9px] w-[126px]", "data-node-id": "10:12331", "data-name": "Abordioa" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: imgAbordioa }))));
}
export default function Footer({ className }) {
    return (h("div", { className: className || "bg-[#2f3337] content-stretch flex flex-col gap-[var(--48,48px)] items-start pb-[var(--72,72px)] pt-[var(--56,56px)] px-[128px] relative rounded-tl-[24px] rounded-tr-[24px] w-[1440px]", "data-node-id": "13:1001", "data-name": "Footer" },
        h("div", { className: "content-stretch flex items-start justify-between relative shrink-0 w-full", "data-node-id": "13:958", "data-name": "Content" },
            h("div", { className: "content-stretch flex gap-[112px] items-end relative shrink-0", "data-node-id": "13:959" },
                h("div", { className: "content-stretch flex flex-col gap-[var(--24,24px)] items-start relative shrink-0", "data-node-id": "13:960" },
                    h(Logo, { className: "h-[44px] relative shrink-0 w-[177px]" }),
                    h("div", { className: "[word-break:break-word] content-stretch flex flex-col font-['PT_Root_UI:Medium'] gap-[var(--12,12px)] items-start leading-[24px] not-italic relative shrink-0 text-[16px] text-white w-full", "data-node-id": "13:962" },
                        h("p", { className: "relative shrink-0 w-full", "data-node-id": "13:963" }, "Personal account"),
                        h("p", { className: "relative shrink-0 w-full", "data-node-id": "13:964" }, "For restaurants"),
                        h("p", { className: "relative shrink-0 w-full", "data-node-id": "13:965" }, "Help"),
                        h("p", { className: "relative shrink-0 w-full", "data-node-id": "13:966" }, "SeatlyBooking@gmail.com"))),
                h("div", { className: "[word-break:break-word] content-stretch flex flex-col font-['PT_Root_UI:Medium'] gap-[var(--24,24px)] items-start leading-[24px] not-italic relative shrink-0 text-[16px] w-[222px]", "data-node-id": "13:967" },
                    h("p", { className: "relative shrink-0 text-[#7d7e7f] w-full", "data-node-id": "13:968" }, "Locations"),
                    h("div", { className: "content-stretch flex flex-col gap-[var(--12,12px)] items-start relative shrink-0 text-white w-full", "data-node-id": "13:969" },
                        h("p", { className: "relative shrink-0 w-full", "data-node-id": "13:970" }, "Recommend in your city"),
                        h("p", { className: "relative shrink-0 w-full", "data-node-id": "13:971" }, "Award winners in your city"),
                        h("p", { className: "relative shrink-0 w-full", "data-node-id": "13:972" }, "Limited number of seats"),
                        h("p", { className: "relative shrink-0 w-full", "data-node-id": "13:973" }, "Open now"))),
                h("div", { className: "[word-break:break-word] content-stretch flex flex-col font-['PT_Root_UI:Medium'] gap-[var(--24,24px)] items-start leading-[24px] not-italic relative shrink-0 text-[16px] w-[222px]", "data-node-id": "13:974" },
                    h("p", { className: "relative shrink-0 text-[#7d7e7f] w-full", "data-node-id": "13:975" }, "Features"),
                    h("div", { className: "content-stretch flex flex-col gap-[var(--12,12px)] items-start relative shrink-0 text-white w-full", "data-node-id": "13:976" },
                        h("p", { className: "relative shrink-0 w-full", "data-node-id": "13:977" }, "Top rated"),
                        h("p", { className: "relative shrink-0 w-full", "data-node-id": "13:978" }, "Outdoor seating"),
                        h("p", { className: "relative shrink-0 w-full", "data-node-id": "13:979" }, "Pet-friendly"),
                        h("p", { className: "relative shrink-0 w-full", "data-node-id": "13:980" }, "Romantic")))),
            h("div", { className: "content-stretch flex flex-col gap-[var(--16,16px)] items-start relative shrink-0 w-[135px]", "data-node-id": "13:981" },
                h("div", { className: "h-[136px] relative rounded-[12px] shrink-0 w-full", "data-node-id": "13:982" },
                    h("img", { alt: "", className: "absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full", src: imgFrame2131330412 })),
                h("div", { className: "h-[40px] relative rounded-[4px] shrink-0 w-full", "data-node-id": "13:983", "data-name": "AppStore" },
                    h("div", { className: "absolute inset-0 overflow-hidden pointer-events-none rounded-[4px]" },
                        h("img", { alt: "", className: "absolute h-[740%] left-[-53.33%] max-w-none top-[-197.5%] w-[1066.67%]", src: imgAppStore }))),
                h("div", { className: "h-[40px] relative rounded-[4px] shrink-0 w-full", "data-node-id": "13:984", "data-name": "GooglePlsy" },
                    h("div", { className: "absolute inset-0 overflow-hidden pointer-events-none rounded-[4px]" },
                        h("img", { alt: "", className: "absolute h-[740%] left-[-53.33%] max-w-none top-[-337.5%] w-[1066.67%]", src: imgAppStore }))))),
        h("div", { className: "[word-break:break-word] content-stretch flex font-['PT_Root_UI:Medium'] gap-[var(--40,40px)] items-center leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap", "data-node-id": "13:985", "data-name": "Layout" },
            h("p", { className: "relative shrink-0", "data-node-id": "13:986" }, "Privacy policy"),
            h("p", { className: "relative shrink-0", "data-node-id": "13:987" }, "Processing of personal data"))));
}
