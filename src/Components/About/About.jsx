
import SectionHeader from '../SectionHeader/SectionHeader'
import { useEffect } from 'react';

export default function About() {

   useEffect(() => {
      document.title = "About";
    }, []);

  return (
    <section className='bg-main-color text-white'>
      <div className="container">
        <div className="flex flex-col items-center justify-center min-h-screen">
          <SectionHeader title="about component" color="white" />
          <div className={`w-11/12 grid md:grid-cols-2 gap-8`}>
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
