"use client";
import image from 'next/image'





export default function Home() {   

  return (
    <div className=" w-300 h-240 bg-white text-center justify-center items-center p-5 pt-10">
      <div className="flex-row w-300 h-10">
        <hi className="text-3xl font-bold font-200 bg-black">Snap <Image src="/icon-close-menu.svg" alt="icon image" className="bg-white" /></hi>
        <p className="text-xl font-normal bg-black">Feacture  <Image src="/icon-close-menu.svg" alt="icon image" className="bg-white" /></p>
        <p className="text-xl font-normal bg-black">Company   <image src="/icon-close-menu.svg" alt="icon image" className="bg-white" /></p>
        <p className="text-xl font-normal bg-black">Career </p>
        <p className="text-xl font-normal bg-black">About <Image src="/icon - close - menu.svg" alt="icon image" className="bg-white" /></p>
      
        <p className="text-xl font-normal bg-black">Login <Image src="/icon-close-menu.svg" alt="icon image" className="bg-white" /></p>
        <button className="w-10 h-4 rounded-md text-xl bg-black">  Register <Image src="/icon-close-menu.svg" alt="icon image" className="bg-white" /> </button>
      </div>


      <div className="flex-col w-150 h-140 px-20" >
        <h2 className="text-4xl bg-black font-bold font-400">Make <br>remote work</br></h2>
        <p> Get you team in sync, no matter your location.<br /> Streamling process,create team ritual,and <br />
          watch productivity soar.</p>
        <button className="w-13 h-5 rounded-md text-2xl bg-black"> learn more <Image src="/images/icon-close-menu.svg" className="bg-white" /></button>


      </div>

      <Image src="/images/image-her0-desktop.png px-20"
        width={500}
        height={170}
        alt=""

      />


      <div className="flex-row px-20">
        <Image src="/images/client-databiz.svg" />
        <Image src="/images/client-audiophile.svg" />
        <Image src="/images/client-meet.svg" />
        <Image src="/images/client-maker.svg" />

      </div>


    </div>
  );


}
