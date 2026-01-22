import { colours } from "../data/Colours";

function CoffeeItem({ coffee }) {
  return (
    <div className="group relative flex flex-col gap-5 bg-white rounded-2xl w-100 h-130 overflow-hidden">
      <img
        src={coffee.img}
        alt=""
        className="top-0 left-0 rounded-t-2xl h-1/2 object-cover"
      />
      <div className="relative space-y-2 p-5 h-full">
        <div className="flex gap-2">
          {coffee.deskriptions.map((item, index) => (
            <span
              key={index}
              className="px-5 py-1 rounded-full text-sm"
              style={{ backgroundColor: colours[item.toLowerCase()] }}>
              {item}
            </span>
          ))}
        </div>
        <h1 className="font-bold text-5xl">{coffee.name}</h1>
        <h1 className="right-5 bottom-5 absolute font-bold text-5xl">
          {coffee.price}K
        </h1>
      </div>
      <div className="top-1/2 absolute space-y-5 bg-white p-5 h-1/2 overflow-y-auto translate-y-100 group-hover:translate-y-0 duration-300 tramsition-all scrollbar-hide">
        <h1 className="font-bold text-5xl">{coffee.name}</h1>
        <p>{coffee.deskripsiPanjang}</p>
      </div>
    </div>
  );
}

export default CoffeeItem;
