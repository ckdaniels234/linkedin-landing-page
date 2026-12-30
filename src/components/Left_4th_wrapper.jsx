import "./css/left4thWrapper.css";
import { MdBookmark } from "react-icons/md";
// import { HiOutlineUserGroup } from "react-icons/hi";

const Left_4th_wrapper = () => {
  return (
    <div>
      <section className="all_holder">
        <aside className="logo_text_holder">
          <MdBookmark className="bookmark_icon" />
          <h3 className="saved_text">Saved items</h3>
        </aside>
      </section>
    </div>
  );
};

export default Left_4th_wrapper;
