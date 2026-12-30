import React from 'react';

function Hero() {
    return (
        <section className='container-fluid' id="supportHero">
            <div className=' p-5 ' id="supportWrapper">
                <h3> Support Portal </h3>
                <a href=''> Track Ticket</a>
            </div>

            <div className='row p-5 m3-5 '>
            <div className='col-6 p-3'>
                <h1 className='fs-3'>Search for an answer or browse help to,pic to create a Ticket</h1>
                <input placeholder="Eg how do i activate F&O" /> <br />
                <a href=''>Trading Account Opening</a>
                <a href=''>Track segment activation</a>
                <a href=''>Intraday margins</a>
                <a href=''>Kite user manual</a>
            </div>
            <div className='col-6 p-3'>
              <h1 className='fs-3'>Featured</h1>
              <ol>
                <li> <a href=''>Current Takeover and Delisting - january 2024</a>  </li>
                <li>  <a href=''>Latest Intraday leverage MIS & CO</a> </li>
              </ol>
            </div>
            </div>
        </section>
     );
}

export default Hero;
