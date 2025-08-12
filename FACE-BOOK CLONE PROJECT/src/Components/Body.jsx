import { teamMember, teamMembers } from "./Team"
import { Posts } from "./Posts"
import Post from "./Post"
import "./Body.css"
                                                                      
const Body = ()=>{
  return(
    <main className="main-body">
        <div className="main-left">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-member">
              <img src={member.image} alt={member.name} />
              <p>{member.name}</p>
            </div>
          ))}
          <div className="br"></div>
          <h1>Your Shortcuts</h1>
          <div className="team-member">
            <img src={"/Image/icon.jpg"} alt={"Toyin Torera"} className="icons"/>
            <p> Torera's World</p>
            
          </div>
        </div>

        <div className="main-center">
          <div className="story-container">
            <div className="status-box">
              <div className="status-div">
                <span className="status-icon">
                  <img src="https://scontent.flos5-1.fna.fbcdn.net/v/t39.30808-1/244437023_6352843718091147_1600035149654141224_n.jpg?stp=cp0_dst-jpg_s40x40_tt6&amp;_nc_cat=105&amp;ccb=1-7&amp;_nc_sid=e99d92&amp;_nc_eui2=AeGTefreAOjYh9OhNBf_AG-7LsEbvog3ZssuwRu-iDdmy5s3TtjMbugZGqI4cuVv1i0zyOagoCZc9t0aYnjZft9G&amp;_nc_ohc=72DgupbObjIQ7kNvwET1j5g&amp;_nc_oc=Adke0po2KcEQT5Yi-jDkA3vzzOBlUXijlk-ohhTn5Y16hs1zO-Iou-3KMKceZ_dK64Q&amp;_nc_zt=24&amp;_nc_ht=scontent.flos5-1.fna&amp;_nc_gid=pmTW6268A4xvNU9VU1Acbw&amp;oh=00_AfWYReZuALfEO4cxS6JtI-gnReVUAnSHADb5dBLly-DhHw&amp;oe=689A88FC" alt="Logo" />
                </span>
                <input type="text" placeholder="What's on your mind, Torera?" />
              </div>
              <div className="status-actions">
                <button className="live">📹 Live video</button>
                <button className="photo">🖼 Photo/video</button>
                <button className="feeling">😊 Feeling/activity</button>
              </div>
            </div>

            <div className="story-list">
              <div className="story create-story">
                <img src="/Image/curve.jpg" alt="John Success" />
                <div className="plus-btn">+</div>
                <p>Create story</p>
              </div>

              <div className="story">
                <img src="/Image/curve.jpg" alt="John Success" />
                <span className="tag">Birthday</span>
                <p>John Success</p>
              </div>

              <div className="story">
                <img src="/Image/curve.jpg" alt="John Success" />
                <p>Naijapals & Gistmania</p>
              </div>

              <div className="story">
                <img src="/Image/curve.jpg" alt="John Success" />
                <div className="circle-icon">
                <img src="/Image/curve.jpg" alt="John Success" />
                </div>
                <p>Adebunmi Salako</p>
              </div>

              <div className="story">
                <img src="/Image/curve.jpg" alt="John Success" />
                <div className="circle-icon">
                <img src="/Image/curve.jpg" alt="John Success" />
                </div>
                <p>WestAfriq</p>
              </div>
              <div className="story">
                <img src="/Image/curve.jpg" alt="John Success" />
                <div className="circle-icon">
                <img src="/Image/curve.jpg" alt="John Success" />
                </div>
                <p>WestAfriq</p>
              </div>
            </div>
          </div>
        </div>

        <div className="main-right">
          <div className="team-members">
            <h1>Contacts</h1>
            <div className="search">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 24 24"
              >
                <path
                  fill="grey"
                  d="m19.6 21l-6.3-6.3q-.75.6-1.725.95T9.5 16q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l6.3 6.3zM9.5 14q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14"
                />
              </svg>
              <p>.....</p>
            </div>
          </div>
          {teamMember.map((member, index) => (
            <div key={index} className="team-member">
              <img src={member.image} alt={member.name} className="on" />
              {/* <span className="online"></span> */}
              <p>{member.name}</p>
            </div>
            
          ))}
          <div>
            {Posts.map((post, index) => (
            <post key={index} post={Posts} />
          ))}
          </div>
        </div>
      </main>

  )
}
export default Body;