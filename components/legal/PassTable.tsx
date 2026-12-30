const passes = [
  { name: "Day", price: "₦500", covers: "1 class day" },
  { name: "Week", price: "₦2,400", covers: "6 class days" },
  { name: "Month", price: "₦8,500", covers: "24 class days" },
  {
    name: "Until JAMB",
    price: "₦18,000",
    covers: "All classes to 13 March 2027. On sale until 16 January 2027",
  },
];

export default function PassTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-primaryBlue/10">
      <table className="w-full border-collapse text-left text-sm sm:text-base">
        <caption className="sr-only">JamBridge 2027 passes and prices</caption>
        <thead className="bg-primaryBlue text-white">
          <tr>
            <th scope="col" className="px-3 py-3 font-bold sm:px-5">Pass</th>
            <th scope="col" className="px-3 py-3 font-bold sm:px-5">Price</th>
            <th scope="col" className="px-3 py-3 font-bold sm:px-5">What it covers</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-primaryBlue/10 bg-white">
          {passes.map((pass) => (
            <tr key={pass.name} className="align-top">
              <th scope="row" className="px-3 py-3 font-semibold text-gray sm:px-5">
                {pass.name}
              </th>
              <td className="whitespace-nowrap px-3 py-3 font-semibold text-primaryBlue sm:px-5">
                {pass.price}
              </td>
              <td className="px-3 py-3 sm:px-5">{pass.covers}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
