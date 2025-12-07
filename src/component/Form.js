import React, { useState } from "react";
import Intrest from "./Intrest";
import Profile from "./Profile";
import Setting from "./Setting";

export default Form = () => {
  const [data, setData] = useState({
    name: "",
    age: null,
    email: "",
    intrests: ["dance", "music"],
    theme: "dark",
  });

  const pages = [
    {
      pageName: "Intrest",
      pageComp: Intrest,
    },
    {
      pageName: "Profile",
      pageComp: Profile,
    },

    { pageName: "Setting", pageComp: Setting },
  ];
  const tabs = [
    { index: 0, tabName: "Profile" },
    { index: 1, tabName: "Intrest" },
    { index: 2, tabName: "Setting" },
  ];

  const [activetab, setActivetab] = useState(tabs[1].tabName);
  console.log(activetab);

  const tabClickHandler = (tabName) => {
    setActivetab(tabName);
  };

  return (
    <div>
      <p>Form page</p>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: " 10px",
          listStyle: "none",
        }}
      >
        {tabs.map((tab, i) => (
          <li
            style={{ cursor: "pointer" }}
            onClick={() => tabClickHandler(tab.tabName)}
          >
            {tab.tabName}
          </li>
        ))}
      </div>

      {pages.map(
        (page, i) =>
          page.pageName === activetab && (
            <page.pageComp data={data} setData={setData} key={i} />
          )
      )}
    </div>
  );
};
