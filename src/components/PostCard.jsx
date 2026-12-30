import "./css/postcard.css";
import { IoEllipsisHorizontal } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import { IoPersonAddOutline } from "react-icons/io5";
import { IoPaperPlaneOutline } from "react-icons/io5";
import { HiOutlinePlus } from "react-icons/hi";
import { AiOutlineLike } from "react-icons/ai";
import { FaRegComment } from "react-icons/fa";
import { BiRepost } from "react-icons/bi";

const PostCard = (props) => {
  return (
    <div className="post_card_parent">
      <section className="post_card_holder">
        {/* POST HEADER */}
        <aside className="post_header_holder">
          <div className="poster_pic_and_info_holder">
            <figure className="poster_pic_holder">
              <img
                src={props.avatar}
                alt="poster_pic"
                className="poster_pic"
              />
            </figure>
            <div className="poster_info_holder">
              <span className="name_and_connection_holder">
                <h3 className="poster_name">{props.name}</h3>
                <p className="connection_text">{props.connection}</p>
              </span>
              <p className="poster_role_text">{props.role}</p>
              <p className="post_time_text">{props.time}</p>
            </div>
          </div>
          <div className="follow_ellipsis_close_holder">
            {props.showButton ? (
              <div className="follow_connect_holder">
                {props.isFollow ? (
                  <HiOutlinePlus className="follow_connect_icon" />
                ) : (
                  <IoPersonAddOutline className="follow_connect_icon" />
                )}
                <p className="follow_connect_text">{props.buttonText}</p>
              </div>
            ) : null}
            <IoEllipsisHorizontal className="post_ellipsis_icon" />
            <IoClose className="post_close_icon" />
          </div>
        </aside>
        {/* POST TEXT */}
        <div className="post_text_holder">
          <p className="post_text">
            {props.text} <span className="more_text">...more</span>
          </p>
        </div>
        {/* POST IMAGE */}
        {props.image ? (
          <figure className="post_image_holder">
            <img
              src={props.image}
              alt="post_img"
              className="post_image"
            />
          </figure>
        ) : null}
        {/* POST REACTIONS */}
        <aside className="reaction_row_holder">
          <div className="reaction_icons_holder">
            <section className="reaction_item">
              <AiOutlineLike className="reaction_icon" />
              <p className="reaction_count">{props.likes}</p>
            </section>
            <section className="reaction_item">
              <FaRegComment className="reaction_icon" />
              <p className="reaction_count">{props.comments}</p>
            </section>
            <section className="reaction_item">
              <BiRepost className="repost_icon" />
              <p className="reaction_count">{props.reposts}</p>
            </section>
            <section className="reaction_item">
              <IoPaperPlaneOutline className="reaction_icon" />
            </section>
          </div>
          <div className="reaction_circle"></div>
        </aside>
      </section>
    </div>
  );
};

export default PostCard;
