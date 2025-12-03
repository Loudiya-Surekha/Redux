import { useDispatch , useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchPosts, setFilter } from "../features/posts/postsSlice";

function PostList() {
    const dispatch = useDispatch();
    const {items, filter, loading, error} = useSelector((state)=> state.posts);
    // console.log(items);
    useEffect(()=>{
        dispatch(fetchPosts());
    }, [dispatch]);

    const filteredPosts = items.filter(post=>
        post.title.toLowerCase().includes(filter.toLowerCase())
    );
  return (
    <div>
        <input type="text" placeholder="Filter by title"  value={filter} onChange={(e)=>dispatch(setFilter(e.target.value))}/>
        {
            loading && <p>Loading Posts....</p>
        }
        { error && <p>Error : {error}</p> }

        {
            !loading && filteredPosts.map(post=>(
                <div key ={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                </div>
            ))
        }

    </div>
  )
}

export default PostList