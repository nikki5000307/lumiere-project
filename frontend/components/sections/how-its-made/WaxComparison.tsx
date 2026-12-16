import Icon from "@/components/ui/Icon";

export default function WaxComparison() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full py-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-label font-bold text-xs uppercase tracking-widest text-secondary block mb-2">
            Uncompromised Cleanliness
          </span>
          <h2 className="font-headline font-extrabold text-2xl sm:text-3xl lg:text-4xl text-on-surface tracking-tight">
            Soy &amp; Gel Wax vs. Mass-Market Paraffin
          </h2>
          <p className="font-body text-sm sm:text-base text-on-surface-variant mt-2 font-medium">
            Why our kitchen crafts look tastier, burn longer, and never leave black soot rings on your
            ceiling.
          </p>
        </div>
        <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead>
              <tr className="border-none text-xs font-label uppercase tracking-wider text-on-surface-variant">
                <th className="py-4 px-4 font-bold">Purity Attribute</th>
                <th className="py-4 px-6 font-extrabold text-primary bg-primary-fixed/30 rounded-t-2xl">
                  Lumière Clean Soy &amp; Gel
                </th>
                <th className="py-4 px-4 font-bold opacity-60">Commercial Paraffin Wax</th>
              </tr>
            </thead>
            <tbody className="divide-none text-sm font-body">
              <tr className="hover:bg-surface-container-low transition-colors">
                <td className="py-4 px-4 font-bold text-on-surface flex items-center gap-2">
                  <Icon name="spa" className="text-secondary text-base" /> Wax Raw Material
                </td>
                <td className="py-4 px-6 bg-primary-fixed/20 font-bold text-on-surface">
                  100% US-Grown Soybeans &amp; Coconut Ester
                </td>
                <td className="py-4 px-4 text-on-surface-variant">Petroleum distillation sludge residue</td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors">
                <td className="py-4 px-4 font-bold text-on-surface flex items-center gap-2">
                  <Icon name="sentiment_very_satisfied" className="text-secondary text-base" /> Headache &amp;
                  Respiratory Impact
                </td>
                <td className="py-4 px-6 bg-primary-fixed/20 font-bold text-primary">
                  Zero benzene, zero toluene (Clean Lungs)
                </td>
                <td className="py-4 px-4 text-on-surface-variant">
                  Releases volatile carcinogenic soot particulates
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors">
                <td className="py-4 px-4 font-bold text-on-surface flex items-center gap-2">
                  <Icon name="timer" className="text-secondary text-base" /> Burn Duration Velocity
                </td>
                <td className="py-4 px-6 bg-primary-fixed/20 font-bold text-on-surface">
                  Burns 45% to 50% longer (cooler burn point)
                </td>
                <td className="py-4 px-4 text-on-surface-variant">
                  Burns hot, rapid, hollow tunneling within hours
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors">
                <td className="py-4 px-4 font-bold text-on-surface flex items-center gap-2">
                  <Icon name="pets" className="text-secondary text-base" /> Pet Safety &amp; Cleanliness
                </td>
                <td className="py-4 px-6 bg-primary-fixed/20 font-bold text-secondary">
                  Washable with warm soapy water &amp; pet-friendly
                </td>
                <td className="py-4 px-4 text-on-surface-variant">
                  Stains carpets, requires chemical solvent cleanup
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors">
                <td className="py-4 px-4 font-bold text-on-surface flex items-center gap-2">
                  <Icon name="nature" className="text-secondary text-base" /> Biodegradability
                </td>
                <td className="py-4 px-6 bg-primary-fixed/20 rounded-b-2xl font-bold text-primary">
                  100% Home Compostable within 90 days
                </td>
                <td className="py-4 px-4 text-on-surface-variant">
                  Non-biodegradable synthetic hydrocarbon waste
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
