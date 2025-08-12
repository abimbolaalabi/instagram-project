
import './Story_scroll.css';
import Story_scroll_array from './Story_scroll_array';

const Story_scroll = () => {
  return (
    <div className='story_box'>
      <div className='Story_container'>
        {Story_scroll_array.map((story) => (
          <div className='all_image_wrapper' key={story.id}>
            <div className='image_container'>
              <img src={story.img} alt={story.username} className='img' />
            </div>
            <div className='Profile_name'>{story.username}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Story_scroll;
