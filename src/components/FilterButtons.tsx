import { useContext } from "react";
import { FilterContext } from "../context/FilterContext";



function FilterButtons() {
    const filterContext = useContext(FilterContext);
    if (!filterContext) return null;

    const filters = ["all", "active", "completed"];
    const labels = { all: "All", active: "Active", completed: "Completed" };



    return (
    <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
      {filters.map(f => (
        <button
          key={f}
          onClick={() => filterContext.setFilter(f)}
          style={{
            padding: "2px 1.3em",
            fontWeight: 600,
            background: filterContext.filter === f ? "#1080f0" : "#353535",
            color: filterContext.filter === f ? "#fff" : "#bbb",
            border: "none",
            borderRadius: 4,
          }}
        >
          {labels[f]}
        </button>
      ))}
    </div>
  );
}
export default FilterButtons;