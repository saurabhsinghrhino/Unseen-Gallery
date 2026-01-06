import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "./components/Loader";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [setIndex, setSetIndex] = useState(1);

  const getData = async () => {
    let data = await axios.get(
      `https://picsum.photos/v2/list?page=${setIndex}&limit=12`
    );
    setUserData(data.data);
  };
  let printUserData = <Loader />;

  useEffect(
    function () {
      getData();
    },
    [setIndex]
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx} className="flex justify-center items-center">
          <a href={elem.url} target="_blank">
            <div className="h-60 w-60 rounded-xl overflow-hidden  max-[1200px]:h-40 max-[1200px]:w-40">
              <img
                className="h-full w-full object-cover"
                src={elem.download_url}
                alt="img"
              />
            </div>
            <h2 className="text-xl font-bold text-center">{elem.author}</h2>
          </a>
        </div>
      );
    });
  }
  return (
    <div className="bg-white text-black h-screen overflow-auto">
      <div className="h-[100px] w-full bg-black flex px-10 py-5 justify-between">
        <h1 className="text-5xl text-white font-bold">{setIndex}</h1>
        <h1 className="text-6xl text-white font-bold">UnSeen</h1>
      </div>
      <div className="h-[80%] overflow-auto flex justify-center items-center flex-wrap gap-4  max-[1200px]:py-10">
        {printUserData}
      </div>
      <div className="h-[80px] bg-white w-full flex justify-center items-center gap-10 absolute bottom-0 left-1/2 transform -translate-x-1/2">
        <button
          className="bg-black text-white font-bold px-5 py-2.5 rounded-full text-lg cursor-pointer active:scale-90"
          onClick={() => {
            if (setIndex > 1) {
              setSetIndex(setIndex - 1);
              setUserData([]);
            } else {
              setSetIndex(1);
              setUserData([]);
            }
          }}
        >
          Prev
        </button>
        <button
          className="bg-black text-white font-bold px-5 py-2.5 rounded-full text-lg cursor-pointer active:scale-90"
          onClick={() => {
            setSetIndex(setIndex + 1);
            setUserData([]);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
