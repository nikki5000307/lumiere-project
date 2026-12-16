import Icon from "@/components/ui/Icon";
import { CategorySection } from "@/components/collection/CollectionFilter";
import SniffNotes from "@/components/collection/SniffNotes";

export default function CollectionChapters() {
  return (
    <>
      <CategorySection category="beverages">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-label uppercase tracking-widest text-primary font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span> Collection Chapter 01
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface tracking-tight mt-1">
              Beverages &amp; Cafe Delights
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-md">
            Meticulously formulated clear gel ice cubes embedded in velvety milk layers. Infuses your study or
            morning room with the authentic aroma of roasted beans.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <article className="flex flex-col bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
            <div className="relative bg-surface-container-low h-80 overflow-hidden flex items-center justify-center p-4">
              <img
                alt="Ice Latte Gel &amp; Soy Candle"
                className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBswVb7YF0CF5AcCWsVYN-4no6a3wPc2Lhr9HVR9YEflb-ToJfvam_qcwPRyt6kg63XSEWtcdZJBp-3g-L5SndipsPfdrAZ09wDQ9BM8eH1OYuOEH9jZxk48q5zg7casLDt8f5c5DLrQX8uQfaZFrQqpgfxH2bZ8XYjTL_PDrM1_Ag0Q2MXQozqgaSuIeViQx_ogQ4IFxGG9TBmbLSo0mK8juAFiOBdBfRXccYavro_T0sDwqy1YD8yeRR9KgQmNzLZKA"
              />
              <span className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-label font-bold text-on-surface uppercase tracking-wider">
                {" "}
                Best Seller{" "}
              </span>
              <span className="absolute top-4 right-4 bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full text-[10px] font-label font-bold uppercase">
                {" "}
                Gel &amp; Soy Hybrid
              </span>
            </div>
            <div className="p-6 flex flex-col flex-grow justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-label text-primary font-bold uppercase">
                    Cafe Note Series
                  </span>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant font-label">
                    <Icon name="star" className="text-[16px] text-primary" filled /> 4.9 (380+)
                  </div>
                </div>
                <h3 className="font-headline font-bold text-xl text-on-surface">
                  Ice Latte Gel &amp; Soy Candle
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant font-normal mt-2 leading-relaxed">
                  Ultra-realistic translucent gel ice cubes layered atop a creamy soy milk pour, surrounded by
                  real dark-roasted coffee bean accents. Rich espresso &amp; vanilla swirl.
                </p>
                <SniffNotes>
                  <p className="">
                    <strong className="text-on-surface">Top:</strong> Fresh Ground Arabica, Steam Froth
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Heart:</strong> Condensed Sweet Milk, Caramel Drizzle
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Base:</strong> Madagascar Bean Vanilla, Toasted
                    Hazelnut
                  </p>
                </SniffNotes>
              </div>
              <div className="pt-3 flex flex-col gap-2">
                <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">
                  Direct Marketplace Checkout
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <a
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-full bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-on-primary text-[11px] font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="shopping_bag" className="text-[14px]" /> Amazon{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-full bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed hover:text-on-secondary text-[11px] font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="store" className="text-[14px]" /> Meesho{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-full bg-surface-container hover:bg-on-surface text-on-surface hover:text-surface text-[11px] font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="local_mall" className="text-[14px]" /> Flipkart
                  </a>
                </div>
              </div>
            </div>
          </article>
          <article className="flex flex-col bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
            <div className="relative bg-surface-container-low h-80 overflow-hidden flex items-center justify-center p-4">
              <img
                alt="Lavender Iced Latte Soy Candle"
                className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzS0XF5u21p4UYM07vOG7QxZ8aN9ljyPNHidVUDwIaC-2LbhF4sOqKUo0PEFywIe0rJ0k0LC0jOB0h6Mg9Tysp-e3368xMT1ZoxcmEK2ZDCnVK_ja64cn1OLl55szgW27l4cswSM5aHCIeKwCFVcFwytq_3YntjjLyb-BaUYbfqarKZ8McT-GmqSz34_axTRMqaEyJ_p_WFfLc9GPZsOdWHfcqdRQN4JUxXO458iPx_82JcMrEw2mXzSFqC5gdjTYX1A"
              />
              <span className="absolute top-4 left-4 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-[11px] font-label font-bold uppercase tracking-wider">
                {" "}
                Pair Duo (Set of 2){" "}
              </span>
              <span className="absolute top-4 right-4 bg-surface-container-lowest/90 px-3 py-1 rounded-full text-[10px] font-label font-bold uppercase text-tertiary">
                {" "}
                15 oz Glass Tumbler
              </span>
            </div>
            <div className="p-6 flex flex-col flex-grow justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-label text-tertiary font-bold uppercase">
                    Pastel Dream Aroma
                  </span>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant font-label">
                    <Icon name="star" className="text-[16px] text-primary" filled /> 4.9 (210)
                  </div>
                </div>
                <h3 className="font-headline font-bold text-xl text-on-surface">
                  Lavender Iced Latte Candle Set
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant font-normal mt-2 leading-relaxed">
                  Whimsical purple ombré wax layered with hand-cast lilac jelly ice blocks. Botanical French
                  lavender essential oil meets silky warm oat milk.
                </p>
                <SniffNotes>
                  <p className="">
                    <strong className="text-on-surface">Top:</strong> French Lavender Bud, Bergamot Zest
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Heart:</strong> Warm Oat Milk, Violet Leaf
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Base:</strong> Spun Amber, Clean Musk
                  </p>
                </SniffNotes>
              </div>
              <div className="pt-3 flex flex-col gap-2">
                <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">
                  Direct Marketplace Checkout
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-on-primary text-xs font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="shopping_bag" className="text-[16px]" /> Buy on Amazon Prime{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed hover:text-on-secondary text-xs font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="store" className="text-[16px]" /> Shop on Meesho
                  </a>
                </div>
              </div>
            </div>
          </article>
          <article className="flex flex-col bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
            <div className="relative bg-surface-container-low h-80 overflow-hidden flex items-center justify-center p-4">
              <img
                alt="Whiskey on the Rocks Gel Candle"
                className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYe4i97MRLx-lI1SSePEmPOxOK-SV09gGCmIv6l6f4simBiaFnLkVPmcUJxdrn-Hs-KNMkLMO_dGl91L8PYmCTS-eSTnQt3DVyGw07N5xJzZgZHGygMtgu0XnQZ0qUa7Wu61FaykxkSdr2elDJlhldcsl_T0i9HDDzJ_fKP-67HOwoo5s4Ajt8uIDlVKpcy4yeR8bmYXgQkFvkxMT00rsecoD0HOmj142tlLm8vfZH7en_-tnOC7B3ersvO2b3ApwOtA"
              />
              <span className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-label font-bold text-on-surface uppercase tracking-wider">
                {" "}
                Curated Gift{" "}
              </span>
              <span className="absolute top-4 right-4 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-[10px] font-label font-bold uppercase">
                {" "}
                150g Crystal Glass
              </span>
            </div>
            <div className="p-6 flex flex-col flex-grow justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-label text-secondary font-bold uppercase">
                    Lounge Collection
                  </span>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant font-label">
                    <Icon name="star" className="text-[16px] text-primary" filled /> 4.8 (145)
                  </div>
                </div>
                <h3 className="font-headline font-bold text-xl text-on-surface">
                  Whiskey on Rocks Gel Candle
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant font-normal mt-2 leading-relaxed">
                  Warm golden-amber translucent gel wax topped with hyper-detailed frozen-look ice cubes.
                  Boasts an intoxicating Tennessee oak barrel, maple, and smoky bourbon accord.
                </p>
                <SniffNotes>
                  <p className="">
                    <strong className="text-on-surface">Top:</strong> Aged Whiskey Mash, Cinnamon Bark
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Heart:</strong> Charred White Oak, Maple Sugar
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Base:</strong> Tobacco Leaf, Bourbon Vanilla
                  </p>
                </SniffNotes>
              </div>
              <div className="pt-3 flex flex-col gap-2">
                <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">
                  Direct Marketplace Checkout
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-on-primary text-xs font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="shopping_bag" className="text-[16px]" /> Buy on Amazon{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed hover:text-on-secondary text-xs font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="store" className="text-[16px]" /> Shop on Meesho
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </CategorySection>
      <CategorySection category="desserts">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-label uppercase tracking-widest text-primary font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span> Collection Chapter 02
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface tracking-tight mt-1">
              Brown World — Decadent Dessert Wax
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-md">
            Whipped candle pastries sculpted to resemble fine patisserie confections. Zero calories, 100%
            endorphin-boosting baker aroma.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <article className="flex flex-col bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
            <div className="relative bg-surface-container-low h-80 overflow-hidden flex items-center justify-center p-4">
              <img
                alt="Layered Chocolate Mousse Dessert Candle"
                className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuInzpIMGSLzx_e_n26NA34gD4bvrTkuO8PS0fPLrDIMcp7VgYwtca76QOgeJZktrDGs3vyc20yWslIvsBD4cAoKPq_4ZhUKumvtmGseFhqCkaGueWl1Usy6Dq_S1AnIlpfc2s2JPR1bZyZcbPq_BRQhSHDB3W3WfOlaFxftgCBi4J5GLe1H2pYKS7UW8wq03Er02cHcKbx2MLIdI1Lw-3bZ7CLORa73LKnwmvt3NlTCqu8TrEJmOFvAv4lzgXIt1sgQ"
              />
              <span className="absolute top-4 left-4 bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full text-[11px] font-label font-bold uppercase tracking-wider">
                {" "}
                100% Soy Wax{" "}
              </span>
              <span className="absolute top-4 right-4 bg-surface-container-lowest/90 px-3 py-1 rounded-full text-[10px] font-label font-bold uppercase text-on-surface">
                {" "}
                Multi-Layered
              </span>
            </div>
            <div className="p-6 flex flex-col flex-grow justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-label text-primary font-bold uppercase">
                    Patisserie Candle Co
                  </span>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant font-label">
                    <Icon name="star" className="text-[16px] text-primary" filled /> 5.0 (420)
                  </div>
                </div>
                <h3 className="font-headline font-bold text-xl text-on-surface">
                  Layered Chocolate Mousse Candle
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant font-normal mt-2 leading-relaxed">
                  Three-tiered dessert glass featuring cookie crumble wax substrate, velvety milk cream, and
                  hand-whipped Belgian cocoa mousse garnished with miniature chocolate bars.
                </p>
                <SniffNotes>
                  <p className="">
                    <strong className="text-on-surface">Top:</strong> Warm Cocoa Butter, Shaved Truffle
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Heart:</strong> Heavy Whipped Sweet Cream
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Base:</strong> Dutch Dark Chocolate, Biscuit Crust
                  </p>
                </SniffNotes>
              </div>
              <div className="pt-3 flex flex-col gap-2">
                <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">
                  Direct Marketplace Checkout
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <a
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-full bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-on-primary text-[11px] font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    Amazon{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-full bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed hover:text-on-secondary text-[11px] font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    {" "}
                    Meesho{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-full bg-surface-container hover:bg-on-surface text-on-surface hover:text-surface text-[11px] font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    {" "}
                    Flipkart
                  </a>
                </div>
              </div>
            </div>
          </article>
          <article className="flex flex-col bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
            <div className="relative bg-surface-container-low h-80 overflow-hidden flex items-center justify-center p-4">
              <img
                alt="Dubai Pistachio Chocolate Parfait Candle"
                className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6fvVChDKDl4kI932qWtpZe5T4vmF4jzv_YEiw08wp1G9FlQ3DCphMBaUT9TKVt-QtftiRoHWADVOPCumjZUqCXjJiQqwPCzMj-FLzup2CsXn6D_UrexwfC24SfgT8Q2E2e7PN8YRqAxYg-M9dYNO3vjncN7nZevkgD5i4IUC3Vw_wutqeVqSifbewhnyZPTr2vJ2ofLUOjjKoeKUplIdGKE36Y9X4dWKwiiqrqoPIOh-WrhijsZty6sLIiHdgc5IYkw"
              />
              <span className="absolute top-4 left-4 bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full text-[11px] font-label font-bold uppercase tracking-wider">
                {" "}
                Viral Trend{" "}
              </span>
              <span className="absolute top-4 right-4 bg-surface-container-lowest/90 px-3 py-1 rounded-full text-[10px] font-label font-bold uppercase text-secondary">
                {" "}
                16 oz Parfait Glass
              </span>
            </div>
            <div className="p-6 flex flex-col flex-grow justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-label text-secondary font-bold uppercase">
                    Gourmet Edition
                  </span>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant font-label">
                    <Icon name="star" className="text-[16px] text-primary" filled /> 4.9 (530)
                  </div>
                </div>
                <h3 className="font-headline font-bold text-xl text-on-surface">
                  Dubai Pistachio Chocolate Parfait
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant font-normal mt-2 leading-relaxed">
                  Inspired by the world-famous Dubai pistachio kunafa chocolate bar. Piped silky pistachio
                  green cream candle wax with crushed pistachio sprinkles and wax chocolate tiles.
                </p>
                <SniffNotes>
                  <p className="">
                    <strong className="text-on-surface">Top:</strong> Roasted Sicilian Pistachio, Kataifi
                    Dough
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Heart:</strong> Sweet Tahini Cream, Melted Milk
                    Chocolate
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Base:</strong> Browned Butter, Golden Honey
                  </p>
                </SniffNotes>
              </div>
              <div className="pt-3 flex flex-col gap-2">
                <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">
                  Direct Marketplace Checkout
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-on-primary text-xs font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="shopping_bag" className="text-[16px]" /> Buy on Amazon{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed hover:text-on-secondary text-xs font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="store" className="text-[16px]" /> Shop on Meesho
                  </a>
                </div>
              </div>
            </div>
          </article>
          <article className="flex flex-col bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
            <div className="relative bg-surface-container-low h-80 overflow-hidden flex items-center justify-center p-4">
              <img
                alt="Chocolate Bliss Gourmet Dessert Candle"
                className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBM08ueXkTqPvm_kIoJP5ZkrDj3gcrmEQ9H9JGzRCSC_sqUpNghBQqbPoMwTf-nvo1WUCNSpge10dk3nnQNO3qcp3uTrr8_2tQ4p2o1JCcg0xDjP8RWDYpLQqiiIyfaREXDv0Gx955WbuPZqQjezUswqn7IPf7DurDiqbL3HXH1Hk2OyfhfuZ-Sb0fhuOcVcKZP20d5GE2UVPKlm31ElmJ2F_lY-2fereKYcWAO9US4f2YjXerI11Xg8J52Yn9Jikjfnw"
              />
              <span className="absolute top-4 left-4 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-[11px] font-label font-bold uppercase tracking-wider">
                {" "}
                Organic Soy Wax{" "}
              </span>
              <span className="absolute top-4 right-4 bg-surface-container-lowest/90 px-3 py-1 rounded-full text-[10px] font-label font-bold uppercase text-on-surface">
                {" "}
                8 oz Tumbler
              </span>
            </div>
            <div className="p-6 flex flex-col flex-grow justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-label text-primary font-bold uppercase">
                    Carhart Heritage
                  </span>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant font-label">
                    <Icon name="star" className="text-[16px] text-primary" filled /> 4.8 (190)
                  </div>
                </div>
                <h3 className="font-headline font-bold text-xl text-on-surface">
                  Chocolate Bliss Gourmet Candle
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant font-normal mt-2 leading-relaxed">
                  Generous fluffy whipped chocolate swirl topped with sculpted sandwich cookies, miniature
                  chocolate bars, and organic cocoa crumble dusting.
                </p>
                <SniffNotes>
                  <p className="">
                    <strong className="text-on-surface">Top:</strong> Dark Chocolate Chips, Fresh Baked
                    Biscuit
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Heart:</strong> Marshmallow Fluff, Fudge Frosting
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Base:</strong> French Vanilla, Sweet Tonka Bean
                  </p>
                </SniffNotes>
              </div>
              <div className="pt-3 flex flex-col gap-2">
                <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">
                  Direct Marketplace Checkout
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <a
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-full bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-on-primary text-[11px] font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    Amazon{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-full bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed hover:text-on-secondary text-[11px] font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    {" "}
                    Meesho{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-full bg-surface-container hover:bg-on-surface text-on-surface hover:text-surface text-[11px] font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    {" "}
                    Flipkart
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </CategorySection>
      <CategorySection category="lotus">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-label uppercase tracking-widest text-secondary font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary-container"></span> Collection Chapter 03
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface tracking-tight mt-1">
              Nature &amp; Floral Harmony
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-md">
            Inspired by tranquil temple water bodies. Sculpted botanical lotus blooms that gracefully float on
            deep emerald wax water with multi-wick clarity.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="flex flex-col md:flex-row bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
            <div className="relative bg-surface-container-low md:w-1/2 h-80 md:h-auto overflow-hidden flex items-center justify-center p-4">
              <img
                alt="Floating Lotus Pond Candle Brass Bowl"
                className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQmrILp__eEQ4KgVw0XPrRcCejy4GPRa8bUQYDOKZ9etNlW_3T2B-6NketCtPBIHBf4XIesiwihz9NgaJyI7EAUTjRSsd8mD7msO4I_l5zJXwglV0Lff1RODyCgLuOv91Zydl5ODzP2-OOu72hfof5-8jHVULADxCkKeTJiIXu5ELuC3aSyguH9ohAiiApE-9AMkVu4RW9F_Zp5oNaLs77xIEamgoepXSq9bfqMFRmeUa-sTEj37j5H5Z7X7G9qy7dAw"
              />
              <span className="absolute top-4 left-4 bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full text-[11px] font-label font-bold uppercase tracking-wider">
                {" "}
                Statement Centerpiece{" "}
              </span>
              <span className="absolute bottom-4 right-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-label font-bold uppercase text-on-surface">
                {" "}
                4 Pure Cotton Wicks
              </span>
            </div>
            <div className="p-6 md:w-1/2 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-label text-secondary font-bold uppercase">
                    Brass Urli Masterpiece
                  </span>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant font-label">
                    <Icon name="star" className="text-[16px] text-primary" filled /> 5.0 (178)
                  </div>
                </div>
                <h3 className="font-headline font-bold text-2xl text-on-surface">
                  Floating Lotus Pond Brass Bowl
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant font-normal mt-2 leading-relaxed">
                  Set within a solid brushed brass metallic dish. Translucent emerald pond wax holds
                  hand-poured coral pink lotus blooms, delicate lily pads, and silver dew pearl drops.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-surface-container text-[11px] font-label font-medium text-on-surface">
                    Water Lily Bloom
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container text-[11px] font-label font-medium text-on-surface">
                    Green Bamboo
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container text-[11px] font-label font-medium text-on-surface">
                    Morning Rain Mist
                  </span>
                </div>
              </div>
              <div className="pt-4 flex flex-col gap-2">
                <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">
                  Direct Marketplace Checkout
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-on-primary text-xs font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="local_shipping" className="text-[16px]" /> Amazon Prime{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed hover:text-on-secondary text-xs font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="store" className="text-[16px]" /> Meesho Direct
                  </a>
                </div>
              </div>
            </div>
          </article>
          <article className="flex flex-col md:flex-row bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
            <div className="relative bg-surface-container-low md:w-1/2 h-80 md:h-auto overflow-hidden flex items-center justify-center p-4">
              <img
                alt="Dual Lotus Glass Blossom Candle"
                className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHCFWAHTqZngZCQKUWE8w9eBSpm0a7RqVJtoE7Qe1ZET-wgJ7Zfeg8go9xANaxAjfZF5v_2lxrAZm4JbzKcI48iDDur22Vao24eOCXRwu_O3sIy5nqvy828AhPmvRNTDrqEuO7ldjDTuQSoMXiFWvm5VB85d8LXzfBgJ-jtNQVStyrumOB2hZG_ystLZSIoDiMLkUjzsNpRm0BBF42p92T6P5qWG7exbmK7jxLzV73Juua8i-7mXxV_5Ll7E1Aoj-Akw"
              />
              <span className="absolute top-4 left-4 bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full text-[11px] font-label font-bold uppercase tracking-wider">
                {" "}
                Twin Gift Pack{" "}
              </span>
              <span className="absolute bottom-4 right-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-label font-bold uppercase text-on-surface">
                {" "}
                Crystal Bowls
              </span>
            </div>
            <div className="p-6 md:w-1/2 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-label text-secondary font-bold uppercase">
                    Nouveau Haven Botanical
                  </span>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant font-label">
                    <Icon name="star" className="text-[16px] text-primary" filled /> 4.9 (240)
                  </div>
                </div>
                <h3 className="font-headline font-bold text-2xl text-on-surface">
                  Dual Lotus Glass Blossom Candle
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant font-normal mt-2 leading-relaxed">
                  Pair of round glass dishes with mint-green botanical lotus petals, detailed carved veined
                  pads, and soothing aquatic floral aroma notes for meditation and peaceful evenings.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-surface-container text-[11px] font-label font-medium text-on-surface">
                    Fresh White Lotus
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container text-[11px] font-label font-medium text-on-surface">
                    Sea Moss
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container text-[11px] font-label font-medium text-on-surface">
                    Soft Cedarwood
                  </span>
                </div>
              </div>
              <div className="pt-4 flex flex-col gap-2">
                <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">
                  Direct Marketplace Checkout
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-on-primary text-xs font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="local_shipping" className="text-[16px]" /> Amazon Prime{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed hover:text-on-secondary text-xs font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="store" className="text-[16px]" /> Meesho Direct
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </CategorySection>
      <CategorySection category="berries">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-label uppercase tracking-widest text-primary font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span> Collection Chapter 04
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface tracking-tight mt-1">
              Elegant Berries &amp; Botanicals
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-md">
            Hand-cast realistic raspberry and blackberry beads bathed in tart crimson jelly wax glaze over
            silky vanilla soy cream.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="flex flex-col md:flex-row bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
            <div className="relative bg-surface-container-low md:w-1/2 h-80 md:h-auto overflow-hidden flex items-center justify-center p-4">
              <img
                alt="Raspberry Charm Whipped Candle"
                className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIZVpINbE1vau5_QRJ8sYAdXXf4TElJC2ZKkwHbf4dsk0pPHchi5xy0lcFMgpeqbuDNi5CVus5Xhmv86ZWrWrsgt20IeT_Pb_9wQVPVpw6WKMSRPEkfGlhFaDpFLM1VlhnrZ3RSXPmZYfATc0VpYkVmuIysIXn9DKMN1j2SFPnw1LGAdsW8mgx5oHGrSvNm8zn5qIyq6_KhnnUQbWpSTdF3ltIHObSgxgoDBK07z6x3ugMTpH3SnE-VBM4h-h8OtERDg"
              />
              <span className="absolute top-4 left-4 bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full text-[11px] font-label font-bold uppercase tracking-wider">
                {" "}
                Pair Duo Set{" "}
              </span>
              <span className="absolute bottom-4 right-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-label font-bold uppercase text-primary">
                {" "}
                Black Raspberry / Vanilla
              </span>
            </div>
            <div className="p-6 md:w-1/2 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-label text-primary font-bold uppercase">
                    Signature Berry Drop
                  </span>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant font-label">
                    <Icon name="star" className="text-[16px] text-primary" filled /> 4.9 (310)
                  </div>
                </div>
                <h3 className="font-headline font-bold text-2xl text-on-surface">
                  Raspberry Charm Whipped Candle
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant font-normal mt-2 leading-relaxed">
                  Showcases individually sculpted high-texture wax raspberries submerged in ruby jelly glaze.
                  Bottom section features ultra-smooth organic soy infused with natural plum and bean vanilla.
                </p>
                <SniffNotes>
                  <p className="">
                    <strong className="text-on-surface">Top:</strong> Tart Wild Raspberry, Sun-Ripened
                    Blackberry
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Heart:</strong> Italian Plum, Sweet Red Currant
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Base:</strong> French Vanilla Cream, Sugar Crystals
                  </p>
                </SniffNotes>
              </div>
              <div className="pt-4 flex flex-col gap-2">
                <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">
                  Direct Marketplace Checkout
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <a
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-full bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-on-primary text-[11px] font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    Amazon{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-full bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed hover:text-on-secondary text-[11px] font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    {" "}
                    Meesho{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-full bg-surface-container hover:bg-on-surface text-on-surface hover:text-surface text-[11px] font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    {" "}
                    Flipkart
                  </a>
                </div>
              </div>
            </div>
          </article>
          <article className="flex flex-col md:flex-row bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
            <div className="relative bg-surface-container-low md:w-1/2 h-80 md:h-auto overflow-hidden flex items-center justify-center p-4">
              <img
                alt="Ruby Milk Double-Wick Berry Preserve"
                className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuxmfsiY4Oy6b1-6CUDnccm-nXtMlls16aMM3czFr27hOLa6xZkD68M__YNlu94JyEPWDA5ml8Yfi0-88_lGIHODTj_3lN1AUVpdGF2wzxEf9ZlsqYV-Bo8X-WbaA33Bh1XEHqWTmB67vUcNbCJOg5MleotbQldunud1NzKsZnWDuGGRAsA2e2Xvuh25WggW11ICTOhV2SRHt_x0b9odJgZgeRMmCFg6OgWlFzdHSYqgln0MawV-clVxVSI9wdn-O3GA"
              />
              <span className="absolute top-4 left-4 bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-[11px] font-label font-bold uppercase tracking-wider">
                {" "}
                Wood Wick Crackle{" "}
              </span>
              <span className="absolute bottom-4 right-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-label font-bold uppercase text-on-surface">
                {" "}
                100% Naturel Soy
              </span>
            </div>
            <div className="p-6 md:w-1/2 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-label text-primary font-bold uppercase">
                    Lunaria Land Edition
                  </span>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant font-label">
                    <Icon name="star" className="text-[16px] text-primary" filled /> 5.0 (490)
                  </div>
                </div>
                <h3 className="font-headline font-bold text-2xl text-on-surface">
                  Ruby Milk Double-Wick Preserve
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant font-normal mt-2 leading-relaxed">
                  Wide-mouth glass vessel layered with overflowing ruby raspberry wax beads, natural wooden
                  crackle wick, and a smooth dairy milk soy foundation that burns ultra-clean.
                </p>
                <SniffNotes>
                  <p className="">
                    <strong className="text-on-surface">Top:</strong> Glazed Crimson Raspberries, Pomegranate
                    Pip
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Heart:</strong> Almond Milk, Strawberry Nectar
                  </p>
                  <p className="">
                    <strong className="text-on-surface">Base:</strong> Cedar Wood Smoke, Marshmallow Crème
                  </p>
                </SniffNotes>
              </div>
              <div className="pt-4 flex flex-col gap-2">
                <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">
                  Direct Marketplace Checkout
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-on-primary text-xs font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="shopping_bag" className="text-[16px]" /> Buy on Amazon{" "}
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed hover:text-on-secondary text-xs font-label font-bold transition-all shadow-sm"
                    href="#"
                  >
                    <Icon name="store" className="text-[16px]" /> Shop on Meesho
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </CategorySection>
    </>
  );
}
