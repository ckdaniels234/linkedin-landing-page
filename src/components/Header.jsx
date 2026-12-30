import "./css/header.css";
// import { FaSearch } from "react-icons/fa";
import LinkedinLogo from "../assets/linkedin.svg";
import { BiSearch } from "react-icons/bi";
import { HiMiniHome } from "react-icons/hi2";
import { GoPeople } from "react-icons/go";
import { TfiBag } from "react-icons/tfi";
import { BiMessageRoundedDots } from "react-icons/bi";
import { GoBell } from "react-icons/go";
import { RiArrowDownSFill } from "react-icons/ri";
import LinkedinPic from "../assets/linkedin photo.png";
import { BsFillGrid3X3GapFill } from "react-icons/bs";
import GoldContainer from "./GoldContainer";
// import ProfilePic from "./ProfilePic";

const Header = (props) => {
  return (
    <div>
      <header className="header_holder">
        <section className="middle_header_holder">
          <div className="linkedin_logo_to_profilePic_wrapper">
            <section className="logo_search_holder">
              <figure className="linkedin_header_icon_holder">
                <img
                  src={LinkedinLogo}
                  alt="linkedin_pic"
                  className="linkedin_pic"
                />
              </figure>

              <section className="search_box_parent">
                <BiSearch className="search_icon" />
                <input
                  className="search_box"
                  type="text"
                  placeholder="Search"
                />
              </section>
            </section>
            <div className="writeup_holder">
              <ul>
                {/* HOME NAV */}
                <div className="outer_red_circle">
                  <div className="inner_white_circle"></div>
                </div>

                <li
                  className="header_nav_texts_home"
                  style={props.home ? props.homeStyle : props.defaultStyle}
                >
                  <HiMiniHome className="home_icon" />
                  Home
                </li>

                <div className="outer_red_2_circle">2</div>
                <li className="header_nav_texts">
                  <GoPeople className="network_icon" />
                  Network
                </li>
                <li className="header_nav_texts">
                  <TfiBag className="jobs_icon" />
                  Jobs
                </li>
                <li className="header_nav_texts">
                  <BiMessageRoundedDots className="messaging_icon" />
                  Messaging
                </li>
                <div className="outer_red_20_circle">20</div>
                <li className="header_nav_texts">
                  <GoBell className="notification_icon" />
                  Notifications
                </li>
                <li>
                  <figure className="prifile_pic_header_container">
                    <img
                      src={LinkedinPic}
                      alt="profile_pic"
                      className="profile_pic_nav"
                    />
                  </figure>
                  <span className="me_text_down_chevron">
                    <p className="header_nav_texts"> Me </p>
                    <RiArrowDownSFill className="nav_down_chevron" />
                  </span>
                </li>
              </ul>
            </div>
          </div>
          {/* FAR RIGHT HEADER */}
          <div className="extreme_rigt_header">
            <section className="grid_nav_container">
              <BsFillGrid3X3GapFill className="grid_3x3" />
              <span className="for_businness_text_down_chevron">
                <p className="header_nav_texts"> For Business </p>
                <RiArrowDownSFill className="header_nav_business_down_chevron" />
              </span>
            </section>
            <section className="grid_nav_container">
              <GoldContainer style={{ width: "18px", height: "18px" }} />

              <span className="for_businness_text_down_chevron">
                <p className="header_nav_texts">Try Premium for ₦0</p>
                <RiArrowDownSFill className="header_nav_premium_down_chevron" />
              </span>
            </section>
          </div>
        </section>
      </header>
    </div>
  );
};

export default Header;
