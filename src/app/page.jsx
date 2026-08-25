import Image from "next/image";

export default function Home() {
  return (
    <>
    <div className="bg-gray-300 w-full h-full">

      <div className="bg-gray-200 w-full h-18 flex justify-center items-center">

        <div className="w-3/4 mx-20 flex gap-17 justify-start items-center">

          <p className="text-black me-5 font-bold text-2xl flex justify-center items-center">
            <img className="w-10" src="/logoGrammarly.png" />
            Grammarly
          </p>

          <p className="text-black pe-2">
            Why Grammarly
            <select></select>
          </p>

          <p className="text-black">
            For Work
            <select></select>
          </p>

          <p className="text-black">
            For Education
            <select></select>
          </p>

          <p className="text-black">
            Compare Plans
            <select></select>
          </p>

          <p className="text-black">
            Tools & Guides
            <select></select>
          </p>
      
        </div>

        <div className="w-1/4 mx-5 gap-10 flex justify-center items-center">

          <p className="text-black font-bold">
            My Grammarly
          </p>

          <div className="bg-green-800 rounded text-white p-2">
            Start a Free Trial
          </div>

        </div>

      </div>

      <div className="bg-gray-300 w-full h-15 flex justify-content items-center">

        <div className="w-1/2 flex">
          <div className="w-1/4 px-20">
            <p className="text-black text-2xl font-bold">Business</p>
          </div>
          <div className="w-3/4 flex justify-center items-center gap-23">
            <p className="text-black">Pricing</p>
            <p className="text-black">Solutions 
              <select></select>
            </p>
            <p className="text-black">Learn</p>
            <p className="text-black">Security</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-950 w-full h-190 flex justify-center items-center pt-20">

        <div className="w-2/3 h-2/3 flex justify-center items-center">

          <div className="w-1/2 h-full ">

            <div className="w-full h-1/3 justify-around text-start">
                <p className="text-gray-300 text-6xl font-bold">AI Your Business Can Run With</p>
            </div>

            <div className="w-full h=1/3 justify-around text-start">
              <p className="text-gray-300 text 2xl:"> Grammarly Business combines AI communication assistance with the knowledge of your entire organization to achieve results. Experience work with the intelligence you need, when you need it, where you’re already working. </p>
            </div>

            <div className="w-full h-1/3 flex justify-start text-center items-center">
              <div className="bg-gray-200 w-1/3 h-1/3 flex justify-center text-center items-center rounded">
                <p className="text-slate-950 text-lg font-bold">Start a Free Trial</p>
              </div>

            </div>
          </div>

          <div className=" w-1/2 h-full flex justify-center items-center">
            <img src="/pessoas2.png" alt="" className="size-150 mb-30" />
          </div>
        </div>
      </div>

      <div className="bg-gray-200 w-full h-[53.49px]"></div>

    </div>
    </>
  );
}
