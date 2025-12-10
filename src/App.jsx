import React, { useEffect, useState } from 'react'
import Search from './components/Search'
import Spinner from './components/Spinner';
import MovieCard from './components/MovieCard';
import { updateSearchCount } from './appwrite';

const API_BASEURL = 'https://api.themoviedb.org/3' 

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;


const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`,
    }
};

// using this function to create latency while sending search req to api
 function useDebounce(value, delay) {
      const [debouncedValue, setDebouncedValue] = useState(value);

      useEffect(() => {
        const handler = setTimeout(() => {
          setDebouncedValue(value);
        }, delay);

        return () => {
          clearTimeout(handler);
        };
      }, [value, delay]);

      return debouncedValue;
    }

const App = () => {

  const [searchTerm, setsearchTerm] = useState('');
  const [errorMessage, seterrorMessage] = useState('');
  const [movies, setmovies] = useState([]);
  const [isLoading, setisLoading] = useState(false);

  const debouncedSearchTerm = useDebounce(searchTerm,500);

  const fetchMovies = async(query) => {

    setisLoading(true);
    seterrorMessage('');


    try {
      const BASE_ENDPOINT = query 
      ? `${API_BASEURL}/search/movie?query=${encodeURIComponent(query)}` 
      : `${API_BASEURL}/discover/movie?sort_by=popularity.desc'`;

      const response = await fetch(BASE_ENDPOINT,options);

      if(!response.ok){
        throw new Error("Failed to Fetch Movies")
      }
      const data = await response.json();
      //console.log(data.results[0]['original_title']);
      if(data.Response == 'false'){
        seterrorMessage(data.error || 'failed to fetch movies');
        setmovies([]);
        return;
      }
      //console.log(data.results)
      setmovies(data.results|| []);
      updateSearchCount();
      
    }catch (error) {
      console.log(`Error: ${error}`)
      seterrorMessage("Please Try again, There is an Error fetching movies:")
      
    }finally{
      setisLoading(false);
    }
  }

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm])
  

  return (

    
    <main>
      
      <div className='pattern' />

      <div className='wrapper'>

      
        <header>
          <img src="./hero.png" alt="background" />
          <h1 >Find <span className='text-gradient'>Movies</span> Which You Will Enjoy </h1>
        <Search searchTerm={searchTerm} setsearchTerm={setsearchTerm} />
        </header>

        {/* <h1>{searchTerm}</h1> */}

        <section className='all-movies'>
          <h2 className='mt-[20px]'>All movies</h2>
         
          
          {isLoading ? (
              <Spinner />
          ): errorMessage ? (
            <p className="text-white">{errorMessage}</p>
          ): (
            <ul>
            { movies.map((movie) => (
           
             <MovieCard key={movie.id} movie={movie} />
              

            ))}
            </ul>
          ) }


         
          {errorMessage && <p className='text-red-500'>{errorMessage}</p>}
        </section>


      </div>
    </main>
  )
}

export default App

