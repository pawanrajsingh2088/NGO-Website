import { useState } from "react";
import "./Head.css";
import head from "../../assets/head.webp"
import head2 from "../../assets/head2.webp"
import mission from "../../assets/mission.webp"
import climate1 from "../../assets/climate_1.webp"
import climte2 from "../../assets/climate_2.webp"
import wash1 from "../../assets/wash_1.webp"
import wash2 from "../../assets/wash_2.webp"
import repurposed1 from "../../assets/repurposed_1.webp"
import repurposed2 from "../../assets/repurposed_2.webp"
import Navbar from "../Navbar/Navbar";

export default function Head() {
    const [time, settime] = useState(true);
    function changeTime() {
        if(time === true){
            settime(false);
        }
        else{
            settime(true);
        }
    }
    setTimeout(() => {
        changeTime();
    }, 4000);
  return (
    <>
    
    {
        time?

        <div className="head">
            <div className="head1">
                <p>For People<br/>Dignity and<br/>Resilience</p>
                Annual Report 2024<br/>
                <button>Discover More</button>
            </div>
            <div className="head2">
                <img src={head} alt="" />
            </div>
        </div>

        :

        <div className="head">
            <div className="head1">
                <p>Societal Alliance<br/>for Resilience<br/>and Response<br/>to Disasters</p>
                sarrd banner a globally adaptable, people-led alliance<br/>
                <button>Discover More</button>
            </div>
            <div className="head2">
                <img src={head2} alt="" />
            </div>
        </div>
}

    <div className="mission">
        <div className="miss">
            <h1>Our Mission</h1>
            <p>We ignite the self-worth and dignity of common people across the villages and cities of India and mobilize them as equal stakeholders — inspiring them to leverage the value and potential of all they have — to solve their challenges.</p>
        </div>
        <img src={mission} alt="" />
    </div>

    <h1 className="headline">Problems We Solve</h1>
    <div className="problems">
        <div className="climate">
            <div className="topic">Climate<br/>Emergencies &<br/>Environmental<br/>Action</div>
            <div className="climate1">
                <img src={climate1} alt="" />
                <p>Disaster Response and Mitigation</p>
            </div>
            <div className="climate2">
                <img src={climte2} alt="" />
                <p>Enviroment</p>
            </div>
        </div>   

        <div className="climate">
            <div className="topic">WASH - Water,<br/>Sanitation, Health &<br/>Hygiene</div>
            <div className="climate1">
                <img src={wash1} alt="" />
                <p>Water</p>
            </div>
            <div className="climate2">
                <img src={wash2} alt="" />
                <p>Sanitation</p>
            </div>
        </div>    

        <div className="climate">
            <div className="topic">Repurposed<br/>Material based<br/>Livelihood</div>
            <div className="climate1">
                <img src={repurposed1} alt="" />
                <p>Livelihood</p>
            </div>
            <div className="climate2">
                <img src={repurposed2} alt="" />
                <p>Cloth for Work</p>
            </div>
        </div>    
    </div>

        <div className="contact-section">
      <h2>Contact Us</h2>
      <p>We'd love to hear from you. Please fill out the form below.</p>

      <form className="contact-form">
        <label>
          Name:
          <input type="text" name="name" placeholder="Your full name" required />
        </label>

        <label>
          Email:
          <input type="email" name="email" placeholder="your@example.com" required />
        </label>

        <label>
          Subject:
          <input type="text" name="subject" placeholder="Subject of your message" required />
        </label>

        <label>
          Message:
          <textarea name="message" rows="5" placeholder="Your message here..." required></textarea>
        </label>

        <button type="submit">Send Message</button>
      </form>
    </div>
    </>
  )
}
