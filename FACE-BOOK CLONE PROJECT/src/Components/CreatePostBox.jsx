import React from 'react';
import './CreatePostBox.css';
import { Icon } from '@iconify/react';

const CreatePostBox = () => {
  return (
    <div className="create-post-box">
      <div className="create-post-top">
        <img src="https://scontent.flos5-1.fna.fbcdn.net/v/t39.30808-1/244437023_6352843718091147_1600035149654141224_n.jpg?stp=cp0_dst-jpg_s40x40_tt6&amp;_nc_cat=105&amp;ccb=1-7&amp;_nc_sid=28885b&amp;_nc_eui2=AeGTefreAOjYh9OhNBf_AG-7LsEbvog3ZssuwRu-iDdmy5s3TtjMbugZGqI4cuVv1i0zyOagoCZc9t0aYnjZft9G&amp;_nc_ohc=72DgupbObjIQ7kNvwET1j5g&amp;_nc_oc=Adke0po2KcEQT5Yi-jDkA3vzzOBlUXijlk-ohhTn5Y16hs1zO-Iou-3KMKceZ_dK64Q&amp;_nc_zt=24&amp;_nc_ht=scontent.flos5-1.fna&amp;_nc_gid=mrJeSH187zZncxb3hi39UA&amp;oh=00_AfUUDETBofRW-ouneIZLlEoKxigClHm_gHYcFQVv2QaWkA&amp;oe=689A88FC"  alt="Profile" className="create-post-profile-pic" />
        <input type="text" placeholder="What's on your mind, Solomon?" />
      </div>
      <hr />
      <div className="create-post-bottom">
        <div className="post-option">
          <Icon icon="mdi:video-plus" className="option-icon red" />
          <span>Live video</span>
        </div>
        <div className="post-option">
          <Icon icon="mdi:image-plus" className="option-icon green" />
          <span>Photo/video</span>
        </div>
        <div className="post-option">
          <Icon icon="mdi:emoticon-outline" className="option-icon yellow" />
          <span>Feeling/activity</span>
        </div>
      </div>
    </div>
  );
};

export default CreatePostBox;