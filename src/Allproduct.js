import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { baseUrl } from './BaseUrl/BaseUrl';
import { toast } from 'react-toastify';

export default function Allproduct() {
  let userData = localStorage.getItem("userData");

  let config = {
    headers: {
      'Authorization': 'Bearer ' + localStorage.getItem("token")
    }
  };

  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [letter, setLetter] = useState('');

  // Function to fetch products
  const getProduct = async () => {
    try {
      let response;
      if (userData) {
        response = await axios.get(`${baseUrl}product/get-product`, {
          params: { letter: letter || "" }, // Ensuring empty string is passed instead of null
          headers: config.headers
        });
      } else {
        response = await axios.get(`${baseUrl}product/getUserProduct`);
      }

      console.log('API Response:', response);
      setData(response?.data?.product || []);
    } catch (error) {
      console.error('API Error:', error);
    }
  };

  // Debounce effect to avoid excessive API calls
  useEffect(() => {
    const delaySearch = setTimeout(() => {
      getProduct();
    }, 0); // Wait 500ms before calling API

    return () => clearTimeout(delaySearch); // Cleanup on every re-render
  }, [letter]);

  return (
    <>
      <div style={{ position: 'relative' }}>
        <div className="page-title-area bg4 jarallax" data-jarallax='{"speed": 0.2}'>
          <div className="container">
            <div className="page-title-content">
              <h1>All Product</h1>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li>All Product</li>
              </ul>
            </div>
          </div>
        </div>

        <section className="courses-area">
          <div className="container">
            <div className="section-title with-wrap-style">
              <br /><br />
              <span>Our Product</span>
            </div>

            {/* Search Box */}
            <div className='mb-3 d-flex justify-content-end'>
              <input 
                type="text" 
                className="form-control w-25" 
                placeholder="Search Product" 
                value={letter} 
                onChange={(e) => setLetter(e.target.value)} 
                aria-label="Search Product"
              />
            </div>

            <div className="row justify-content-center">
              {data.length > 0 ? (
                data.map((val) => (
                  <div className="col-lg-3 col-md-4 col-sm-6 col-12" key={val._id}>
                    <div className="single-courses">
                      <div className="courses-image">
                        <img src={val?.frontPhoto} alt="" />
                      </div>
                      <div className="courses-content">
                        <div className="row justify-content-between align-items-center">
                          <div className="col-md-6">
                            <h6>{val?.breedType} {val?.animalType}</h6>
                          </div>
                          <div className="ps-2 col-md-4">
                            <h6>{val?.price}&#x20b9;</h6>
                          </div>
                        </div>

                        <div className="row justify-content-between align-items-center">
                          <div className="col-md-12">
                            <h6>{val?.city}, {val?.state}</h6>
                          </div>
                          <div className="col-md-12">
                            <h6>Color: {val?.color}</h6>
                          </div>
                        </div>

                        <div className="row justify-content-between align-items-center">
                          <div className="col-md-6">
                            <h6>Age: {val?.age}</h6>
                          </div>
                          <div className="ps-2 col-md-6">
                            <h6>{val?.categoryId?._id !== "64108765023f69996a4a4086" && "Milk/Day:"} {val?.milk} {val?.categoryId?._id !== "64108765023f69996a4a4086" && "L"}</h6>
                          </div>
                        </div>

                        <button 
                          className='btn btn-view' 
                          onClick={() => userData ? navigate(`/singleproduct/${val?._id}`) : toast.error("Please login first!")}
                        >
                          View Product
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <h5 className="text-center">No products found</h5>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
