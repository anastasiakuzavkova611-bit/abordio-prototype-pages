// Generated from Figma node 350:1805; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/350-1805/', import.meta.url).href.replace(/\/$/, '');
const imgPlatformMobileSizeM = `${assetPathPrefix}/ca76d.png`;
const imgBlur = `${assetPathPrefix}/25f77.svg`;
const imgBlur1 = `${assetPathPrefix}/b7ba0.svg`;
export default function SetCard({ className, platform = "Mobile", size = "M" }) {
    const isDesktop = platform === "Desktop";
    const isDesktopAndM = platform === "Desktop" && size === "M";
    const isDesktopAndS = platform === "Desktop" && size === "S";
    const isMobileAndS = platform === "Mobile" && size === "S";
    return (h("div", { className: className || `content-stretch flex relative ${isMobileAndS ? "items-end px-[var(--16,16px)] py-[var(--12,12px)] rounded-[var(--16,16px)] size-[168px]" : isDesktopAndS ? "h-[180px] items-start px-[var(--16,16px)] py-[var(--12,12px)] rounded-[var(--24,24px)] w-[184px]" : isDesktopAndM ? "h-[368px] items-start px-[var(--24,24px)] py-[var(--20,20px)] rounded-[var(--24,24px)] w-[372px]" : "h-[172px] items-end px-[var(--16,16px)] py-[var(--12,12px)] rounded-[var(--16,16px)] w-[343px]"}`, id: isMobileAndS ? "node-350_1801" : isDesktopAndS ? "node-350_1802" : isDesktopAndM ? "node-350_1803" : "node-350_1804" },
        h("div", { "aria-hidden": true, className: `absolute inset-0 pointer-events-none ${isDesktop ? "rounded-[var(--24,24px)]" : "rounded-[var(--16,16px)]"}` },
            h("img", { alt: "", className: `absolute max-w-none object-cover size-full ${isDesktop ? "rounded-[var(--24,24px)]" : "rounded-[var(--16,16px)]"}`, src: imgPlatformMobileSizeM }),
            h("div", { className: `absolute bg-gradient-to-b inset-0 ${isDesktop ? "from-[rgba(0,0,0,0.27)] rounded-[var(--24,24px)] to-[rgba(0,0,0,0)] via-[40%] via-[rgba(0,0,0,0.09)]" : "from-[15.028%] from-[rgba(0,0,0,0)] rounded-[var(--16,16px)] to-[75.644%] to-[rgba(0,0,0,0.28)] via-[58.258%] via-[rgba(0,0,0,0.12)]"}` })),
        platform === "Mobile" && (h("div", { className: "absolute bottom-0 h-[60px] left-0 right-0", id: isMobileAndS ? "node-350_1791" : "node-349_1781", "data-name": "Blur" },
            h("img", { alt: "", className: "absolute block inset-0 max-w-none size-full", src: isMobileAndS ? imgBlur1 : imgBlur }))),
        h("p", { className: `[word-break:break-word] flex-[1_0_0] font-["PT_Root_UI:Bold"] min-w-px not-italic relative text-white ${platform === "Mobile" ? (size === "M" ? "leading-[32px] text-[24px]" : "leading-[24px] text-[20px]") : isDesktopAndM ? "leading-[40px] text-[40px] tracking-[-0.2px]" : "leading-[32px] text-[24px]"}`, id: isMobileAndS ? "node-350_1792" : isDesktopAndS ? "node-350_1800" : isDesktopAndM ? "node-350_1795" : "node-349_1778" }, "Discounts and\u00A0cashback")));
}
