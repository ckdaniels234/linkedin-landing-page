import PostCard from "./PostCard";
import LinkedinBanner from "../assets/linkedin_banner_daniel_chukwu_v4.png";
import AxcessLogo from "../assets/axcess_care_logo.png";
import NationalHealth from "../assets/nationalhealthfellowsng_logo.png";
import GodsentNdoma from "../assets/godsentndoma.png";
import Thecurvelogo from "../assets/thecurveafrica_logo.png";

const PostsList = () => {
  return (
    <div className="posts_holder">
      {/* POST 1 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Chinedu Okafor"
        connection="• Following"
        role="Backend developer | Node.js | MongoDB"
        time="8h"
        showButton={false}
        text="🚀 Hello MongoDB! I recently dove into the world of NoSQL databases and I have to say, I am officially hooked!"
        image={LinkedinBanner}
        likes="2"
        comments=""
        reposts=""
      />
      {/* POST 2 */}
      <PostCard
        avatar={NationalHealth}
        name="Amaka Eze"
        connection="• 2nd"
        role="Frontend developer | React | CSS"
        time="1d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="Today I finally understood props in React. I built a small card component and reused it five times. It feels like magic 😄"
        image={""}
        likes="12"
        comments="3"
        reposts=""
      />
      {/* POST 3 */}
      <PostCard
        avatar={AxcessLogo}
        name="Folake Adeyemi"
        connection="• Following"
        role="Superintendent Pharmacist at Eko Care Pharmacy"
        time="2h"
        showButton={false}
        text="Reminder to every patient: always finish your full antibiotic course, even when you start feeling better. Please do not stop halfway."
        image={""}
        likes="48"
        comments="6"
        reposts="4"
      />
      {/* POST 4 */}
      <PostCard
        avatar={Thecurvelogo}
        name="Emeka Nwosu"
        connection="• 3rd+"
        role="Product Manager at Kobo Pay"
        time="5h"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Shipping fast is good. Shipping the right thing is better. We spent two weeks talking to market women in Balogun before writing one line of code."
        image={LinkedinBanner}
        likes="130"
        comments="22"
        reposts="9"
      />
      {/* POST 5 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Hauwa Bello"
        connection="• 2nd"
        role="Public Health Officer | Kano"
        time="1d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="Immunisation week starts Monday in our LGA. If you have a child under five, please visit your nearest primary health centre."
        image={""}
        likes="76"
        comments="5"
        reposts="14"
      />
      {/* POST 6 */}
      <PostCard
        avatar={NationalHealth}
        name="Tunde Bakare"
        connection="• Following"
        role="Senior Software Engineer at Lagos Tech Labs"
        time="3h"
        showButton={false}
        text="My code worked perfectly on my local machine. Then I deployed it. And things got weird. Fast. 😅"
        image={""}
        likes="19"
        comments="2"
        reposts=""
      />
      {/* POST 7 */}
      <PostCard
        avatar={AxcessLogo}
        name="Ngozi Okonkwo"
        connection="• 1st"
        role="HR Business Partner at Alaba Foods Ltd"
        time="6h"
        showButton={false}
        text="We are hiring a Quality Assurance Officer in Lagos. Must have B.Pharm or B.Sc in Microbiology and at least 2 years experience. Send your CV by Friday."
        image={""}
        likes="210"
        comments="40"
        reposts="31"
      />
      {/* POST 8 */}
      <PostCard
        avatar={Thecurvelogo}
        name="Ibrahim Sani"
        connection="• 3rd+"
        role="Data analyst | Abuja"
        time="2d"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Learning SQL for 30 days. Day 12: JOIN finally makes sense. LEFT JOIN is just give me everything from the left table, matched or not."
        image={""}
        likes="34"
        comments="4"
        reposts=""
      />
      {/* POST 9 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Adaeze Obi"
        connection="• 2nd"
        role="Regulatory Affairs Associate"
        time="4d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="Product registration tip: keep your dossier documents labelled in one clear folder before you start the portal upload. It saves hours later."
        image={""}
        likes="58"
        comments="7"
        reposts="5"
      />
      {/* POST 10 */}
      <PostCard
        avatar={NationalHealth}
        name="Seun Ogunleye"
        connection="• Following"
        role="Founder at Ogunleye Farms"
        time="1w"
        showButton={false}
        text="Harvest season in Ogun State. Our maize yield is up this year after we switched to better storage. Small changes, big results 🌽"
        image={LinkedinBanner}
        likes="164"
        comments="18"
        reposts="7"
      />
      {/* POST 11 */}
      <PostCard
        avatar={AxcessLogo}
        name="Blessing Udoh"
        connection="• 2nd"
        role="UI/UX designer | Uyo"
        time="3d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="Designers, please stop making buttons that are 20px wide. Someone with a cracked phone screen and big thumbs is going to use your app."
        image={""}
        likes="245"
        comments="33"
        reposts="28"
      />
      {/* POST 12 */}
      <PostCard
        avatar={Thecurvelogo}
        name="Yusuf Abdullahi"
        connection="• 3rd+"
        role="Logistics Manager at Northline Freight"
        time="9h"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Cold chain is not just a fridge. It is training, monitoring, backup power and honest record keeping. One weak link and the whole batch is gone."
        image={""}
        likes="92"
        comments="11"
        reposts="16"
      />
      {/* POST 13 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Chiamaka Eze"
        connection="• Following"
        role="Medical Laboratory Scientist"
        time="12h"
        showButton={false}
        text="Samples do not lie, but poor handling will make them lie for you. Label properly, store properly, transport properly."
        image={""}
        likes="41"
        comments="3"
        reposts=""
      />
      {/* POST 14 */}
      <PostCard
        avatar={NationalHealth}
        name="Kelechi Anyanwu"
        connection="• 2nd"
        role="Software Engineer | Node.js | Express"
        time="2d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="Day 21 of building my API. Today I added login with JWT. My Postman collection now has more requests than my phone has contacts 😂"
        image={LinkedinBanner}
        likes="88"
        comments="14"
        reposts="6"
      />
      {/* POST 15 */}
      <PostCard
        avatar={AxcessLogo}
        name="Oluwaseun Adebayo"
        connection="• 1st"
        role="Branch Manager at Sunrise Microfinance"
        time="5d"
        showButton={false}
        text="Customers do not leave because of interest rates alone. They leave because nobody picked the phone. Answer your calls."
        image={""}
        likes="301"
        comments="45"
        reposts="37"
      />
      {/* POST 16 */}
      <PostCard
        avatar={Thecurvelogo}
        name="Zainab Lawal"
        connection="• 3rd+"
        role="Community Pharmacist | Kaduna"
        time="1d"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Please stop buying drugs from roadside hawkers in the traffic. You cannot verify the source and you cannot verify the storage. Visit a licensed pharmacy."
        image={""}
        likes="412"
        comments="52"
        reposts="66"
      />
      {/* POST 17 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Obinna Chukwuma"
        connection="• Following"
        role="Tech Lead at Eagle Systems"
        time="7h"
        showButton={false}
        text="Hot take: a tidy folder structure will save you more time than any new framework you are chasing this month."
        image={""}
        likes="127"
        comments="19"
        reposts="8"
      />
      {/* POST 18 */}
      <PostCard
        avatar={NationalHealth}
        name="Hadiza Musa"
        connection="• 2nd"
        role="Nurse Educator | Abuja"
        time="3d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="To every young nurse on night shift today: you are doing important work. Drink water, eat something and check on your colleagues."
        image={""}
        likes="187"
        comments="21"
        reposts="12"
      />
      {/* POST 19 */}
      <PostCard
        avatar={AxcessLogo}
        name="Taiwo Olaniyan"
        connection="• Following"
        role="Digital Marketer | Lagos"
        time="4h"
        showButton={false}
        text="Posting every day is not a strategy. Knowing who you are posting for is. Define your audience first."
        image={LinkedinBanner}
        likes="66"
        comments="9"
        reposts="3"
      />
      {/* POST 20 */}
      <PostCard
        avatar={Thecurvelogo}
        name="Ifeoma Nnadi"
        connection="• 2nd"
        role="Chartered Accountant"
        time="6d"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Reminder for small business owners: separate your personal account from your business account today. Your future self will thank you."
        image={""}
        likes="143"
        comments="16"
        reposts="22"
      />
      {/* POST 21 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Samuel Etim"
        connection="• 3rd+"
        role="Mechanical Engineer at Delta Power"
        time="2d"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Generators are not the answer to the power problem, but a good maintenance schedule keeps them running longer. Change that oil on time."
        image={""}
        likes="52"
        comments="6"
        reposts="2"
      />
      {/* POST 22 */}
      <PostCard
        avatar={NationalHealth}
        name="Rashida Ahmed"
        connection="• 1st"
        role="Clinical Pharmacist"
        time="1d"
        showButton={false}
        text="Drug interactions are real. If you take herbal mixtures together with prescribed medicines, please tell your pharmacist."
        image={""}
        likes="99"
        comments="13"
        reposts="17"
      />
      {/* POST 23 */}
      <PostCard
        avatar={AxcessLogo}
        name="Chidi Eze"
        connection="• Following"
        role="Full Stack Developer"
        time="10h"
        showButton={false}
        text="I broke production at 4pm on a Friday. Lesson learned. Nobody deploys on a Friday afternoon again 🙃"
        image={""}
        likes="356"
        comments="61"
        reposts="24"
      />
      {/* POST 24 */}
      <PostCard
        avatar={Thecurvelogo}
        name="Bukola Fashola"
        connection="• 2nd"
        role="Content Creator | Lagos"
        time="3d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="Tired of people asking if content creation is a real job. Yes, it is, and yes, I pay my rent with it."
        image={""}
        likes="78"
        comments="12"
        reposts="4"
      />
      {/* POST 25 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Abdulrahman Garba"
        connection="• 3rd+"
        role="Pharmaceutical Sales Rep | Kano"
        time="5d"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Visited seven pharmacies in Sabon Gari today. The one thing every owner asked for was reliable supply. Consistency wins customers."
        image={""}
        likes="61"
        comments="5"
        reposts="3"
      />
      {/* POST 26 */}
      <PostCard
        avatar={NationalHealth}
        name="Nkechi Okoro"
        connection="• Following"
        role="Science Teacher at Bright Minds College"
        time="8h"
        showButton={false}
        text="My SS2 students built a working water filter with sand and charcoal today. Watching them explain it was the best part of my week."
        image={LinkedinBanner}
        likes="274"
        comments="38"
        reposts="15"
      />
      {/* POST 27 */}
      <PostCard
        avatar={AxcessLogo}
        name="Victor Ajayi"
        connection="• 2nd"
        role="DevOps Engineer"
        time="2d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="Backups that you have never restored are not backups. They are hopes. Test your restore process this week."
        image={""}
        likes="189"
        comments="24"
        reposts="31"
      />
      {/* POST 28 */}
      <PostCard
        avatar={Thecurvelogo}
        name="Maryam Yakubu"
        connection="• 1st"
        role="Pharmacovigilance Officer"
        time="1d"
        showButton={false}
        text="Adverse drug reaction reporting saves lives. If you notice anything unusual after taking a medicine, report it."
        image={""}
        likes="133"
        comments="17"
        reposts="25"
      />
      {/* POST 29 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Femi Adeleke"
        connection="• 3rd+"
        role="Real Estate Consultant | Lagos"
        time="4d"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Before paying for land, do your due diligence. Visit the site, verify the documents and use a lawyer. Do not rush because of a discount."
        image={""}
        likes="205"
        comments="29"
        reposts="40"
      />
      {/* POST 30 */}
      <PostCard
        avatar={NationalHealth}
        name="Joy Ikechukwu"
        connection="• Following"
        role="Graduate Trainee at Union Trust"
        time="14h"
        showButton={false}
        text="First week at my new job in Ikoyi done. I carried my lunch pack and nobody judged me. Small wins matter 😄"
        image={""}
        likes="322"
        comments="47"
        reposts="5"
      />
      {/* POST 31 */}
      <PostCard
        avatar={AxcessLogo}
        name="Aliyu Danjuma"
        connection="• 2nd"
        role="Cybersecurity Analyst | Abuja"
        time="3d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="If a stranger sends you a job offer link and asks for your BVN, run. Scammers are getting smarter, so keep your guard up."
        image={""}
        likes="520"
        comments="68"
        reposts="97"
      />
      {/* POST 32 */}
      <PostCard
        avatar={Thecurvelogo}
        name="Patience Nwachukwu"
        connection="• 2nd"
        role="Midwife | Enugu"
        time="6d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="A safe delivery starts with early antenatal visits. Mothers, please go for your checkups, do not wait until the last month."
        image={""}
        likes="168"
        comments="20"
        reposts="33"
      />
      {/* POST 33 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Tobi Alabi"
        connection="• Following"
        role="Photographer"
        time="2d"
        showButton={false}
        text="Golden hour in Lekki. Sometimes the best shots happen when you are just waiting for the traffic to move 📸"
        image={LinkedinBanner}
        likes="91"
        comments="8"
        reposts="2"
      />
      {/* POST 34 */}
      <PostCard
        avatar={NationalHealth}
        name="Ahmed Suleiman"
        connection="• 3rd+"
        role="Supply Chain Analyst"
        time="3d"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Forecasting is not guessing. Good data on last year demand will tell you how much stock to hold this quarter."
        image={""}
        likes="70"
        comments="6"
        reposts="9"
      />
      {/* POST 35 */}
      <PostCard
        avatar={AxcessLogo}
        name="Ebere Onyema"
        connection="• 1st"
        role="Pharmacy Technician"
        time="20h"
        showButton={false}
        text="Counting tablets all day teaches you patience. It also teaches you to double check every label before it leaves the counter."
        image={""}
        likes="84"
        comments="9"
        reposts="4"
      />
      {/* POST 36 */}
      <PostCard
        avatar={Thecurvelogo}
        name="Dayo Ogundipe"
        connection="• 2nd"
        role="Mobile App Developer"
        time="5d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="Our app crashed because one user typed an emoji in the name field. Always test with the strangest input you can think of."
        image={""}
        likes="143"
        comments="22"
        reposts="11"
      />
      {/* POST 37 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Salamatu Ibrahim"
        connection="• Following"
        role="Entrepreneur | Jos"
        time="1d"
        showButton={false}
        text="Started my Ankara fabric business with ₦50,000. Two years later, we now supply three boutiques in Jos. Start small but start."
        image={LinkedinBanner}
        likes="487"
        comments="73"
        reposts="42"
      />
      {/* POST 38 */}
      <PostCard
        avatar={NationalHealth}
        name="Kingsley Okafor"
        connection="• 3rd+"
        role="Civil Engineer"
        time="4d"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Rainy season is here. Please clear your drainage before the first heavy downpour, not after the flood."
        image={""}
        likes="109"
        comments="14"
        reposts="21"
      />
      {/* POST 39 */}
      <PostCard
        avatar={AxcessLogo}
        name="Rukayat Balogun"
        connection="• 2nd"
        role="Customer Success Manager"
        time="2d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="Customers forgive mistakes when you own them quickly. A fast, honest apology beats a perfect excuse every time."
        image={""}
        likes="96"
        comments="10"
        reposts="7"
      />
      {/* POST 40 */}
      <PostCard
        avatar={Thecurvelogo}
        name="Ikenna Uzor"
        connection="• Following"
        role="Lecturer, Computer Science"
        time="9h"
        showButton={false}
        text="Students ask me how to get a first job. My answer: build something real, put it on GitHub and explain it in plain English."
        image={""}
        likes="262"
        comments="35"
        reposts="29"
      />
      {/* POST 41 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Hajara Umar"
        connection="• 1st"
        role="Public Health Student"
        time="1d"
        showButton={false}
        text="Wash your hands, boil or treat your drinking water and sleep under a treated net. Simple habits prevent most of the illness I see."
        image={""}
        likes="118"
        comments="12"
        reposts="19"
      />
      {/* POST 42 */}
      <PostCard
        avatar={NationalHealth}
        name="Gbenga Adewale"
        connection="• 3rd+"
        role="Truck Fleet Owner"
        time="5d"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Bad roads cost us more than fuel. Every pothole is a broken spring, a delayed delivery and an angry customer."
        image={""}
        likes="234"
        comments="31"
        reposts="38"
      />
      {/* POST 43 */}
      <PostCard
        avatar={AxcessLogo}
        name="Amina Kabir"
        connection="• 2nd"
        role="Biochemistry Graduate"
        time="3d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="Just finished NYSC orientation camp in Ogun. Three weeks of marching, early mornings and new friends. Ready for my posting 🙌"
        image={LinkedinBanner}
        likes="391"
        comments="56"
        reposts="8"
      />
      {/* POST 44 */}
      <PostCard
        avatar={Thecurvelogo}
        name="Sola Akinwale"
        connection="• Following"
        role="Software Tester"
        time="6h"
        showButton={false}
        text="A good bug report has three parts: what you did, what you expected and what actually happened. Please include screenshots."
        image={""}
        likes="87"
        comments="8"
        reposts="6"
      />
      {/* POST 45 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Chinyere Obiora"
        connection="• 2nd"
        role="Hospital Administrator"
        time="2d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="Patient waiting time drops sharply when the pharmacy, lab and records unit talk to each other. Systems matter as much as staff."
        image={""}
        likes="155"
        comments="18"
        reposts="23"
      />
      {/* POST 46 */}
      <PostCard
        avatar={NationalHealth}
        name="Mustapha Aliyu"
        connection="• 3rd+"
        role="Agric Extension Officer"
        time="1w"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Farmers in my area now check weather updates on their phones before planting. Small technology, big difference."
        image={""}
        likes="73"
        comments="7"
        reposts="5"
      />
      {/* POST 47 */}
      <PostCard
        avatar={AxcessLogo}
        name="Oyinkansola Adeniyi"
        connection="• Following"
        role="Brand Strategist"
        time="11h"
        showButton={false}
        text="A logo is not a brand. A brand is what people say about you when you are not in the room."
        image={""}
        likes="208"
        comments="26"
        reposts="14"
      />
      {/* POST 48 */}
      <PostCard
        avatar={Thecurvelogo}
        name="Emmanuel Effiong"
        connection="• 2nd"
        role="Junior Developer"
        time="4d"
        showButton={true}
        isFollow={false}
        buttonText="Connect"
        text="Three months ago I could not centre a div. Today I built my first full landing page. Never stop practising."
        image={LinkedinBanner}
        likes="352"
        comments="49"
        reposts="12"
      />
      {/* POST 49 */}
      <PostCard
        avatar={GodsentNdoma}
        name="Fatima Bashir"
        connection="• 1st"
        role="Quality Assurance Pharmacist"
        time="3d"
        showButton={false}
        text="Documentation is not paperwork for the sake of it. If it is not written, it did not happen. Audit season is a good teacher."
        image={""}
        likes="142"
        comments="15"
        reposts="20"
      />
      {/* POST 50 */}
      <PostCard
        avatar={NationalHealth}
        name="Michael Okeke"
        connection="• 3rd+"
        role="Career Coach"
        time="5d"
        showButton={true}
        isFollow={true}
        buttonText="Follow"
        text="Your CV should fit on one page and answer one question: why should we hire you? Cut everything that does not help answer it."
        image={""}
        likes="276"
        comments="37"
        reposts="44"
      />
    </div>
  );
};

export default PostsList;
