

export default function Footer() {
  return (
    <footer className='text-white text-center'>
      <div className='bg-second-color py-12'>
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 g-3">
            <div className="col-span-1">
              <div className="p-8 space-y-2">
                <h2>LOCATION</h2>
                <p>2215 John Daniel Drive</p>
                <p>Clark, MO 65243</p>
              </div>
            </div>
            <div className="col-span-1">
              <div className="p-8 space-y-2">
                <h2>AROUND THE WEB</h2>
                <div className='flex justify-center'>
                  <div className="icon-container flex justify-center items-center me-3">
                    <i className="fa-brands fa-facebook fs-5"></i>
                  </div>
                  <div className="icon-container flex justify-center items-center me-3">
                    <i className="fa-brands fa-twitter fs-5"></i>
                  </div>
                  <div className="icon-container flex justify-center items-center me-3">
                    <i className="fa-brands fa-linkedin fs-5"></i>
                  </div>
                  <div className="icon-container flex justify-center items-center me-3">
                    <i className="fa-solid fa-globe fs-5"></i>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-1">
              <div className="p-8 space-y-2">
                <h2>ABOUT FREELANCER</h2>
                <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-7 bg-[#1a252f]">
        Copyright © Your Website 2021
      </div>
    </footer>
  )
}
