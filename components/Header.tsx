// import { getProducts } from "@/lib/api";
import Product from "@/components/Product";

const Header = () => {
  const products = [
    {
      id: 1,
      image_path: "/pubg.png",
      title: "Pubg Golbal UC",
      category: "PUBG",
      price: 4.00,
      stock: 100,
    }
  ];
  return (
    <section className="p-8 md:p-16 overflow-hidden w-full">
      <div className="space-y-4">
        <span className="text-signal border border-signal/50 p-2 text-xs tracking-widest font-mono uppercase bg-signal/10">Discover Cards You Want</span>
        <h1 className="mt-6 font-display text-[clamp(3.25rem,8vw,7rem)] uppercase leading-[0.86] tracking-[-0.045em] text-paper">
          Top up.
          <span className="block text-brand">Drop in.</span>
          <span className="block">Dominate.</span>
        </h1>
        <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-paper/70 sm:text-lg">
          Your game, fully loaded. Grab PUBG UC, Robux, Diamonds and more in
          seconds — no account, no waiting, no fuss.
        </p>
      </div>
      <div className="flex -space-x-[30%] md:-space-x-12 translate-y-28 translate-x-0 md:translate-x-40 w-fit scale-90 ">

        <div className="rounded-lg -rotate-5 z-10 hover:scale-105 hover:-translate-y-10  transition-all duration-300 ease-in"><Product product={products[0]} /></div>
        <div className="rounded-lg -translate-y-5 z-20 hover:scale-105 hover:-translate-y-10  transition-all duration-300 ease-in"><Product product={products[0]} /></div>
        <div className="rounded-lg rotate-5 z-10 hover:scale-105 hover:-translate-y-10  transition-all duration-300 ease-in"><Product product={products[0]} /></div>
      </div>
    </section>
  );
}

export default Header;

// [0]  == <div className=" rounded-lg -rotate-10 translate-y-10 hover:scale-105 hover:translate-y-0  transition-all duration-300 ease-in"><Product product={products[0]} /></div>
//
// [4] == <div className=" rounded-lg rotate-10 translate-y-10 hover:scale-105 hover:translate-y-0 transition-all duration-300 ease-in"><Product product={products[0]} /></div>

