import "./css/middlesection.css";
import LinkedinPhoto from "../assets/linkedin photo.png";
import { MdOutlineOndemandVideo } from "react-icons/md";
import { MdOutlineArticle } from "react-icons/md";
import { BiImage } from "react-icons/bi";
import { GoChevronDown } from "react-icons/go";
import PostsList from "./PostsList";

const MiddleSection = () => {
  return (
    <>
      <section className="middle_parent">
        {/* middle first container  */}
        <div className="middle_1st_wrapper">
          <aside className="tabs_holder">
            <div className="for_you_tab">
              <h3 className="for_you_text">For you</h3>
            </div>
            <div className="network_tab">
              <h3 className="network_tab_text">Network</h3>
            </div>
          </aside>
        </div>
        {/* middle second container */}
        <div className="middle_2nd_wrapper">
          <section className="start_post_holder">
            <aside className="avatar_and_input_holder">
              <figure className="start_post_pic_holder">
                <img
                  src={LinkedinPhoto}
                  alt="profile_pic"
                  className="start_post_pic"
                />
              </figure>
              <div className="start_post_box">
                <p className="start_post_text">Start a post</p>
              </div>
            </aside>
            <aside className="video_photo_article_holder">
              {/* VIDEO OPTION */}
              <div className="media_option">
                <MdOutlineOndemandVideo className="video_icon" />
                <h3 className="media_text">Video</h3>
              </div>
              {/* PHOTO OPTION */}
              <div className="media_option">
                <BiImage className="photo_icon" />
                <h3 className="media_text">Photo</h3>
              </div>
              {/* ARTICLE OPTION */}
              <div className="media_option">
                <MdOutlineArticle className="article_icon" />
                <h3 className="media_text">Write article</h3>
              </div>
            </aside>
          </section>
        </div>
        {/* SORT BY */}
        <div className="sort_holder">
          <aside className="sort_wrapper">
            <p className="sort_by_text">Sort by:</p>
            <h3 className="sort_top_text">Top</h3>
            <GoChevronDown className="sort_chevron" />
          </aside>
        </div>
        {/* ALL POSTS */}
        <PostsList />
      </section>
    </>
  );
};

export default MiddleSection;
