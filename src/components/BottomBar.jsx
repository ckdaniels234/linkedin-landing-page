import "./css/bottom_bar.css";
// import { GoChevronUp } from "react-icons/go";
import LinkedinPhoto from "../assets/linkedin photo.png";
import { IoEllipsisHorizontal } from "react-icons/io5";
import { LiaEditSolid } from "react-icons/lia";
// import { FaChevronUp } from "react-icons/fa";
// import { FaChevronUp } from "react-icons/fa6";
import { FiChevronUp } from "react-icons/fi";

const BottomBar = () => {
  return (
    <div>
      <section className="bottom_bar_parent">
        <aside className="all_bottom_bar_container">
          <div className="profilePic_message_text_holder">
            <figure className="profile_pic_holder">
              <img
                src={LinkedinPhoto}
                alt="linkedin_profile_pic"
                className="linkedin_profile_pic"
              />
            </figure>
            <div className="outer_white_circle">
              <div className="green_circle"></div>
            </div>
            <h4 className="messaging_text">Messaging</h4>
          </div>
          <div className="icons_holder">
            <IoEllipsisHorizontal className="ellipsis_icon" />
            <LiaEditSolid className="edit_icon" />
            <FiChevronUp className="up_chevron" />
            {/* <GoChevronUp className="up_chevron" /> */}
          </div>
        </aside>
      </section>
    </div>
  );
};

export default BottomBar;
