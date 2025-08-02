import React, { useState , useEffect} from 'react'
import SectionHeader from '../SectionHeader/SectionHeader'

export default function Contact() {

  useEffect(() => {
    document.title = "Contact";
  }, []);

  const [userName, setUserName] = useState('');
  const [userAge, setUserAge] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');

  return (
    <section>
      <div className="container">
        <SectionHeader title="contact section" color={`var(--color-second-color)`}/>
        <div className='w-3/4 mx-auto mt-8'>

          <div className="relative mb-20">
            <label htmlFor="userName" className={`floatingLabel ${userName ? `-top-8 opacity-100` : `top-8 opacity-0`}`}>userName:</label>
            <input type="text" id='userName' placeholder="userName" value={userName}
              onChange={(e) => setUserName(e.target.value)} />
          </div>

          <div className="relative mb-20">
            <label htmlFor="userAge" className={`floatingLabel ${userAge ? `-top-8 opacity-100 ` : `top-8 opacity-0`}` }>userAge:</label>
            <input type="number" id='userAge' placeholder="userAge" value={userAge}
              onChange={(e) => setUserAge(e.target.value)} />
          </div>

          <div className="relative mb-20">
            <label htmlFor="userEmail" className={`floatingLabel ${userEmail ? `-top-8 opacity-100` : `top-8 opacity-0`}`}>userEmail:</label>
            <input type="email" id='userEmail' placeholder="userEmail" value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)} />
          </div>

          <div className="relative mb-10">
            <label htmlFor="userPassword" className={`floatingLabel ${userPassword ? `-top-8 opacity-100` : `top-8 opacity-0`}`}>userPassword:</label>
            <input type="password" id='userPassword' placeholder="userPassword" value={userPassword}
              onChange={(e) => setUserPassword(e.target.value)} />
          </div>
          
          <button className='bg-main-color text-white rounded-md px-6 py-3 mb-10 cursor-pointer'>Send Message</button>
        </div>
      </div>
    </section>
  )
}
