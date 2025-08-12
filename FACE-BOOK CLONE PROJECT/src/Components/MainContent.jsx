import React from 'react';
import './MainContent.css';
import CreatePostBox from './CreatePostBox';
import StoryCard from './StoryCard'; // The separate story component
import Post from './Post'; // The separate post component

const MainContent = () => {
  const stories = [
    { title: "Mark Angel", image: "/images/mark.jpg", profileImage: "/images/mark-profile.jpg" },
    { title: "Dream", image: "/images/dream.jpg", profileImage: "/images/dream-profile.jpg" },
    { title: "LegitDaily", image: "/images/legitdaily.jpg", profileImage: "/images/legitdaily-profile.jpg" },
    { title: "Rachel Amos", image: "/images/rachel.jpg", profileImage: "/images/rachel-profile.jpg" },
    { title: "Legit", image: "/images/legit.jpg", profileImage: "/images/legit-profile.jpg" },
  ];

  const posts = [
    {
      author: { name: "Ayoola Agbati", profileImage: "/images/ayoola.jpg" },
      timestamp: "July 26 at 10:53 AM",
      text: "As a woman if you have lobby or ask for the support of your partner during courtship, it's enough red flag for you to reconsider your decision to walk the aisle with th... See more",
      imageUrl: "/images/post-image.jpg",
      likes: 15,
      comments: 2
    }
  ];

  return (
    <div className="main-content">
      <div className="stories-container">
        {stories.map((story, index) => (
          <StoryCard
            key={index}
            title={story.title}
            image={story.image}
            profileImage={story.profileImage}
          />
        ))}
      </div>
      <CreatePostBox />
      {posts.map((post, index) => (
        <Post key={index} post={post} />
      ))}
    </div>
  );
};

export default MainContent;