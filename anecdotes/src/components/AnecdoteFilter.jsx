import { filterChange } from "../reducers/filterReducer";
import { useDispatch } from "react-redux"

const AnecdoteFilter = () => {
    const dispatch = useDispatch()

    const handleChange = (e) => {
        const filter = e.target.value
        dispatch(filterChange(filter))
    }
  return (
    <input
      type="text"
      name="filter"
      onChange={handleChange}
    />
  );
};

export default AnecdoteFilter