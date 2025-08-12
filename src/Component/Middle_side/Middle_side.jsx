
import React from 'react';
import './Middle_side.css';
import Story_scroll from '../Story_scroll/Story_scroll';
import Middle_side_array from './Middle_side_array';

const Middle_side = () => {
  return (
    <div className='middle_side'>
      <Story_scroll />
      
      <div className='post_container'>
        {Middle_side_array.map((story) => (
          <div className='post' key={story.id}>
            
            {/* this is the  Profile Info holding everything */}
            <div className='profile'>
              <div className='profile_container'>
                <div className='profile_ring'>
                  <img
                    src={story.profileImage}
                    alt={story.username}
                    className='profile_image'
                  />
                </div>

                <div className='profile_info'>
                  <span className='profile_text'>{story.username}</span>
                  {story.isVerified && (
                    <img
                      src={story.isVerified}
                      alt="Verified"
                      className='verified'
                    />
                  )}
                  <span className='dot'>•</span>
                  <span className='time'>{story.timestamp}</span>
                </div>
              </div>
            </div>

            {/*this is the container holding everything from the  Post Image,it iss holding the image and that friends icon */}
            <div className='Post_image_container'>
              <article className='post_image_container'>
                <img
                  src={story.postImage}
                  
                  className='post_image'
                />
                <div className='friend_icon'>
                  <img
                    src={story.friend_icon}
                    alt="Tag friends"
                    className='tag'
                  />
                </div>
              </article>
            </div>

            {/*this is the container holding the  reactions & caption Section */}
            <div className='section2'>

              {/* Reaction Icons */}
              <div className='Reaction'>
                <div className='icons'>
                  <img
                    src={story.like}
                    alt="Like"
                    className='reaction_icon'
                  />
                  <img
                    src={story.Comment_icon}
                    alt="Comment"
                    className='reaction_icon'
                  />
                  <img
                    src={story.Share}
                    alt="share"
                    className='reaction_icon'
                  />
                </div>

                <div className='save_icon'>
                  <img
                    src={story.save}
                    alt="Save"
                  />
                </div>
              </div>

              {/* Likes Count */}
              <div className="likes_text">
                {story.likesCount?.toLocaleString()} likes
              </div>

              {/* Caption */}
              <div className="caption">
                <span className="caption_username">{story.username}</span> {story.caption}
              </div>

              {/* Read more */}
              {story.caption.length > 100 && (
                <div className='s'>
                  S... <span className='more'>more</span>
                </div>
              )}

              {/* view comments */}
              <div className="view_comments">
                View all {story.commentsCount?.toLocaleString()} comments
              </div>

              {/* the comment box */}
              <div className="add_comment">
                <input type="text" placeholder="Add a comment..." />
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Middle_side;