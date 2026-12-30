// import "./css/left_card.css";
import "./css/leftsection.css";
import LinkedinBanner from "../assets/linkedin_banner_daniel_chukwu_v4.png";
// import LinkedinPhoto from "../assets/linkedin photo.png";
import { RiShieldCheckLine } from "react-icons/ri";
import Thecurvelogo from "../assets/thecurveafrica_logo.png";
// import Left_4th_wrapper from "./Left_4th_wrapper";
import { MdBookmark } from "react-icons/md";
import { HiOutlineUserGroup } from "react-icons/hi";
import { IoNewspaperOutline } from "react-icons/io5";
import { PiCalendarBlankBold } from "react-icons/pi";
import GoldContainer from "./GoldContainer";
import ProfilePic from "./ProfilePic";
// import LinkedinPic from "../assets/linkedin photo.png";

const LeftSection = () => {
  return (
    <>
      {/* <main className="two_sides_wrapper"> */}
      <section className="left_parent">
        <div className="left_1st_wrapper">
          <ProfilePic
            leftProfilePicWrapper={{
              backgroundColor: "#fff",
              /* backgroundColor: "magenta" */
              width: "76px",
              height: "76px",
              borderRadius: "50%",

              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "absolute",
              top: "32px",
              left: "16px",
            }}
            leftmainProfileImgstyle={{
              width: "75px",
              height: "75px",
              borderRadius: "50%",
              border: "1px solid white",
            }}
            leftProfilepic={true}
          />
          {/* <aside className="circle_photo_holder">
            <img
              src={LinkedinPhoto}
              alt="linkedin_photo"
              className="profile_picture"
            />
          </aside> */}
          <div className="top_left_card_child">
            <div className="top_left_card_grandchild">
              <img
                src={LinkedinBanner}
                alt="linkedin_banner"
                className="banner_photo"
              />
            </div>
          </div>
          <div className="bottom_left_card_child">
            <section className="all_text_holder">
              <aside className="profile_info_text">
                Daniel Chukwu <RiShieldCheckLine className="shield_logo" />
              </aside>
              <span className="role_text">
                Pharmacist → Aspiring Frontend Developer | HTML, CSS, JS,
                Node.js, React | Building Practical Healthcare Tech Solution
              </span>
              <p className="location_text">Lagos Mainland, Lagos State</p>
            </section>
            <aside className="thecurve_parent">
              <div className="curve_logo_and_text_holder">
                <img
                  src={Thecurvelogo}
                  alt="thecurve_logo"
                  className="thecurve_logo"
                />
                <p className="thecurve">The Curve Africa</p>
              </div>
            </aside>
          </div>
        </div>
        <div className="left_2nd_wrapper">
          <aside className="grow_and_claim_holder">
            <span className="grow_text_holder">
              <p className="grow_text">Grow your network with Premium</p>
            </span>
            <section className="gold_claim_holder">
              <GoldContainer />
              {/* <div className="gold_square_container">
                <figure className="gold_square"></figure>
              </div> */}
              <p className="claim_text">Claim 1 month of Premium for ₦0</p>
            </section>
          </aside>
        </div>
        <div className="left_3rd_wrapper">
          <section className="top_bottom_holder">
            <article className="top_profile">
              <section className="profile_viewer_and_num_holder">
                <h3 className="profile_and_post_text">Profile viewers</h3>
                <p className="number">197</p>
              </section>
            </article>
            <article className="bottom_post">
              <section className="post_impressions_and_num_holder">
                <h3 className="profile_and_post_text">Post impressions</h3>
                <p className="number">286</p>
              </section>
            </article>
          </section>
        </div>
        <div className="left_4th_wrapper">
          {/* <Left_4th_wrapper /> */}
          <section className="all_holder">
            <aside className="bookmark_logo_text_holder">
              <MdBookmark className="bookmark_icon" />
              <h3 className="saved_text">Saved items</h3>
            </aside>
            <aside className="logo_text_holder">
              <HiOutlineUserGroup className="group_icon" />
              <h3 className="saved_text">Groups</h3>
            </aside>
            <aside className="logo_text_holder">
              <IoNewspaperOutline className="paper_icon" />
              <h3 className="saved_text">Newsletters</h3>
            </aside>
            <aside className="logo_text_holder">
              <PiCalendarBlankBold className="events_icon" />
              <h3 className="saved_text">Events</h3>
            </aside>
          </section>
        </div>
      </section>
      {/* </main> */}
    </>
  );
};

export default LeftSection;
