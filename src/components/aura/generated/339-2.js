// Generated from Figma node 339:2; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
export default function Badge({ className, color = "Green", size = "M", type = "Rate" }) {
    const isBooking = type === "Booking status";
    const isInfoAndMAndBlue = type === "Info" && size === "M" && color === "Blue";
    const isRateAndMAndOrange = type === "Rate" && size === "M" && color === "Orange";
    const isRateAndMAndRed = type === "Rate" && size === "M" && color === "Red";
    const isRateAndSAndGreen = type === "Rate" && size === "S" && color === "Green";
    const badgeId = isBooking ? ({ Confirmed: "737:2620", "No-show": "737:2626", Cancelled: "737:2628", Completed: "737:2630" }[color] || "737:2620") : isInfoAndMAndBlue ? "339:3" : isRateAndSAndGreen ? "481:673" : "318:482";
    const bookingStyle = color === "Confirmed" ? "background:#e8f9ec;color:#17a23a" : color === "No-show" ? "background:#fff0ee;color:#f12727" : color === "Cancelled" ? "background:#f0f0f0;color:#7d7e7f" : "background:#eaf3ff;color:#2072eb";
    return (h("div", { className: className || `content-stretch flex items-center overflow-clip py-[var(--2,2px)] relative ${isBooking ? "px-[var(--8,8px)] rounded-[6px]" : isInfoAndMAndBlue ? "bg-[#2072eb] px-[var(--8,8px)] rounded-[var(--8,8px)]" : isRateAndSAndGreen ? "bg-[#29c646] px-[6px] rounded-[6px]" : isRateAndMAndRed ? "bg-[#f12727] px-[6px] rounded-[6px]" : isRateAndMAndOrange ? "bg-[#f6a61c] px-[6px] rounded-[6px]" : "bg-[#29c646] px-[var(--8,8px)] rounded-[var(--8,8px)]"}`, style: isBooking ? bookingStyle : undefined, id: `node-${badgeId.replace(':', '_')}` },
        h("p", { className: `[word-break:break-word] font-["PT_Root_UI:Medium"] not-italic relative shrink-0 whitespace-nowrap ${isBooking || type === "Rate" && size === "S" ? "leading-[16px] text-[12px]" : "leading-[20px] text-[14px]"}`, style: isBooking ? "color:inherit" : "color:white" }, isBooking ? color : "8,6")));
}
