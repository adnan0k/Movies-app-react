import React, { useEffect, useState } from 'react'
import Search from './components/Search'
import Spinner from './components/Spinner';

const API_BASEURL = 'https://api.themoviedb.org/3' 

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;


const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`,
    }
};


const App = () => {

  const [searchTerm, setsearchTerm] = useState('');
  const [errorMessage, seterrorMessage] = useState('');
  const [movies, setmovies] = useState([]);
  const [isLoading, setisLoading] = useState(false);



  const fetchMovies = async() => {

    setisLoading(true);
    seterrorMessage('');


    try {
      const BASE_ENDPOINT = `${API_BASEURL}/discover/movie?sort_by=popularity.desc'`;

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
       
      
    }catch (error) {
      console.log(`Error: ${error}`)
      seterrorMessage("Please Try again, There is an Error fetching movies:")
      
    }finally{
      setisLoading(false);
    }
  }

  useEffect(() => {
    fetchMovies();
  }, [])
  

  return (

    <main>
      <div className='pattern' />

      <div className='wrapper'>

      
        <header>
          <img src="./hero.png" alt="background" />
          <h1 >Find <span className='text-gradient'>Movies</span> Which You Will Enjoy </h1>
        <Search searchTerm={searchTerm} setsearchTerm={setsearchTerm} />
        </header>

        <h1>{searchTerm}</h1>

        <section className='all-movies'>
          <h2 className='mt-[20px]'>All movies</h2>
          
          {isLoading ? (
              <Spinner />
          ): errorMessage ? (
            <p className="text-white">{errorMessage}</p>
          ): (
            <ul>
            { movies.map((movie) => (
           
              <p key={movie.id} className='text-white'>{movie.title}</p>
              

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

