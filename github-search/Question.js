// Create a React application using Redux where the search query, loading state, API data, 
// and any error messages are stored in Redux state. The application should have a search bar 
// that fetches GitHub user suggestions from https://api.github.com/search/users?q={query}. 
// The API call should only be triggered once the user has stopped typing for 500 ms. 
// Use functional components and ensure that the component reads all necessary data from 
// Redux rather than local state. While the data is being fetched, display a loading indicator, 
// and once the results are available, display each user’s name. If the API call fails, show an 
// error message.