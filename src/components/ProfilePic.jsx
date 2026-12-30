import "./css/profilePic.css";
import LinkedinPic from "../assets/linkedin photo.png";

const ProfilePic = (props) => {
  return (
    <figure
      className={props.picProfileContainer}
      style={
        props.leftProfilepic
          ? props.leftProfilePicWrapper
          : props.headerimgWrapperStyle
      }
    >
      <img
        src={LinkedinPic}
        alt="profile_pic"
        className={props.imageClass}
        style={
          props.leftProfilepic
            ? props.leftmainProfileImgstyle
            : props.headerimgStyle
        }
      />
    </figure>
  );
};

export default ProfilePic;
