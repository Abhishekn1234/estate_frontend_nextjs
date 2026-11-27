import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Home,
  KeyRound,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import FeaturedProperties from "@/components/property/FeaturedProperties";

const categories = [
  { title: "Homes to buy", detail: "Find a place to call yours", icon: Home, href: "/properties?listingType=SALE", tint: "bg-[#e3f0e5]" },
  { title: "Homes to rent", detail: "Make your next move", icon: KeyRound, href: "/properties?listingType=RENT", tint: "bg-[#f3eadc]" },
  { title: "Commercial", detail: "Space for what’s next", icon: Building2, href: "/properties?propertyType=COMMERCIAL", tint: "bg-[#e8e8f3]" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#123e30] text-white">
        <div className="absolute -right-36 -top-56 h-[680px] w-[680px] rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-32 h-[440px] w-[440px] rounded-full border border-white/10" />
        <div className="absolute bottom-[-18rem] left-[-10rem] h-[520px] w-[520px] rounded-full bg-[#1b684a]/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-[1320px] gap-9 px-4 pb-14 pt-12 sm:gap-12 sm:px-5 sm:pb-20 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-24">
          <div className="max-w-[660px]">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.13em] text-[#c1e1ce]">
              <Sparkles size={14} /> A BETTER WAY TO FIND HOME
            </p>
            <h1 className="mt-6 text-[clamp(2.6rem,10vw,4.375rem)] font-semibold leading-[1.04] tracking-[-0.045em] sm:mt-7 sm:text-6xl lg:text-[70px]">
              Find a place
              <span className="block font-serif italic font-normal text-[#a8d7b8]">to belong.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-[#d3e2d9] sm:text-lg">
              Thoughtfully explore homes for sale and rent. Your next chapter starts with the right address.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-[#deebe2] sm:mt-9 sm:text-sm">
              <span className="flex items-center gap-2"><Check size={16} className="text-[#9ed2ac]" />A home for every chapter</span>
              <span className="flex items-center gap-2"><Check size={16} className="text-[#9ed2ac]" />Direct owner enquiries</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px] lg:ml-auto">
            <div className="absolute -inset-4 rotate-[-3deg] rounded-[36px] bg-[#2b7254]/50" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#f7f5ef] p-4 text-[#183329] shadow-2xl sm:rounded-[30px] sm:p-7">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6e7c72]">Your next move</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">What are you looking for?</h2>
                </div>
                <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-[#e1efe4] text-[#286344] sm:flex"><Search size={22} /></div>
              </div>
              <form action="/properties" className="mt-7 space-y-4">
                <label className="block text-xs font-bold uppercase tracking-[0.12em] text-[#738078]">
                  I want to
                  <select name="listingType" defaultValue="SALE" className="mt-2 block h-12 w-full rounded-xl border border-[#dfe5df] bg-white px-4 text-sm font-medium normal-case tracking-normal text-[#23372b] outline-none focus:border-[#4f8d68] focus:ring-4 focus:ring-[#4f8d68]/10">
                    <option value="SALE">Buy a home</option>
                    <option value="RENT">Rent a home</option>
                  </select>
                </label>
                <label className="block text-xs font-bold uppercase tracking-[0.12em] text-[#738078]">
                  City or neighbourhood
                  <span className="mt-2 flex h-12 items-center gap-3 rounded-xl border border-[#dfe5df] bg-white px-4 focus-within:border-[#4f8d68] focus-within:ring-4 focus-within:ring-[#4f8d68]/10">
                    <MapPin size={17} className="text-[#699177]" />
                    <input name="location" placeholder="Try Bengaluru or Indiranagar" className="min-w-0 flex-1 bg-transparent text-sm font-medium normal-case tracking-normal text-[#23372b] outline-none placeholder:font-normal placeholder:text-[#9ca69e]" />
                  </span>
                </label>
                <label className="block text-xs font-bold uppercase tracking-[0.12em] text-[#738078]">
                  Property type
                  <select name="propertyType" defaultValue="" className="mt-2 block h-12 w-full rounded-xl border border-[#dfe5df] bg-white px-4 text-sm font-medium normal-case tracking-normal text-[#23372b] outline-none focus:border-[#4f8d68] focus:ring-4 focus:ring-[#4f8d68]/10">
                    <option value="">Any property type</option>
                    <option value="APARTMENT">Apartment</option>
                    <option value="VILLA">Villa</option>
                    <option value="HOUSE">Independent house</option>
                    <option value="PLOT">Plot</option>
                    <option value="COMMERCIAL">Commercial</option>
                  </select>
                </label>
                <button className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#145c45] px-5 font-semibold text-white transition hover:bg-[#0f4937]">
                  <Search size={18} /> Find my place <ArrowRight size={17} />
                </button>
              </form>
              <p className="mt-4 text-center text-xs text-[#8b978e]">Browse at your pace. Your next chapter is out there.</p>
            </div>
            <div className="absolute -bottom-5 -left-7 hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 text-[#1b3b2b] shadow-lg sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e6f2e7] text-[#31734d]"><ShieldCheck size={18} /></span>
              <span><span className="block text-sm font-bold">Find with confidence</span><span className="block text-xs text-[#78837b]">Simple, direct, and yours</span></span>
            </div>
          </div>
        </div>
        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-5 px-5 py-5 text-xs font-medium text-[#d5e5db] lg:px-8">
            <span>Thoughtful discovery</span><span className="hidden h-1 w-1 rounded-full bg-[#9fd4b2] sm:block" />
            <span>Homes that feel like yours</span><span className="hidden h-1 w-1 rounded-full bg-[#9fd4b2] sm:block" />
            <span>Connect directly with owners</span><span className="hidden h-1 w-1 rounded-full bg-[#9fd4b2] sm:block" />
            <span>Move at your own pace</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-5 sm:py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#588067]">Start somewhere</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-[#19372a] sm:text-[40px]">A home for every kind of move.</h2>
            <p className="mt-3 max-w-xl text-[15px] leading-7 text-[#737f76]">Whether you’re putting down roots or finding your next adventure, there’s a way in.</p>
          </div>
          <Link href="/properties" className="inline-flex items-center gap-2 text-sm font-bold text-[#145c45] hover:gap-3">Explore all properties <ArrowRight size={17} /></Link>
        </div>
        <div className="mt-7 grid gap-3 sm:mt-9 sm:gap-4 md:grid-cols-3">
          {categories.map(({ title, detail, icon: Icon, href, tint }) => (
            <Link key={title} href={href} className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-[#e8ebe7] bg-white p-4 transition hover:-translate-y-1 hover:border-[#d3e2d7] hover:shadow-lg sm:rounded-[22px] sm:p-6">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl sm:h-14 sm:w-14 ${tint} text-[#245b43]`}><Icon size={23} /></span>
                <span className="min-w-0"><span className="block font-semibold text-[#21372b]">{title}</span><span className="mt-1 block text-sm text-[#829087]">{detail}</span></span>
              </div>
              <ArrowUpRight size={19} className="text-[#7e9385] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#145c45]" />
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#eff3ed] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#588067]">Fresh on the market</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-[#19372a] sm:text-[40px]">New places to fall for.</h2>
            </div>
            <Link href="/properties?sort=newest" className="inline-flex items-center gap-2 text-sm font-bold text-[#145c45]">See all listings <ArrowRight size={17} /></Link>
          </div>
          <FeaturedProperties />
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="relative min-h-[310px] overflow-hidden rounded-[30px] bg-gradient-to-br from-[#dceade] via-[#d4e4d7] to-[#f0dfc7] p-8 sm:min-h-[380px] sm:p-11">
          <div className="absolute -bottom-16 -right-10 h-64 w-64 rounded-full border-[34px] border-white/30" />
          <div className="relative flex h-full max-w-md flex-col justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-[#286344]"><ArrowDownRight size={22} /></span>
            <div className="mt-20">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#4c7358]">Ready for your next chapter?</p>
              <p className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#1e3b2c]">Let’s find the place that feels like you.</p>
            </div>
          </div>
        </div>
        <div className="max-w-xl lg:pl-8">
          <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#588067]">Made for real life</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#19372a] sm:text-[42px]">Less searching.<br />More feeling at home.</h2>
          <p className="mt-5 text-[15px] leading-7 text-[#737f76]">Browse clear listings, save the places you love, and reach property owners directly. Your search should feel less like a chore and more like possibility.</p>
          <div className="mt-7 space-y-4 text-sm font-medium text-[#3d5948]">
            <p className="flex items-center gap-3"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e0eee2] text-[#36764e]"><Check size={15} /></span>Search homes by the details that matter to you</p>
            <p className="flex items-center gap-3"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e0eee2] text-[#36764e]"><Check size={15} /></span>Keep favourites together in one place</p>
            <p className="flex items-center gap-3"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e0eee2] text-[#36764e]"><Check size={15} /></span>Start a conversation with property owners</p>
          </div>
          <Link href="/properties" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#145c45] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0f4937]">Start exploring <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
