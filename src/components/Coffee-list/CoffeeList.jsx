import { useState } from "react";
import CoffeeJS from "../data/Coffee";
import CoffeeItem from "../Coffee-Item/CoffeeItem";
import logo from "../img/icon.svg";

function CoffeeList() {
  const [search, setSearch] = useState(CoffeeJS);
  const [coffees] = useState(CoffeeJS);
  const handleSearch = (e) => {
    const keyword = e.target.value.toLowerCase();
    let mencari = coffees.filter((item) => {
      return (
        item.name.toLowerCase().includes(keyword) ||
        item.price.toString().includes(keyword) ||
        item.deskriptions.some((d) => d.toLowerCase().includes(keyword))
      );
    });
    setSearch(mencari);
  };
  return (
    <div className="flex flex-col justify-center pt-10">
      <img src={logo} alt="" className="h-60" />
      <input
        className="bg-[#D9D9D9] mx-35 py-3.75 pl-7.75 rounded-full outline-0 font-poppins font-semibold placeholder:text-black/75"
        type="text"
        placeholder="Search your favorite coffee here..."
        onChange={handleSearch}
      />
      <div className="">
        {search.length === 0 ? (
          <div className="mt-10 w-full font-bold text-3xl text-center">
            data tidak ditemukan
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-7.5 mx-auto my-25 font-poppins">
            {search.map((item) => (
              <CoffeeItem key={item.id} coffee={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CoffeeList;
