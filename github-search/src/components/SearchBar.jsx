import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { updateQuery, fetchUsers } from '../features/search/searchSlice';

let debounceTimer;

function SearchBar() {
    const dispatch = useDispatch();
    const query = useSelector((state)=>state.search.query);

    const handleChanges =(e)=>{
        dispatch(updateQuery(e.target.value));
    };

    useEffect(()=>{
        if(!query.trim()) return;

        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(()=>{
            dispatch(fetchUsers(query))
        }, 500);

        return () => clearTimeout(debounceTimer);
    }, [query, dispatch]);
  return (
    <div>
        <input type="text" value={query} placeholder='Search Github Users..' onChange={handleChanges} />
    </div>
  )
}

export default SearchBar