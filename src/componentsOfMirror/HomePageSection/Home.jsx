import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { FaGoogle, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { useNavigate } from 'react-router';
import Slider from "react-slick";
import { Link } from 'react-router';

function Home() {
  const navigate = useNavigate();
  const [trendingMoviesList, setTrendingMoviesList] = useState([]);
  const [trendingError, setTrendingError] = useState(false);
  const [orginalList, setOrginalList] = useState([]);
  const [originalError, setOriginalError] = useState(false);
  const [loading, setLoading] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

  // Fetch Trending Movies
  useEffect(() => {
    const trendingMovies = async () => {
      const token = Cookies.get('jwt_token');
      let url = "https://apis.ccbp.in/movies-app/trending-movies";
      const options = {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      };
      try {
        const response = await fetch(url, options);
        const data = await response.json();
        if (response.ok) {
          setTrendingMoviesList(data.results);
          setTrendingError(false);
          setLoading(false);
        } else {
          setTrendingError(true);
        }
      } catch {
        setTrendingError(true);
      }
    };
    trendingMovies();
  }, []);

  // Fetch Originals
  useEffect(() => {
    const orginalMovies = async () => {
      const token = Cookies.get('jwt_token');
      if (!token) navigate('/');
      let url = "https://apis.ccbp.in/movies-app/originals";
      const options = {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      };
      try {
        const response = await fetch(url, options);
        const data = await response.json();
        if (response.ok) {
          setOrginalList(data.results);
          setOriginalError(false);
          setLoading(false);
        } else {
          setOriginalError(true);
        }
      } catch {
        setOriginalError(true);
      }
    };
    orginalMovies();
  });

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    cssEase: "ease-in-out",
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ]
  };

  const goAccounts = () => navigate('/accounts');
  const popularPage = () => navigate('/popular');
  const searchPageIcon = () => navigate('/search');
  const toggleMenu = () => setMenuOpen(prev => !prev);
  const goContactUs = () => navigate('/contact-us');

  return (
    <div>
      {/* Hero Section */}
      <nav className="flex flex-col w-full px-[4%] py-5 relative z-10 h-[60vh] sm:h-[90vh] bg-cover bg-center bg-[url('https://res.cloudinary.com/dudjdf428/image/upload/v1754038030/Image_2_x6q60d.png')]">
        <div className="flex flex-col w-full">
          <div className="w-full flex h-[5vh] sm:h-[10vh]">
            <img src="https://res.cloudinary.com/dnns0cphq/image/upload/v1727864135/netflix_logo_direct-Photoroom-removebg-preview2_fmlf4l.png" alt="Netflix Logo" className="h-[45px] w-auto" />
            <div className="text-white hidden sm:block">
              <div className='flex gap-4 ml-5 mt-3'>
                <p>Home</p>
                <p onClick={popularPage} className="cursor-pointer">Popular</p>
              </div>
            </div>
            <div className="flex w-[100vw] h-[10vh] justify-items-end">
              <svg onClick={searchPageIcon} xmlns="http://www.w3.org/2000/svg" className="size-6 mt-2 ml-auto text-white h-[4vh] cursor-pointer" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <img src="https://i.postimg.cc/gcwC5MLM/Avatar.png" className="h-[5vh] mt-[5px] ml-4 w-[35px] cursor-pointer hidden sm:block" onClick={goAccounts} />
              <img src="https://res.cloudinary.com/dudjdf428/image/upload/v1754295982/add-to-queue_1_cynvod.png" className="h-[4vh] mt-[5px] ml-4 w-[30px] cursor-pointer sm:hidden" onClick={toggleMenu} />
            </div>
          </div>
          {menuOpen &&
            <div className="flex flex-row ml-10 text-white mb-3">
              <div>
                <p className="cursor-pointer text-[18px] font-[500]">Home</p>
                <p onClick={popularPage}>Popular</p>
                <p onClick={goAccounts} className="cursor-pointer">Account</p>
              </div>
            </div>}
        </div>

        <div className="sm:p-8 flex flex-col h-[50vh] justify-end">
          <p className="text-white text-[35px] font-[500] sm:text-[60px]">Super Man</p>
          <p className="text-white sm:w-[23vw] sm:text-[20px] mt-4 mb-4 w-[80vw] text-[15px]">
            Superman is a fictional superhero who first appeared in American comic books published by DC Comics.
          </p>
          <button className="bg-white p-2 rounded-md mt-2 sm:w-[4vw] w-[20vw]">
            Play
          </button>
        </div>
      </nav>

     
      <div className="bg-black sm:p-10">
       
        <p className="text-white ml-5 text-[20px] font-[500]">Trending Now</p>
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="w-10 h-10 border-4 border-t-transparent border-red-500 rounded-full animate-spin"></div>
          </div>
        ) : trendingError ? (
          <div className="text-center text-white">
            <p>Something went wrong. Please try again</p>
          </div>
        ) : (
          <Slider {...sliderSettings}>
            {trendingMoviesList.map(movie => (
            <Link to={`/movieDetails/${movie.id}`} key={movie.id}>
            <div className="ml-5 mt-5 transform transition-transform hover:scale-105">
            <img src={movie.poster_path} alt={movie.id} className="sm:h-[190px] sm:w-[254px] rounded-md" />
            </div>
            </Link>
            ))}
          </Slider>

        )}

        {/* Originals */}
        <p className="text-white ml-5 text-[20px] font-[500] mt-5">Originals</p>
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="w-10 h-10 border-4 border-t-transparent border-red-500 rounded-full animate-spin"></div>
          </div>
        ) : originalError ? (
          <div className="text-center text-white">
            <p>Something went wrong. Please try again</p>
          </div>
        ) : (
          <Slider {...sliderSettings}>
            {orginalList.map(movie => (
            <Link to={`/movieDetails/${movie.id}`} key={movie.id}>
            <div className="ml-5 mt-5 transform transition-transform hover:scale-105">
            <img src={movie.poster_path} alt={movie.id} className="sm:h-[190px] sm:w-[254px] rounded-md" />
            </div>
            </Link>
            ))}
            </Slider>

        )}

       
        <footer className="gap-5 flex flex-col items-center justify-center mt-7">
          <div className="flex gap-5">
            <p className="text-white"><FaGoogle /></p>
            <p className="text-white"><FaTwitter /></p>
            <p className="text-white"><FaInstagram /></p>
            <p className="text-white"><FaYoutube /></p>
          </div>
          <p onClick={goContactUs} className="cursor-pointer text-white">Contact Us</p>
        </footer>
      </div>
    </div>
  );
}

export default Home;
