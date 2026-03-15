import svgPaths from "./svg-0t3vy029bf";

function Cover() {
  return <div className="bg-[#99b9e0] h-[40px] shrink-0 w-[128px]" data-name="Cover" />;
}

export default function Tiles() {
  return (
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[16px] shadow-[0px_4px_20px_0px_rgba(174,174,174,0.25)] size-full" data-name="_Tiles">
      <Cover />
      <div className="absolute left-[16px] overflow-clip size-[20px] top-[28px]" data-name="_icon/file-signature">
        <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-6%_-7.5%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.3333 18.6667">
              <g id="Vector">
                <path d={svgPaths.p2c2617c0} fill="var(--fill-0, white)" />
                <path d={svgPaths.p2c2617c0} stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" strokeWidth="2" />
              </g>
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[33.33%] right-[62.5%] top-3/4" data-name="Vector">
          <div className="absolute inset-[-1px_-120%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.83333 2">
              <path d="M1 1H1.83333" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" strokeWidth="2" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[54.17%] right-[8.31%] top-[37.48%]" data-name="Vector">
          <div className="absolute inset-[-13.33%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.50428 9.50428">
              <path d={svgPaths.p247e4900} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[22px] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[16px] not-italic text-[14px] text-[rgba(0,0,0,0.95)] top-[58px] whitespace-nowrap">
        <p className="leading-[32px]">Docs</p>
      </div>
    </div>
  );
}