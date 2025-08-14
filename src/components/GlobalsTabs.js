const GlobalTabs = ({ active }) => {
  return (
    <div className="global-tabs">
      <div className="inner container">
        <a
          className={"tab" + (active === "dest" ? " active" : "")}
          href="#/destinacije"
          title="Prikaži destinacije"
        >
          Destinacije
        </a>
        <a
          className={"tab" + (active === "ture" ? " active" : "")}
          href="#/ture"
          title="Prikaži ture"
        >
          Ture
        </a>
      </div>
    </div>
  );
};

export default GlobalTabs;
