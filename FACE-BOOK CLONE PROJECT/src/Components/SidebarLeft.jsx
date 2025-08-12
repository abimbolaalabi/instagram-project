import React from 'react';
import './SidebarLeft.css';
import SidebarNavItem from './SidebarNavItem';
import { Icon } from '@iconify/react';

const SidebarLeft = () => {
  return (
    <div className="sidebar-left">
      <SidebarNavItem 
        icon={<img src="https://scontent.flos5-1.fna.fbcdn.net/v/t39.30808-1/244437023_6352843718091147_1600035149654141224_n.jpg?stp=cp0_dst-jpg_s40x40_tt6&amp;_nc_cat=105&amp;ccb=1-7&amp;_nc_sid=28885b&amp;_nc_eui2=AeGTefreAOjYh9OhNBf_AG-7LsEbvog3ZssuwRu-iDdmy5s3TtjMbugZGqI4cuVv1i0zyOagoCZc9t0aYnjZft9G&amp;_nc_ohc=72DgupbObjIQ7kNvwET1j5g&amp;_nc_oc=Adke0po2KcEQT5Yi-jDkA3vzzOBlUXijlk-ohhTn5Y16hs1zO-Iou-3KMKceZ_dK64Q&amp;_nc_zt=24&amp;_nc_ht=scontent.flos5-1.fna&amp;_nc_gid=mrJeSH187zZncxb3hi39UA&amp;oh=00_AfUUDETBofRW-ouneIZLlEoKxigClHm_gHYcFQVv2QaWkA&amp;oe=689A88FC"   />} 
        text="Solomon Oluwatoyin" 
      />
      <SidebarNavItem 
        icon={<img draggable="false" height="36" width="36" alt="" referrerpolicy="origin-when-cross-origin" src="https://static.xx.fbcdn.net/rsrc.php/v4/yX/r/w5I9ktz_3Ib.png?_nc_eui2=AeHuhJgwxciLgK775lII4KkieJuJLUjrSS54m4ktSOtJLkKS1biUZ9teXKkaY4mSuqVAYLPWHug2lOZJMH4507Yv"/>} 
        text="Meta AI" 
      />
      <SidebarNavItem 
        icon={<img src="/Image/friends.jpg"/>} 
        text="Friends" 
      />
      <SidebarNavItem 
        icon={<img src="/Image/memories.jpg"/>} 
        text="Memories" 
      />
      <SidebarNavItem 
        icon={<img src="/Image/Save.jpg"/>} 
        text="Saved" 
      /> 
      <SidebarNavItem 
        icon={<img src="/Image/Groups.jpg"/>} 
        text="Groups" 
      />
      <SidebarNavItem 
        icon={<img src="/Image/video.jpg"/>} 
        text="Video" 
      />
      <SidebarNavItem 
        icon={<img src="/Image/marketplace.jpg"/>} 
        text="Marketplace" 
      />
      <div className="sidebar-see-more">
        {<svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true"><g fill-rule="evenodd" transform="translate(-448 -544)"><path fill-rule="nonzero" d="M452.707 549.293a1 1 0 0 0-1.414 1.414l4 4a1 1 0 0 0 1.414 0l4-4a1 1 0 0 0-1.414-1.414L456 552.586l-3.293-3.293z"></path></g></svg>} 
        <span>See more</span>
      </div>
      {/* <hr /> */}
      <h4>Your shortcuts</h4>
      <SidebarNavItem 
        icon={<img src='https://scontent.flos5-1.fna.fbcdn.net/v/t1.30497-1/453178253_471506465671661_2781666950760530985_n.png?stp=cp0_dst-png_s40x40&amp;_nc_cat=1&amp;ccb=1-7&amp;_nc_sid=8f254b&amp;_nc_eui2=AeGGarx0RK7E5-GpceQC2dr_Wt9TLzuBU1Ba31MvO4FTUFksQKxW379QFI-j6XgRAyUD4v3RnpW5Du8MEFJSPMFj&amp;_nc_ohc=6F32YREv43AQ7kNvwEuGLQ5&amp;_nc_oc=AdnzUT0S5-foV0iHJVbNXuvMMz4_n8qi15LDG1YBEM_vL31DuijVCFlx8MTLGxOP8fg&amp;_nc_zt=24&amp;_nc_ht=scontent.flos5-1.fna&amp;oh=00_AfUkK6UmC2uGyE_2Cc96b5rSx_3ayFp0XAUqGIgZq9Tjcw&amp;oe=68BC2EFA'/>} 
        text="Torera's World" 
      />
      <SidebarNavItem 
        icon={<img src='https://scontent.flos5-1.fna.fbcdn.net/v/t1.30497-1/453178253_471506465671661_2781666950760530985_n.png?stp=cp0_dst-png_s40x40&amp;_nc_cat=1&amp;ccb=1-7&amp;_nc_sid=8f254b&amp;_nc_eui2=AeGGarx0RK7E5-GpceQC2dr_Wt9TLzuBU1Ba31MvO4FTUFksQKxW379QFI-j6XgRAyUD4v3RnpW5Du8MEFJSPMFj&amp;_nc_ohc=6F32YREv43AQ7kNvwEuGLQ5&amp;_nc_oc=AdnzUT0S5-foV0iHJVbNXuvMMz4_n8qi15LDG1YBEM_vL31DuijVCFlx8MTLGxOP8fg&amp;_nc_zt=24&amp;_nc_ht=scontent.flos5-1.fna&amp;oh=00_AfUkK6UmC2uGyE_2Cc96b5rSx_3ayFp0XAUqGIgZq9Tjcw&amp;oe=68BC2EFA'/>} 
        text="Torera house of beauty" 
      />
    </div>
  );
};

export default SidebarLeft;