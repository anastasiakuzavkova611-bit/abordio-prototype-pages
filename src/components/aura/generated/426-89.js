// Generated from Figma node 426:89; vanilla DOM template, no React runtime.
import { h, Fragment } from '../vdom.js'
const assetPathPrefix = new URL('../../../assets/figma/426-89/', import.meta.url).href.replace(/\/$/, '');
const imgAbordio = `${assetPathPrefix}/7f77f.svg`;
const imgBusiness = `${assetPathPrefix}/1d505.svg`;
const imgAbordio1 = `${assetPathPrefix}/adc8b.svg`;
const imgBusiness1 = `${assetPathPrefix}/6db52.svg`;
const imgAbordio2 = `${assetPathPrefix}/1acbb.svg`;
const imgAbordio3 = `${assetPathPrefix}/e79b4.svg`;
const imgBusiness2 = `${assetPathPrefix}/fd13a.svg`;
const imgAbordio4 = `${assetPathPrefix}/0926b.svg`;
const imgBusiness3 = `${assetPathPrefix}/12592.svg`;
const imgAbordio5 = `${assetPathPrefix}/a7060.svg`;
const imgBusiness4 = `${assetPathPrefix}/5bbfd.svg`;
export default function Logo({ className, platform = "B2C", size = "M", type = "Horizontal" }) {
    const isB2BAndHorizontalAndS = platform === "B2B" && type === "Horizontal" && size === "S";
    const isB2BAndVerticalAndM = platform === "B2B" && type === "Vertical" && size === "M";
    const isB2BAndVerticalAndS = platform === "B2B" && type === "Vertical" && size === "S";
    const isB2BAndVerticalAndXs = platform === "B2B" && type === "Vertical" && size === "XS";
    const isB2CAndHorizontalAndM = platform === "B2C" && type === "Horizontal" && size === "M";
    return (h("div", { className: className || `relative ${isB2BAndVerticalAndXs ? "content-stretch flex flex-col gap-[4.424px] h-[32px] items-start w-[75px]" : isB2BAndVerticalAndS ? "content-stretch flex flex-col gap-[6.076px] h-[44px] items-start w-[103px]" : isB2BAndVerticalAndM ? "content-stretch flex flex-col gap-[7.18px] h-[52px] items-start w-[121px]" : isB2CAndHorizontalAndM ? "h-[32px] w-[140px]" : isB2BAndHorizontalAndS ? "content-stretch flex gap-[9.34px] h-[24px] items-end w-[186px]" : "content-stretch flex gap-[12.403px] h-[32px] items-end w-[247px]"}`, id: isB2BAndVerticalAndXs ? "node-437_2" : isB2BAndVerticalAndS ? "node-435_209" : isB2BAndVerticalAndM ? "node-426_86" : isB2CAndHorizontalAndM ? "node-426_87" : isB2BAndHorizontalAndS ? "node-435_152" : "node-426_88" },
        h("div", { className: isB2BAndVerticalAndXs ? "h-[17.143px] relative shrink-0 w-[74.552px]" : isB2BAndVerticalAndS ? "h-[23.543px] relative shrink-0 w-[102.384px]" : isB2BAndVerticalAndM ? "h-[27.824px] relative shrink-0 w-[121px]" : isB2CAndHorizontalAndM ? "absolute h-[32px] left-0 top-0 w-[140px]" : isB2BAndHorizontalAndS ? "h-[24.129px] relative shrink-0 w-[104.928px]" : "h-[32.042px] relative shrink-0 w-[139.34px]", id: isB2BAndVerticalAndXs ? "node-437_3" : isB2BAndVerticalAndS ? "node-435_210" : isB2BAndVerticalAndM ? "node-426_8" : isB2CAndHorizontalAndM ? "node-426_28" : isB2BAndHorizontalAndS ? "node-435_153" : "node-424_289", "data-name": "Abordio" },
            h("div", { className: `absolute ${isB2CAndHorizontalAndM ? "inset-[0_0_-0.83%_-1.13%]" : "inset-[0_0_-0.59%_-1.14%]"}` },
                h("img", { alt: "", className: "block max-w-none size-full", src: isB2BAndVerticalAndXs ? imgAbordio5 : isB2BAndVerticalAndS ? imgAbordio4 : isB2BAndVerticalAndM ? imgAbordio3 : isB2CAndHorizontalAndM ? imgAbordio2 : isB2BAndHorizontalAndS ? imgAbordio1 : imgAbordio }))),
        platform === "B2B" && (["M", "S"].includes(size) || (type === "Vertical" && size === "XS")) && (h("div", { className: `relative shrink-0 ${isB2BAndVerticalAndXs ? "h-[10.507px] w-[50.877px]" : isB2BAndVerticalAndS ? "h-[14.43px] w-[69.871px]" : isB2BAndVerticalAndM ? "h-[17.053px] w-[82.575px]" : isB2BAndHorizontalAndS ? "h-[14.788px] w-[71.607px]" : "h-[19.638px] w-[95.091px]"}`, id: isB2BAndVerticalAndXs ? "node-437_11" : isB2BAndVerticalAndS ? "node-435_218" : isB2BAndVerticalAndM ? "node-426_16" : isB2BAndHorizontalAndS ? "node-435_161" : "node-424_290", "data-name": "Business" },
            h("div", { className: "absolute inset-[0_-1.46%_0_0]" },
                h("img", { alt: "", className: "block max-w-none size-full", src: isB2BAndVerticalAndXs ? imgBusiness4 : isB2BAndVerticalAndS ? imgBusiness3 : isB2BAndVerticalAndM ? imgBusiness2 : isB2BAndHorizontalAndS ? imgBusiness1 : imgBusiness }))))));
}
