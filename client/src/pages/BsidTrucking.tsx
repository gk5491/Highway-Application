import { Button } from "@/components/ui/button";

export const BsidTrucking = (): JSX.Element => {
  return (
    <div className="bg-white overflow-hidden w-full min-w-[390px] min-h-[844px] relative">
      {/* Background truck image */}
      <img
        className="absolute top-[260px] left-0 w-[390px] h-[584px] object-cover"
        alt="Gemini generated"
        src="/figmaAssets/gemini-generated-image-2t97r12t97r12t97-1.png"
      />

      {/* White ellipse blur overlay at top */}
      <div className="absolute top-[-184px] left-[calc(50.00%_-_355px)] w-[710px] h-[588px] bg-white rounded-[354.89px/293.81px] blur-[48.7px]" />

      {/* Status bar */}
      <div className="absolute top-px left-0 w-[390px] h-9 bg-white">
        <div className="absolute top-[calc(50.00%_-_8px)] left-[21px] w-[54px] [font-family:'Inter',Helvetica] font-semibold text-[#333333] text-[15px] text-center tracking-[-0.30px] leading-[normal]">
          9:41
        </div>

        <img
          className="absolute top-[13px] left-[345px] w-6 h-[11px]"
          alt="Battery"
          src="/figmaAssets/battery.png"
        />

        <img
          className="absolute top-[13px] right-[50px] w-[15px] h-[11px]"
          alt="Wifi"
          src="/figmaAssets/wifi.svg"
        />

        <img
          className="absolute top-3.5 right-[70px] w-[17px] h-[11px]"
          alt="Cellular connection"
          src="/figmaAssets/cellular-connection.svg"
        />
      </div>

      {/* Logo placeholder */}
      <div className="absolute top-[139px] left-[calc(50.00%_-_104px)] [font-family:'Montserrat',Helvetica] font-medium text-black text-2xl text-center tracking-[0] leading-[26px] whitespace-nowrap">
        Logo will be here
      </div>

      {/* Company slogan */}
      <div className="absolute top-[201px] left-[calc(50.00%_-_187px)] w-[374px] [font-family:'Montserrat',Helvetica] font-bold text-[#e21926] text-2xl text-center tracking-[0] leading-[26px]">
        Slogan of the company
      </div>

      {/* Continue button */}
      <div className="absolute top-[752px] left-[calc(50.00%_-_179px)]">
        <Button className="w-[358px] h-[50px] bg-[#e21825] hover:bg-[#c41520] rounded-full [font-family:'Work_Sans',Helvetica] font-bold text-white text-base text-center tracking-[0] leading-6">
          Continue
        </Button>
      </div>

      {/* Footer credit */}
      <div className="absolute top-[916px] left-[calc(50.00%_-_82px)] h-4 flex items-center justify-center [font-family:'Geist',Helvetica] font-light text-white text-xs text-center tracking-[0] leading-[16.2px] whitespace-nowrap">
        developed by Pure Technology
      </div>
    </div>
  );
};
