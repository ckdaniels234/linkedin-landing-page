import "./css/rightcard.css";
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

const RightCard = () => {
  return (
    <>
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
    </>
  );
};

export default RightCard;
