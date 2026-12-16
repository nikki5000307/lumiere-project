import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function Footer() {
  return (
    <>
      <footer className="w-full bg-surface-container-low py-16 mt-20 shadow-[0_-8px_30px_rgba(255,93,143,0.04)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center">
                  <Icon name="local_fire_department" className="text-primary text-[22px]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-headline font-extrabold text-xl text-on-surface tracking-tight">
                    Lumière Candles
                  </span>
                  <span className="font-label text-[10px] uppercase font-bold text-primary tracking-widest">
                    Sweet Dopamine Home Aromas
                  </span>
                </div>
              </div>
              <p className="text-sm text-on-surface-variant max-w-sm leading-relaxed">
                Handcrafted sensory joy sculpted in dreamy marshmallow silhouettes. 100% homemade coconut-soy
                purity guaranteed. Non-toxic, vegan, and mindfully created to lift your room spirit.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-label font-bold bg-secondary-fixed text-on-secondary-fixed">
                  <Icon name="verified" className="text-[14px]" />
                  100% Vegan
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-label font-bold bg-tertiary-fixed text-on-tertiary-fixed">
                  <Icon name="spa" className="text-[14px]" />
                  Zero Headache Burn
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-label font-bold bg-primary-fixed text-on-primary-fixed">
                  <Icon name="favorite" className="text-[14px]" />
                  Slow Poured
                </span>
              </div>
            </div>
            <div className="lg:col-span-3 flex flex-col gap-3">
              <span className="font-label font-bold text-xs uppercase tracking-wider text-primary">
                Curated Navigation
              </span>
              <ul className="flex flex-col gap-2.5 text-sm text-on-surface-variant font-medium">
                <li className="hover:text-primary transition-colors">
                  <Link className="" href="/">
                    Home
                  </Link>
                </li>
                <li className="hover:text-primary transition-colors">
                  <Link className="" href="/collection">
                    Handmade Collection
                  </Link>
                </li>
                <li className="hover:text-primary transition-colors">
                  <Link className="" href="/how-its-made">
                    How It&apos;s Made &amp; DIY
                  </Link>
                </li>
                <li className="hover:text-primary transition-colors">
                  <Link className="" href="/story">
                    Our Story &amp; Purity
                  </Link>
                </li>
                <li className="hover:text-primary transition-colors">
                  <Link className="" href="/contact">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <span className="font-label font-bold text-xs uppercase tracking-wider text-secondary">
                Direct Storefronts
              </span>
              <ul className="flex flex-col gap-2.5 text-sm text-on-surface-variant font-medium">
                <li className="hover:text-secondary transition-colors">
                  <a className="inline-flex items-center gap-2" href="#">
                    <Icon name="shopping_cart" className="text-[16px] text-secondary" />
                    Amazon Prime Storefront
                  </a>
                </li>
                <li className="hover:text-secondary transition-colors">
                  <a className="inline-flex items-center gap-2" href="#">
                    <Icon name="storefront" className="text-[16px] text-secondary" />
                    Meesho Verified Craft Shop
                  </a>
                </li>
                <li className="hover:text-secondary transition-colors">
                  <a className="inline-flex items-center gap-2" href="#">
                    <Icon name="local_mall" className="text-[16px] text-secondary" />
                    Flipkart Supermart
                  </a>
                </li>
              </ul>
              <div className="pt-4">
                <span className="font-label font-bold text-xs uppercase tracking-wider text-on-surface-variant block mb-2">
                  Join Our Candle Club
                </span>
                <div className="flex items-center gap-2">
                  <a
                    aria-label="Instagram"
                    className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed transition-all"
                    href="#"
                  >
                    <Icon name="photo_camera" className="text-[18px]" />
                  </a>
                  <a
                    aria-label="Pinterest"
                    className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed transition-all"
                    href="#"
                  >
                    <Icon name="push_pin" className="text-[18px]" />
                  </a>
                  <a
                    aria-label="Chat"
                    className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed transition-all"
                    href="#"
                  >
                    <Icon name="chat_bubble" className="text-[18px]" />
                  </a>
                  <a
                    aria-label="Email"
                    className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed transition-all"
                    href="#"
                  >
                    <Icon name="mail" className="text-[18px]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-label text-on-surface-variant">
            <p className="">© 2025 Lumière Candles Co. Crafted with love &amp; botanical botanics.</p>
            <div className="flex items-center gap-6">
              <span className="">Non-toxic</span>
              <span className="">Paraffin-Free</span>
              <span className="">Cruelty-Free Studio</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
