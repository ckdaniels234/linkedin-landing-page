import "./css/leftsection.css";
import LinkedinBanner from "../assets/linkedin_banner_daniel_chukwu_v4.png";
import LinkedinPhoto from "../assets/linkedin photo.png";
import { RiShieldCheckLine } from "react-icons/ri";
import Thecurvelogo from "../assets/thecurveafrica_logo.png";
// import Left_4th_wrapper from "./Left_4th_wrapper";
import { MdBookmark } from "react-icons/md";
import { HiOutlineUserGroup } from "react-icons/hi";
import { IoNewspaperOutline } from "react-icons/io5";
import { PiCalendarBlankBold } from "react-icons/pi";
import Zip_icon from "../assets/zip.png";
import Wend_icon from "../assets/wend.png";
import Sudoku_icon from "../assets/sudoku.png";
import Patches_icon from "../assets/patches.png";
import { GoChevronRight } from "react-icons/go";
import { GoChevronDown } from "react-icons/go";
// import { AiOutlinePlus } from "react-icons/ai";
import { HiOutlinePlus } from "react-icons/hi";
// import { HiOutlineArrowRight } from "react-icons/hi2";
import { TbArrowRight } from "react-icons/tb";
import AxcessLogo from "../assets/axcess_care_logo.png";
import NationalHealth from "../assets/nationalhealthfellowsng_logo.png";
import GodsentNdoma from "../assets/godsentndoma.png";
import { RiArrowDownSFill } from "react-icons/ri";
import LinkedinLogo from "../assets/linkedin.svg";

const LeftCard = () => {
  return (
    <div>
      {/* <main className="two_sides_wrapper"> */}
      <section className="left_parent">
        <div className="left_1st_wrapper">
          <aside className="circle_photo_holder">
            <img
              src={LinkedinPhoto}
              alt="linkedin_photo"
              className="profile_picture"
            />
          </aside>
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
              <div className="gold_square_container">
                <figure className="gold_square"></figure>
              </div>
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
      <section className="right_parent">
        {/* right first container */}
        <div className="top_right_1st_wrapper">
          <div className="right_first_wrapper_holder">
            <section className="today_header">
              <p className="today_text">Today’s puzzles</p>
            </section>
            <aside className="zip_wend_patches_sudoku">
              <div className="all_zip_container">
                <section className="icon_text_holder">
                  <figure className="zip_icon_holder">
                    <img
                      src={Zip_icon}
                      alt="zip_icon"
                      className="zip_img"
                    ></img>
                  </figure>
                  <div className="zip_text_holder">
                    <span className="top_zip_text_holder">
                      <h3 className="zip_text">Zip</h3>
                      <p className="hashtag_text">#591</p>
                    </span>
                    <p className="connections_text">11 connections played</p>
                  </div>
                </section>
                <GoChevronRight className="right_chevron" />
              </div>
              <div className="all_zip_container">
                <section className="icon_text_holder">
                  <figure className="zip_icon_holder">
                    <img
                      src={Wend_icon}
                      alt="zip_icon"
                      className="zip_img"
                    ></img>
                  </figure>
                  <div className="zip_text_holder">
                    <span className="top_zip_text_holder">
                      <h3 className="zip_text">Wend</h3>
                      <p className="hashtag_text">#143</p>
                    </span>
                    <p className="connections_text">8 connections played</p>
                  </div>
                </section>
                <GoChevronRight className="right_chevron" />
              </div>
              <div className="all_zip_container">
                <section className="icon_text_holder">
                  <figure className="zip_icon_holder">
                    <img
                      src={Patches_icon}
                      alt="zip_icon"
                      className="zip_img"
                    ></img>
                  </figure>
                  <div className="zip_text_holder">
                    <span className="top_zip_text_holder">
                      <h3 className="zip_text">Patches</h3>
                      <p className="hashtag_text">#226</p>
                    </span>
                    <p className="connections_text">8 connections played</p>
                  </div>
                </section>
                <GoChevronRight className="right_chevron" />
              </div>
              <div className="all_zip_container">
                <section className="icon_text_holder">
                  <figure className="zip_icon_holder">
                    <img
                      src={Sudoku_icon}
                      alt="zip_icon"
                      className="zip_img"
                    ></img>
                  </figure>
                  <div className="zip_text_holder">
                    <span className="top_zip_text_holder">
                      <h3 className="zip_text">Mini Sudoku</h3>
                      <p className="hashtag_text">#444</p>
                    </span>
                    <p className="connections_text">6 connections played</p>
                  </div>
                </section>
                <GoChevronRight className="right_chevron" />
              </div>
            </aside>
            <div className="show_button_holder">
              <aside className="show_wrapper">
                <h3 className="show_text">Show more</h3>
                <GoChevronDown className="down_chevron" />
              </aside>
            </div>
          </div>
        </div>
        {/* right second container */}
        <div className="top_right_2nd_wrapper">
          <div className="right_second_wrapper_holder">
            <section className="add_feed_wrapper">
              <p className="add_feed_text">Add to your feed</p>
            </section>
            {/* AXCESS FOLLOW */}
            <aside className="all_follow_holder">
              <aside className="axcess_national_godsent">
                <div className="all_2ndleft_container">
                  <figure className="axcess_pic_container">
                    <img
                      src={AxcessLogo}
                      alt="axcess_img"
                      className="axcess_img"
                    />
                  </figure>
                  <div className="header_paragraph_follow_btn_holder">
                    <h3 className="axcess_text">Axcess Pharmacy</h3>
                    <p className="small_company_text">
                      Company • Retail Pharmacies
                    </p>
                    <figure className="plus_follow_parent">
                      <section className="plus_follow_wrapper">
                        {/* <AiOutlinePlus className="plus_logo" /> */}
                        <HiOutlinePlus className="plus_logo" />
                        <p className="follow_text">Follow</p>
                      </section>
                    </figure>
                  </div>
                </div>
              </aside>
              {/* NATIONAL FOLLOW */}
              <aside className="axcess_national_godsent">
                <div className="all_2ndleft_container">
                  <figure className="axcess_pic_container">
                    <img
                      src={NationalHealth}
                      alt="axcess_img"
                      className="axcess_img"
                    />
                  </figure>
                  <div className="header_paragraph_follow_btn_holder">
                    <h3 className="axcess_text">National Health Fellows</h3>
                    <p className="small_company_text">
                      Company • Public Policy Offices
                    </p>
                    <figure className="plus_follow_parent">
                      <section className="plus_follow_wrapper">
                        {/* <AiOutlinePlus className="plus_logo" /> */}
                        <HiOutlinePlus className="plus_logo" />
                        <p className="follow_text">Follow</p>
                      </section>
                    </figure>
                  </div>
                </div>
              </aside>
              {/* GODSENT FOLLOW */}
              <aside className="axcess_national_godsent">
                <div className="all_2ndleft_container">
                  <figure className="axcess_pic_container">
                    <img
                      src={GodsentNdoma}
                      alt="axcess_img"
                      className="axcess_img"
                    />
                  </figure>
                  <div className="header_paragraph_follow_btn_holder">
                    <h3 className="axcess_text">Godsent Ndoma</h3>
                    <p className="small_company_text">
                      Founder @ Zion Tech Hub | Healthcare Data Scientist |
                      Building and Deploying Digital Health Solutions to Improve
                      Healthcare Delivery in Africa
                    </p>
                    <figure className="plus_follow_parent">
                      <section className="plus_follow_wrapper">
                        {/* <AiOutlinePlus className="plus_logo" /> */}
                        <HiOutlinePlus className="plus_logo" />
                        <p className="follow_text">Follow</p>
                      </section>
                    </figure>
                  </div>
                </div>
              </aside>
            </aside>

            <div className="view_button_holder">
              <aside className="view_wrapper">
                <h3 className="view_text">View all recommendations</h3>
                {/* <HiOutlineArrowRight className="right_arrow" /> */}
                <TbArrowRight className="right_arrow" />
                {/* <GoChevronDown className="down_chevron" /> */}
              </aside>
            </div>
          </div>
        </div>
        <div className="right_card_texts">
          <div className="footer_1to4_holder">
            {/* FOOTER ROW 1 */}
            <span className="footer_holder">
              <p className="footer_text">About</p>
              <p className="footer_text">Accessibility</p>
              <p className="footer_text">Help Center</p>
            </span>
            {/* FOOTER ROW 2 */}
            <span className="footer_holder">
              <p className="footer_text">Send Feedback</p>
              <p className="footer_text">
                Privacy & Terms
                {/* <figure className="down_chevron_wrapper"> */}
                <RiArrowDownSFill className="down_chevron" />
                {/* </figure> */}
              </p>
              <p className="footer_text">Ad Choices</p>
            </span>
            {/* FOOTER ROW 3 */}
            <span className="footer_holder">
              <p className="footer_text">Advertising</p>
              <p className="footer_text">
                Business Services
                <RiArrowDownSFill className="down_chevron" />
              </p>
            </span>
            {/* FOOTER ROW 4 */}
            <span className="footer_holder">
              <p className="footer_text">Get the Linkedin app</p>
              <p className="footer_text">More</p>
            </span>
          </div>
          {/* LINKEDIN FOOTER */}
          <span className="linkedin_footer_holder">
            <p className="linkedin_footer_text">
              Linked
              <img
                src={LinkedinLogo}
                alt="linkedn_logo"
                className="linkedin_logo"
              />
            </p>
            <p className="footer_text">LinkedIn Corporation © 2026</p>
          </span>
        </div>
      </section>
      {/* </main> */}
    </div>
  );
};

export default LeftCard;
